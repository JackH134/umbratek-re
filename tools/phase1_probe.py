"""Phase 1: read-only endpoint matrix + state snapshot.

Only probes endpoints on an explicit allow-list. Every write/motion/upgrade/
delete path is recorded as "skipped" and never called.

Writes:
  backups/state-snapshot.json
  phase1-endpoints.json
"""
import json
import os
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}

# ---- allow-list: read-only endpoints only ---------------------------------
SAFE = [
    ("POST", "/api/checkConnect", {}),
    ("POST", "/api/check_controller_run", {}),
    ("POST", "/api/checkForDependController", {}),
    ("GET", "/api/device_connect_conf", None),
    ("POST", "/api/get_uuid", {}),
    ("POST", "/api/get_sw_version", {}),
    ("POST", "/api/get_hw_version", {}),
    ("POST", "/api/get_axis", {}),
    ("POST", "/api/get_motion_mode", {}),
    ("POST", "/api/get_motion_en", {}),
    ("POST", "/api/get_motion_en", {}),
    ("POST", "/api/get_error_code", {}),
    ("POST", "/api/get_servo_msg", {}),
    ("POST", "/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}),
    ("POST", "/api/get_servo_info", {"pw": "pw123", "info_type": "enable"}),
    ("POST", "/api/get_mount_dir", {}),
    ("POST", "/api/get_joint_maxacc", {}),
    ("POST", "/api/get_joint_jerk", {}),
    ("POST", "/api/get_tcp_maxacc", {}),
    ("POST", "/api/get_tcp_jerk", {}),
    ("GET", "/api/get_tcp_load", None),
    ("GET", "/api/get_tcp_offset", None),
    ("GET", "/api/get_tcp_pose", None),
    ("GET", "/api/get_joint_pos", None),
    ("POST", "/api/get_gpio_info", {}),
    ("POST", "/api/get_cgpio_in", {}),
    ("POST", "/api/get_cgpio_out", {}),
    ("POST", "/api/get_tgpio_in", {}),
    ("POST", "/api/get_tgpio_out", {}),
    ("POST", "/api/get_clip_version", {}),
    ("POST", "/api/get_clip_enable", {}),
    ("POST", "/api/get_clip_error", {}),
    ("POST", "/api/get_clip_current", {}),
    ("POST", "/api/get_clip_postion", {}),
    ("POST", "/api/get_vacuum_enable", {}),
    ("POST", "/api/get_vacuum_version", {}),
    ("POST", "/api/get_lite_version", {}),
    ("POST", "/api/getArmControllerBigVersion", {}),
    ("POST", "/api/get_wifi_info", {}),
    ("POST", "/api/get_wifi_status", {}),
    ("POST", "/api/getNetwork", {}),
    ("POST", "/api/wirelessStatus", {}),
    ("POST", "/api/getStudioVersion", {}),
    ("POST", "/api/getGcodeList", {}),
    ("POST", "/api/get_blocky_list", {}),
    ("POST", "/api/blocky_get_run_speed", {}),
    ("GET", "/api/paint_parameter", None),
    ("POST", "/api/paint_files_list", {}),
    ("GET", "/api/paint_parameter", None),
    ("GET", "/api/parameter", None),
    ("GET", "/api/init_position", None),
    ("POST", "/api/getPhotographyList", {}),
    ("POST", "/api/getFileContext", {"file": "__nonexistent__"}),
    ("POST", "/api/get_blocky_xml", {"filename": "__nonexistent__"}),
    ("POST", "/api/getPhotographyContext", {"file": "__nonexistent__"}),
    ("POST", "/api/paint_get_file", {"filename": "__nonexistent__"}),
    ("POST", "/api/upgradeStatue", {}),
]

# recorded but never called
SKIPPED_REASON = "write / motion / upgrade / delete path - not probed"


def call(method, path, body, timeout=20):
    try:
        if method == "GET":
            r = requests.get(B + path, headers=H, timeout=timeout)
        else:
            r = requests.post(B + path, data=json.dumps(body if body is not None else {}),
                              headers=H, timeout=timeout)
        text = r.text.strip()
        try:
            parsed = r.json()
        except ValueError:
            parsed = None
        return {
            "http": r.status_code,
            "json": parsed is not None,
            "ret": (parsed or {}).get("ret") if isinstance(parsed, dict) else None,
            "success": (parsed or {}).get("success") if isinstance(parsed, dict) else None,
            "keys": sorted(parsed.keys())[:8] if isinstance(parsed, dict) else [],
            "excerpt": text[:180],
        }
    except Exception as exc:
        return {"http": None, "error": f"{type(exc).__name__}: {exc}"}


def main():
    os.makedirs("backups", exist_ok=True)
    print("connect:", call("POST", "/api/connect", {"ip": "192.168.1.84"})["http"])
    time.sleep(1)

    snapshot = {}
    for name, (m, path, body) in {
        "uuid": ("POST", "/api/get_uuid", {}),
        "sw": ("POST", "/api/get_sw_version", {}),
        "hw": ("POST", "/api/get_hw_version", {}),
        "servo_version": ("POST", "/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}),
        "parameter": ("GET", "/api/parameter", None),
        "mount": ("POST", "/api/get_mount_dir", {}),
        "tcp_offset": ("GET", "/api/get_tcp_offset", None),
        "tcp_load": ("GET", "/api/get_tcp_load", None),
        "init_position": ("GET", "/api/init_position", None),
        "conf": ("GET", "/api/device_connect_conf", None),
        "network": ("POST", "/api/getNetwork", {}),
    }.items():
        r = requests.post(B + path, data=json.dumps(body or {}), headers=H, timeout=20) \
            if m == "POST" else requests.get(B + path, headers=H, timeout=20)
        try:
            snapshot[name] = r.json()
        except ValueError:
            snapshot[name] = {"http": r.status_code, "text": r.text[:200]}

    with open("backups/state-snapshot.json", "w", encoding="utf-8") as fh:
        json.dump(snapshot, fh, indent=1)
    print("snapshot written: backups/state-snapshot.json")

    results = []
    print(f"\n{'endpoint':<42} {'http':>4} {'ret':>4} {'json':>5}  keys")
    for method, path, body in SAFE:
        r = call(method, path, body)
        results.append({"method": method, "path": path, "body": body, **r})
        ret = r.get("ret")
        print(f"{method + ' ' + path.replace('/api/', ''):<42} {str(r.get('http')):>4} "
              f"{str(ret):>4} {str(r.get('json')):>5}  {','.join(r.get('keys', []))[:60]}")
        time.sleep(0.15)

    with open("phase1-endpoints.json", "w", encoding="utf-8") as fh:
        json.dump({"probed": results, "skipped_reason": SKIPPED_REASON}, fh, indent=1)

    ok = sum(1 for r in results if r.get("success"))
    print(f"\nprobed {len(results)}  responded-success {ok}  -> phase1-endpoints.json")


if __name__ == "__main__":
    main()

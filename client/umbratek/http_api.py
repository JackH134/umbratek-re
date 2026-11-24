"""Client for the controller's web/JSON API (ut_arm_dashboard, port 80).

All calls are plain JSON over HTTP. The API is stateful: call :meth:`connect`
first, otherwise read endpoints answer ``{"success": false, "ret": -3}``.

Return codes observed on the wire:
  ret == -4   frame answered (treated as success by the dashboard UI)
  ret == -3   device/servo did not answer (timeout)
  ret ==  0   configuration/parameter calls
  ret ==  1   handler error (see "error" field)

Implementation note: every call is made statelessly. The Flask app sets a
session cookie, and sending it back makes ``/api/connect`` believe a client is
already attached (``ret: -1``), so cookies are deliberately not persisted.
"""

from __future__ import annotations

import json
import time
from typing import Optional

import requests

_HEADERS = {"Content-Type": "application/json; charset=utf-8"}


class ControllerApi:
    def __init__(self, host: str = "192.168.1.84", port: int = 80, timeout: float = 10.0):
        self.host = host
        self.base = f"http://{host}:{port}"
        self.timeout = timeout

    # -- generic -----------------------------------------------------------
    def call(self, method: str, path: str, body: Optional[dict] = None) -> dict:
        """One JSON call, retried once on a transport error."""
        url = self.base + path
        last: Optional[Exception] = None
        for _ in range(2):
            try:
                if method.upper() == "GET":
                    r = requests.get(url, headers=_HEADERS, timeout=self.timeout)
                else:
                    r = requests.post(
                        url,
                        data=json.dumps(body) if body is not None else None,
                        headers=_HEADERS,
                        timeout=self.timeout,
                    )
                try:
                    return r.json()
                except ValueError:
                    return {"status": r.status_code, "text": r.text[:500]}
            except requests.exceptions.RequestException as exc:
                last = exc
                time.sleep(0.3)
        return {"error": f"transport failure: {last}"}

    def get(self, path: str) -> dict:
        return self.call("GET", path)

    def post(self, path: str, body: Optional[dict] = None) -> dict:
        return self.call("POST", path, body or {})

    # -- session -----------------------------------------------------------
    def check_connect(self) -> dict:
        return self.get("/api/checkConnect")

    def connect(self, ip: Optional[str] = None, retries: int = 4) -> dict:
        """Open a session.

        ``/api/connect`` is idempotent when a session is already open, but it
        answers ``ret: -1`` while the back-end is still tearing an old session
        down (its single session slot recovers after a few seconds). Each
        failure is therefore checked against ``get_uuid`` â€” the ground truth of
        "is this session usable" â€” and retried with a growing back-off.
        """
        ip = ip or self.host
        result = {"ret": -1, "success": False}
        for attempt in range(retries):
            result = self.post("/api/connect", {"ip": ip})
            if result.get("success"):
                return result
            if self.get_uuid().get("success"):
                return {"ret": -4, "success": True, "note": "session already usable"}
            self.disconnect()
            time.sleep(2.0 + 2.0 * attempt)
        return result

    def disconnect(self) -> dict:
        return self.post("/api/disconnect")

    # -- identity / state --------------------------------------------------
    def get_uuid(self) -> dict:
        return self.get("/api/get_uuid")

    def get_sw_version(self) -> dict:
        return self.get("/api/get_sw_version")

    def get_hw_version(self) -> dict:
        return self.get("/api/get_hw_version")

    def get_axis(self) -> dict:
        return self.get("/api/get_axis")

    def get_motion_mode(self) -> dict:
        return self.get("/api/get_motion_mode")

    def get_motion_en(self) -> dict:
        return self.get("/api/get_motion_en")

    def get_error_code(self) -> dict:
        return self.get("/api/get_error_code")

    def get_servo_msg(self) -> dict:
        return self.get("/api/get_servo_msg")

    def get_mount_dir(self) -> dict:
        return self.get("/api/get_mount_dir")

    def get_tcp_load(self) -> dict:
        return self.get("/api/get_tcp_load")

    def get_tcp_offset(self) -> dict:
        return self.get("/api/get_tcp_offset")

    def get_tcp_maxacc(self) -> dict:
        return self.get("/api/get_tcp_maxacc")

    def get_joint_maxacc(self) -> dict:
        return self.get("/api/get_joint_maxacc")

    def get_tcp_jerk(self) -> dict:
        return self.get("/api/get_tcp_jerk")

    def get_joint_jerk(self) -> dict:
        return self.get("/api/get_joint_jerk")

    def check_controller_run(self) -> dict:
        return self.post("/api/check_controller_run")

    # -- motion (use with care; these move the arm) ------------------------
    def set_state(self, state: int) -> dict:
        """0 = run/normal, 3 = pause, 4 = stop/e-stop."""
        return self.post("/api/set_state", {"state": state})

    def set_motion_mode(self, mode: int) -> dict:
        return self.post("/api/set_motion_mode", {"mode": mode})

    def set_motion_en(self, axis: int, en: int) -> dict:
        return self.post("/api/set_motion_en", {"axis": axis, "en": en})

    def set_joint_pos(self, pos: list, velo: float, acc: float) -> dict:
        """Joint positions in radians, 6 values."""
        return self.post("/api/set_joint_pos", {"pos": pos, "velo": velo, "acc": acc})

    def move_line(self, pos: list, velo: float, acc: float) -> dict:
        """Cartesian pose (m, rad), 6 values."""
        return self.post("/api/move_line", {"pos": pos, "velo": velo, "acc": acc})

    def move_lineb(self, pos: list, velo: float, acc: float, mvradii: float = 0) -> dict:
        return self.post("/api/move_lineb", {"pos": pos, "velo": velo, "acc": acc, "mvradii": mvradii})

    def move_gohome(self, velo: float, acc: float) -> dict:
        return self.post("/api/move_gohome", {"velo": velo, "acc": acc})

    # -- gpio --------------------------------------------------------------
    def get_tgpio_in(self) -> dict:
        return self.post("/api/get_tgpio_in")

    def get_cgpio_in(self) -> dict:
        return self.post("/api/get_cgpio_in")

    def set_tgpio_digit_out(self, value: int) -> dict:
        return self.post("/api/set_tgpio_digit_out", {"value": value})

    def set_cgpio_digit_out(self, value: int) -> dict:
        return self.post("/api/set_cgpio_digit_out", {"value": value})

    # -- servo registers ---------------------------------------------------
    def get_servos_rigster(self, ids=(1, 2, 3, 4, 5, 6), timeout: float = 60.0) -> dict:
        """Full register snapshot for the given drives.

        Returns ``{"servos": [{"id", "hw_version", "sw_version", "register":
        [{"reg", "number", "msg", "value", "ret"}]}]}``. The payload is the
        controller's cached snapshot (``not_check: true``) and comes back in
        ~0.1 s when warm.
        """
        url = self.base + "/api/get_servos_rigster"
        r = requests.post(url, data=json.dumps({"ids": list(ids)}), headers=_HEADERS, timeout=timeout)
        return r.json()

    def get_servo_version(self, ids=(1, 2, 3, 4, 5, 6)) -> dict:
        return self.post("/api/get_servo_version", {"ids": list(ids)})

    def set_servos_rigster(self, info: dict) -> dict:
        """Write register values back. ``info`` mirrors the structure returned
        by :meth:`get_servos_rigster`. This changes live drive tuning."""
        return self.post("/api/set_servos_rigster", {"info": info})

    def get_servo_info(self, info_type: str, pw: str = "111111") -> dict:
        """info_type: enable | brake | cal_status | get_error."""
        return self.post("/api/get_servo_info", {"pw": pw, "info_type": info_type})

    def select_servo(self, id: int, pw: str = "111111") -> dict:
        return self.post("/api/select_servo", {"pw": pw, "id": id})

    # -- config ------------------------------------------------------------
    def get_parameter(self) -> dict:
        return self.get("/api/parameter")

    def set_parameter(self, key: str, value) -> dict:
        return self.post("/api/parameter", {"key": key, "value": value})

    def get_network(self) -> dict:
        return self.post("/api/getNetwork")

    def set_network(self, ip: str, gateway: str, brd: str) -> dict:
        return self.post("/api/setNetwork", {"ip": ip, "gateway": gateway, "brd": brd})


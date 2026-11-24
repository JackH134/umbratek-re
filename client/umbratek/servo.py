"""Servo-driver (ADRA) command set — the register interface used by
Umbratek Assistant over RS485 / USB.

Command numbers and payload sizes are taken from the app's descriptor table.
`read` = rw 0 (request carries `read_len` bytes of argument, reply carries
`reply_len` bytes); `write` = rw 1 (request carries `write_len` bytes).

Verified live: identity/version commands. The numeric parameter commands could
not be exercised while the servos were unpowered (E-stop engaged).
"""

from __future__ import annotations

import struct
from dataclasses import dataclass
from typing import Optional

from .uxbus import OK, UxbusClient

NO_REPLY = -3


@dataclass(frozen=True)
class Command:
    cmd: int
    name: str
    read_len: Optional[int] = None   # argument bytes for a read request
    read_reply: Optional[int] = None  # reply bytes for a read
    write_len: Optional[int] = None   # argument bytes for a write
    write_reply: int = 0              # reply bytes for a write
    kind: str = "int"                 # int | float | text | magic | raw

    def describe(self) -> str:
        return f"cmd {self.cmd:3d}  {self.name:22s} R:{self.read_len}/{self.read_reply}  W:{self.write_len}/{self.write_reply}  {self.kind}"


COMMANDS: dict[str, Command] = {c.name: c for c in [
    Command(1, "get_uuid", 0, 12, kind="text"),
    Command(2, "get_sw_version", 0, 12, kind="text"),
    Command(3, "get_hw_version", 0, 12, kind="text"),
    Command(4, "get_multi_version", 0, 12, kind="text"),
    Command(5, "mech_ratio", 0, 4, 4, kind="float"),
    Command(8, "set_com_id", write_len=1, kind="int"),
    Command(9, "set_com_baud", write_len=4, kind="int"),
    Command(12, "reset_err", write_len=1, kind="magic"),
    Command(13, "restart_driver", write_len=1, kind="magic"),
    Command(14, "erase_parm", write_len=1, kind="magic"),
    Command(15, "saved_parm", write_len=1, kind="magic"),
    Command(16, "elec_ratio", 0, 4, 4, kind="float"),
    Command(17, "motion_dir", 0, 1, 1, kind="int"),
    Command(18, "iwdg_cyc", 0, 4, 4, kind="int"),
    Command(24, "temp_limit", 0, 2, 2, kind="int"),
    Command(25, "volt_limit", 0, 2, 2, kind="int"),
    Command(26, "curr_limit", 0, 4, 4, kind="float"),
    Command(31, "brake_pwm", 0, 1, 1, kind="int"),
    Command(32, "motion_mode", 0, 1, 1, kind="int"),
    Command(33, "motion_enable", 0, 1, 1, kind="int"),
    Command(34, "brake_enable", 0, 1, 1, kind="int"),
    Command(40, "temp_driver", 0, 4, kind="float"),
    Command(41, "temp_motor", 0, 4, kind="float"),
    Command(42, "bus_volt", 0, 4, kind="float"),
    Command(43, "bus_curr", 0, 4, kind="float"),
    Command(44, "multi_volt", 0, 4, kind="float"),
    Command(47, "error_code", 0, 1, kind="int"),
    Command(48, "pos_target", 0, 4, 4, kind="float"),
    Command(49, "reserved_49", 0, 4, kind="raw"),
    Command(50, "pos_limit_max", 0, 4, 4, kind="float"),
    Command(51, "pos_limit_min", 0, 4, 4, kind="float"),
    Command(52, "pos_limit_diff", 0, 4, 4, kind="float"),
    Command(53, "pos_pidp", 0, 4, 4, kind="float"),
    Command(54, "pos_smooth_cyc", 0, 1, 1, kind="int"),
    Command(57, "pos_adrc_param", 1, 4, 5, kind="raw"),
    Command(63, "pos_cal_zero", write_len=1, kind="magic"),
    Command(64, "vel_target", 0, 4, 4, kind="float"),
    Command(65, "reserved_65", 0, 4, kind="raw"),
    Command(66, "vel_limit_max", 0, 4, 4, kind="float"),
    Command(67, "vel_limit_min", 0, 4, 4, kind="float"),
    Command(68, "vel_limit_diff", 0, 4, 4, kind="float"),
    Command(69, "vel_pidp", 0, 4, 4, kind="float"),
    Command(70, "vel_pidi", 0, 4, 4, kind="float"),
    Command(71, "vel_smooth_cyc", 0, 1, 1, kind="int"),
    Command(73, "vel_adrc_param", 1, 4, 5, kind="raw"),
    Command(80, "tau_target", 0, 4, 4, kind="float"),
    Command(81, "reserved_81", 0, 4, kind="raw"),
    Command(82, "tau_limit_max", 0, 4, 4, kind="float"),
    Command(83, "tau_limit_min", 0, 4, 4, kind="float"),
    Command(84, "tau_limit_diff", 0, 4, 4, kind="float"),
    Command(85, "tau_pidp", 0, 4, 4, kind="float"),
    Command(86, "tau_pidi", 0, 4, 4, kind="float"),
    Command(87, "tau_smooth_cyc", 0, 1, 1, kind="int"),
    Command(89, "tau_adrc_param", 1, 4, 5, kind="raw"),
    Command(106, "spvt_current", 2, 13, kind="raw"),
    Command(112, "cal_status", 0, 61, kind="raw"),
    Command(113, "cal_phase_seq", write_len=1, kind="magic"),
    Command(114, "cal_linear_svpwm", write_len=1, kind="magic"),
    Command(115, "cal_fusion", write_len=1, kind="magic"),
    Command(116, "cal_mech_zero / cal_electrical_angle", write_len=1, kind="magic"),
    Command(117, "cal_multi", write_len=1, kind="magic"),
    Command(121, "debug_mode", 0, 1, 1, kind="int"),
    Command(122, "into_boot", write_len=1, kind="magic"),
    Command(123, "change_id / change_baud / mult_into_boot", write_len=1, kind="magic"),
    Command(124, "fw_start_mult", write_len=5, write_reply=1, kind="raw"),
    Command(125, "fw_chunk_or_end_mult", write_len=7, write_reply=1, kind="raw"),
    Command(126, "fw_start_motor", write_len=5, write_reply=1, kind="raw"),
    Command(127, "fw_chunk_or_end_motor", write_len=7, write_reply=1, kind="raw"),
]}


# Extra aliases so lookups by the name used in the app also work
ALIASES = {
    "cal_phase_seq": "cal_phase_seq",
    "cal_linearity": "cal_linear_svpwm",
    "electricity_angle": "cal_mech_zero / cal_electrical_angle",
}

# Error code table (servo driver), from the app
ERROR_CODES = {
    0: "No error",
    1: "Flash storage error",
    2: "Pre-driver communication error",
    3: "Multi-turn encoder communication error",
    4: "Three-phase current sampling error",
    5: "Storage communication error",
    6: "Storage data error",
    7: "The battery voltage is too low",
    8: "The encoder position is abnormal",
    9: "Encoder error",
    11: "The calibration electrical angle data is abnormal",
    12: "The calibration linearity data is abnormal",
    13: "Data of the calibration multi-turn encoder is abnormal (plug in battery, calibrate multi-turn)",
    15: "Calibration of magnetic encoder data is abnormal",
    21: "Pre-drive alarm",
    22: "Multi-turn encoder count is abnormal",
    23: "Abnormal temperature",
    24: "The bus voltage is abnormal",
    25: "The motor phase A is abnormal",
    26: "Motor phase B is abnormal",
    27: "Motor C-phase abnormal",
    31: "Position following error alarm",
    32: "The current speed exceeds the limit threshold",
    33: "The current power exceeds the limit threshold",
    34: "Set the position to exceed the limit threshold",
    35: "Set the speed to exceed the limit threshold",
    36: "Set the current to exceed the limit threshold",
    37: "The current position exceeds the limit threshold",
    40: "ADDR",
    41: "VALUE_OVER",
}


class ServoClient:
    """One servo driver on the Uxbus link (slave_id = joint id, e.g. 1..6)."""

    def __init__(self, ux: UxbusClient):
        self.ux = ux

    # -- generic -----------------------------------------------------------
    def read(self, name: str, arg: bytes = b"") -> tuple[str, bytes]:
        c = COMMANDS[name]
        st, frame = self.ux.request(c.cmd, arg, rw=0, expect_len=None)
        return st, (frame.data if frame else b"")

    def write(self, name: str, data: bytes, reply: Optional[int] = None) -> tuple[str, bytes]:
        c = COMMANDS[name]
        st, frame = self.ux.request(c.cmd, data, rw=1, expect_len=reply if reply is not None else c.write_reply)
        return st, (frame.data if frame else b"")

    def read_float(self, name: str) -> float:
        st, d = self.read(name)
        return struct.unpack(">f", d[:4])[0] if st == OK and len(d) >= 4 else float("nan")

    def write_float(self, name: str, value: float) -> str:
        st, _ = self.write(name, struct.pack(">f", value))
        return st

    def read_int(self, name: str) -> int:
        st, d = self.read(name)
        if st != OK or not d:
            return NO_REPLY
        return struct.unpack(f">{'b' if len(d) == 1 else 'i'}", d)[0] if len(d) in (1, 4) else int.from_bytes(d, "big")

    def write_int(self, name: str, value: int) -> str:
        size = COMMANDS[name].write_len or 1
        st, _ = self.write(name, value.to_bytes(size, "big", signed=value < 0))
        return st

    # -- convenience -------------------------------------------------------
    def info(self) -> dict:
        st, d = self.read("get_sw_version")
        sw = d.decode("ascii", "replace") if st == OK else ""
        st2, d2 = self.read("get_hw_version")
        hw = d2.decode("ascii", "replace") if st2 == OK else ""
        st3, d3 = self.read("get_uuid")
        uuid = d3.decode("ascii", "replace") if st3 == OK else ""
        return {"uuid": uuid, "sw_version": sw, "hw_version": hw}

    def temperature(self) -> dict:
        return {
            "driver": self.read_float("temp_driver"),
            "motor": self.read_float("temp_motor"),
            "bus_volt": self.read_float("bus_volt"),
            "bus_curr": self.read_float("bus_curr"),
        }

    def position(self) -> float:
        return self.read_float("pos_target")

    def set_position(self, radians: float) -> str:
        return self.write_float("pos_target", radians)

    def error(self) -> tuple[int, str]:
        code = self.read_int("error_code")
        return code, ERROR_CODES.get(code, "unknown")

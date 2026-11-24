"""Controller-level commands (the x86J1900 motion controller, Uxbus over TCP:502).

These were discovered by sweeping cmd 0..127 with rw=0 against a live
controller. Only the commands listed here answered at the controller level;
all servo-level commands (40/42/47/48/51/...) are forwarded to the servo bus
and only answer while the servos are powered.
"""

from __future__ import annotations

import struct
from dataclasses import dataclass

from .uxbus import Frame, OK, UxbusClient

# Command numbers (controller layer)
CMD_UUID = 1
CMD_SW_VERSION = 2
CMD_HW_VERSION = 3
CMD_AXIS = 4
CMD_STATE_A = 10
CMD_FLAGS = 20
CMD_MOTION_MODE = 32
CMD_MOTION_ENABLE = 33
CMD_BRAKE_ENABLE = 34
CMD_ERROR_CODE = 35
CMD_SERVO_ERRORS = 36
CMD_RUN_STATE = 37
CMD_STATE_B = 38
CMD_TCP_JERK = 64
CMD_TCP_MAXACC = 65
CMD_JOINT_JERK = 66
CMD_JOINT_MAXACC = 67
CMD_POSE_A = 68
CMD_POSE_B = 69
CMD_MOUNT = 70
CMD_VALUE_71 = 71
CMD_VALUE_72 = 72
CMD_TELEMETRY_A = 80
CMD_TELEMETRY_B = 81

# Run states used by POST /api/set_state
RUN_STATES = {0: "normal/run", 3: "pause", 4: "stop/e-stop"}


@dataclass
class ControllerState:
    uuid: str = ""
    sw_version: str = ""
    hw_version: str = ""
    axis: int = 0
    motion_mode: int = 0
    motion_enable: int = 0
    brake_enable: int = 0
    error_code: tuple = ()
    servo_errors: tuple = ()
    run_state: int = 0

    def __str__(self) -> str:
        return (
            f"uuid={self.uuid} sw={self.sw_version} hw={self.hw_version.strip()} "
            f"axis={self.axis} mode={self.motion_mode} en=0b{self.motion_enable:06b} "
            f"brake=0x{self.brake_enable:08X} errors={self.error_code} "
            f"servo_errors={self.servo_errors} state={RUN_STATES.get(self.run_state, self.run_state)}"
        )


def _text(data: bytes) -> str:
    return data.decode("ascii", "replace")


class ControllerClient:
    """Controller-level client. Use slave_id=1 (the controller's bus address)."""

    def __init__(self, ux: UxbusClient):
        self.ux = ux

    # -- identity ----------------------------------------------------------
    def get_uuid(self) -> str:
        st, d = self.ux.read_bytes(CMD_UUID, 17)
        return _text(d) if st == OK else ""

    def get_sw_version(self) -> str:
        st, d = self.ux.read_bytes(CMD_SW_VERSION, 20)
        return _text(d) if st == OK else ""

    def get_hw_version(self) -> str:
        st, d = self.ux.read_bytes(CMD_HW_VERSION, 20)
        return _text(d) if st == OK else ""

    # -- state -------------------------------------------------------------
    def get_axis(self) -> int:
        st, d = self.ux.read_bytes(CMD_AXIS, 1)
        return d[0] if st == OK and d else 0

    def get_motion_mode(self) -> int:
        st, d = self.ux.read_bytes(CMD_MOTION_MODE, 1)
        return d[0] if st == OK and d else -1

    def get_motion_enable(self) -> int:
        """Bitfield of enabled joints (bit 0 = J1)."""
        st, d = self.ux.read_bytes(CMD_MOTION_ENABLE, 4)
        return struct.unpack(">I", d)[0] if st == OK and d else -1

    def get_brake_enable(self) -> int:
        st, d = self.ux.read_bytes(CMD_BRAKE_ENABLE, 4)
        return struct.unpack(">I", d)[0] if st == OK and d else -1

    def get_error_code(self) -> tuple:
        st, d = self.ux.read_bytes(CMD_ERROR_CODE, 2)
        return tuple(d) if st == OK and d else ()

    def get_servo_errors(self) -> tuple:
        """Signed int8 per joint; -3 means the servo did not answer."""
        st, d = self.ux.read_bytes(CMD_SERVO_ERRORS, 12)
        return tuple(struct.unpack(">12b", d)) if st == OK and d else ()

    def get_run_state(self) -> int:
        st, d = self.ux.read_bytes(CMD_RUN_STATE, 1)
        return d[0] if st == OK and d else -1

    def read_state(self) -> ControllerState:
        return ControllerState(
            uuid=self.get_uuid(),
            sw_version=self.get_sw_version(),
            hw_version=self.get_hw_version(),
            axis=self.get_axis(),
            motion_mode=self.get_motion_mode(),
            motion_enable=self.get_motion_enable(),
            brake_enable=self.get_brake_enable(),
            error_code=self.get_error_code(),
            servo_errors=self.get_servo_errors(),
            run_state=self.get_run_state(),
        )

    # -- limits ------------------------------------------------------------
    def _float(self, cmd: int) -> float:
        st, d = self.ux.read_bytes(cmd, 4)
        return struct.unpack(">f", d)[0] if st == OK and d else float("nan")

    def get_tcp_jerk(self) -> float:
        return self._float(CMD_TCP_JERK)

    def get_tcp_maxacc(self) -> float:
        return self._float(CMD_TCP_MAXACC)

    def get_joint_jerk(self) -> float:
        return self._float(CMD_JOINT_JERK)

    def get_joint_maxacc(self) -> float:
        return self._float(CMD_JOINT_MAXACC)

    def get_floats(self, cmd: int, count: int) -> tuple:
        """Read *count* big-endian float32 values (pose/telemetry style cmds)."""
        st, d = self.ux.read_bytes(cmd, count * 4)
        if st != OK or not d or len(d) < count * 4:
            return ()
        return struct.unpack(f">{count}f", d[: count * 4])

    def raw(self, cmd: int, data: bytes = b"", rw: int = 0):
        return self.ux.request(cmd, data, rw=rw)

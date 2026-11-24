"""umbratek — reverse-engineered control package for the Umbratek UTRA arm.

Layers
------
umbratek.uxbus      Uxbus frame codec + TCP/UDP/serial transports
umbratek.controller controller-level commands (TCP 502)
umbratek.servo      ADRA servo-driver register commands (RS485 / USB)
umbratek.http_api   ut_arm_dashboard JSON API (HTTP 80)
"""

from .uxbus import (
    BAD_CRC,
    BAD_LENGTH,
    CMD_MISMATCH,
    ID_MISMATCH,
    MASTER_ID,
    OK,
    TIMEOUT,
    Frame,
    SerialTransport,
    TcpTransport,
    UdpTransport,
    UxbusClient,
    crc16,
)
from .controller import ControllerClient, ControllerState
from .servo import COMMANDS, ERROR_CODES, ServoClient
from .http_api import ControllerApi

__all__ = [
    "BAD_CRC", "BAD_LENGTH", "CMD_MISMATCH", "ID_MISMATCH", "MASTER_ID", "OK", "TIMEOUT",
    "Frame", "SerialTransport", "TcpTransport", "UdpTransport", "UxbusClient", "crc16",
    "ControllerClient", "ControllerState", "ServoClient", "COMMANDS", "ERROR_CODES",
    "ControllerApi",
]
__version__ = "0.1.0"

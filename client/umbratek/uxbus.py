"""
Uxbus wire protocol — frame encoding/decoding and transports.

Reconstructed from `Umbratek_Assistant/resources/app.asar` (dist/electron/main.js)
and verified against a live UTRA controller at 192.168.1.84:502.

Frame layout (request, PC -> device):

    offset  size  field
    0       1     master_id    always 0xAA from the PC
    1       1     slave_id     target device id (1..125 typical)
    2       1     flags        (state << 7) | (len & 0x7F)
    3       1     cmd_rw       (rw    << 7) | (cmd & 0x7F)
    4       len-1 data
    4+len-1 2     CRC-16/MODBUS over bytes [0 .. 4+len-2], low byte first

`len` counts the cmd/data region: the payload is `len - 1` bytes, and the total
frame is `len + 5` bytes.

Response (device -> PC) swaps the two address bytes and sets the state bit:

    0       1     slave_id     id of the device that answered
    1       1     master_id    echoes the master id from the request
    2       1     flags        0x80 | (len & 0x7F)
    3       1     cmd_rw       (rw << 7) | (cmd & 0x7F)
    4       len-1 data
    ...           2  CRC-16/MODBUS
"""

from __future__ import annotations

import socket
from dataclasses import dataclass, field
from typing import Optional

MASTER_ID = 0xAA

# Status strings returned by :meth:`UxbusClient.request`.
OK = "ok"
TIMEOUT = "timeout"
BAD_CRC = "bad_crc"
BAD_LENGTH = "bad_length"
ID_MISMATCH = "id_mismatch"
CMD_MISMATCH = "cmd_mismatch"


def _build_crc_table() -> tuple[int, ...]:
    table = []
    for i in range(256):
        c = i
        for _ in range(8):
            c = (0xA001 ^ (c >> 1)) if (c & 1) else (c >> 1)
        table.append(c)
    return tuple(table)


_CRC_TABLE = _build_crc_table()


def crc16(data: bytes) -> int:
    """CRC-16/MODBUS (poly 0xA001 reflected, init 0xFFFF)."""
    crc = 0xFFFF
    for b in data:
        crc = (crc >> 8) ^ _CRC_TABLE[(crc ^ b) & 0xFF]
    return crc


def crc_bytes(data: bytes) -> bytes:
    """CRC as transmitted: low byte first."""
    c = crc16(data)
    return bytes((c & 0xFF, (c >> 8) & 0xFF))


@dataclass
class Frame:
    """One Uxbus frame."""

    master_id: int = MASTER_ID
    slave_id: int = 0
    state: int = 0
    rw: int = 0
    cmd: int = 0
    data: bytes = b""

    def encode(self) -> bytes:
        length = len(self.data) + 1
        body = bytes(
            (
                self.master_id & 0xFF,
                self.slave_id & 0xFF,
                ((self.state & 1) << 7) | (length & 0x7F),
                ((self.rw & 1) << 7) | (self.cmd & 0x7F),
            )
        ) + bytes(self.data)
        return body + crc_bytes(body)

    @classmethod
    def decode(cls, raw: bytes, verify_crc: bool = True) -> "Frame":
        """Decode a *request*-layout frame: [master, slave, flags, cmd, ...]."""
        return cls._decode(raw, verify_crc, swapped=False)

    @classmethod
    def decode_response(cls, raw: bytes, verify_crc: bool = True) -> "Frame":
        """Decode a *response* frame: [slave, master, flags, cmd, ...].

        Devices answer with their own id first and echo the master id second,
        i.e. the two address bytes are swapped relative to the request.
        """
        return cls._decode(raw, verify_crc, swapped=True)

    @classmethod
    def _decode(cls, raw: bytes, verify_crc: bool, swapped: bool) -> "Frame":
        if len(raw) < 6:
            raise ValueError(f"frame too short: {len(raw)} bytes")
        length = raw[2] & 0x7F
        if len(raw) != length + 5:
            raise ValueError(f"length byte says {length + 5}, got {len(raw)}")
        if verify_crc:
            want = raw[-2:]
            got = crc_bytes(raw[:-2])
            if want != got:
                raise ValueError(f"bad CRC: got {got.hex()}, frame has {want.hex()}")
        first, second = raw[0], raw[1]
        return cls(
            master_id=second if swapped else first,
            slave_id=first if swapped else second,
            state=(raw[2] >> 7) & 1,
            rw=(raw[3] >> 7) & 1,
            cmd=raw[3] & 0x7F,
            data=bytes(raw[4:-2]),
        )

    def __str__(self) -> str:
        return (
            f"master=0x{self.master_id:02X} slave={self.slave_id} state={self.state} "
            f"rw={self.rw} cmd={self.cmd} data={self.data.hex(' ')}"
        )


class Transport:
    """Byte-stream transport. Implementations: TCP, UDP, serial."""

    def write(self, data: bytes) -> None:  # pragma: no cover - interface
        raise NotImplementedError

    def read(self, timeout: float) -> bytes:  # pragma: no cover - interface
        raise NotImplementedError

    def flush_input(self) -> None:  # pragma: no cover - interface
        raise NotImplementedError

    def close(self) -> None:  # pragma: no cover - interface
        raise NotImplementedError


class TcpTransport(Transport):
    """Uxbus over TCP (controller service, default port 502)."""

    def __init__(self, host: str, port: int = 502, connect_timeout: float = 3.0):
        self.host, self.port = host, port
        self._sock = socket.create_connection((host, port), timeout=connect_timeout)
        self._sock.settimeout(0.2)

    def write(self, data: bytes) -> None:
        self._sock.sendall(data)

    def read(self, timeout: float) -> bytes:
        self._sock.settimeout(timeout)
        try:
            return self._sock.recv(4096)
        except socket.timeout:
            return b""

    def flush_input(self) -> None:
        self._sock.settimeout(0)
        try:
            while self._sock.recv(4096):
                pass
        except (BlockingIOError, socket.timeout, OSError):
            pass

    def close(self) -> None:
        try:
            self._sock.close()
        except OSError:
            pass


class UdpTransport(Transport):
    """Uxbus over UDP (controller service, default port 5001)."""

    def __init__(self, host: str, port: int = 5001):
        self.host, self.port = host, port
        self._sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

    def write(self, data: bytes) -> None:
        self._sock.sendto(data, (self.host, self.port))

    def read(self, timeout: float) -> bytes:
        self._sock.settimeout(timeout)
        try:
            data, _ = self._sock.recvfrom(4096)
            return data
        except socket.timeout:
            return b""

    def flush_input(self) -> None:
        self._sock.settimeout(0)
        try:
            while True:
                self._sock.recvfrom(4096)
        except (BlockingIOError, socket.timeout, OSError):
            pass

    def close(self) -> None:
        self._sock.close()


class SerialTransport(Transport):
    """Uxbus over a USB/RS485 serial port (8N1, no flow control)."""

    def __init__(self, port: str, baudrate: int = 921600, write_timeout: float = 1.0):
        import serial  # pyserial

        self._ser = serial.Serial(
            port=port,
            baudrate=baudrate,
            bytesize=serial.EIGHTBITS,
            parity=serial.PARITY_NONE,
            stopbits=serial.STOPBITS_ONE,
            timeout=0.2,
            write_timeout=write_timeout,
        )

    def write(self, data: bytes) -> None:
        self._ser.write(data)
        self._ser.flush()

    def read(self, timeout: float) -> bytes:
        self._ser.timeout = timeout
        return self._ser.read(4096)

    def flush_input(self) -> None:
        self._ser.reset_input_buffer()

    def close(self) -> None:
        try:
            self._ser.close()
        except Exception:
            pass


class UxbusClient:
    """Request/response client for one device id on a Uxbus link."""

    def __init__(
        self,
        transport: Transport,
        slave_id: int = 1,
        master_id: int = MASTER_ID,
        timeout: float = 0.5,
        retries: int = 1,
    ):
        self.transport = transport
        self.slave_id = slave_id
        self.master_id = master_id
        self.timeout = timeout
        self.retries = retries

    # -- low level ---------------------------------------------------------
    def request(
        self,
        cmd: int,
        data: bytes = b"",
        rw: int = 0,
        expect_len: Optional[int] = None,
    ) -> tuple[str, Optional[Frame]]:
        """Send one frame and read one response.

        ``expect_len`` is the expected payload byte count (`len - 1`) of the
        reply. Pass ``None`` to accept any length.
        """
        frame = Frame(self.master_id, self.slave_id, 0, rw, cmd, bytes(data))
        tx = frame.encode()

        for _ in range(max(1, self.retries)):
            self.transport.flush_input()
            self.transport.write(tx)
            raw = self._read_frame()
            if raw is None:
                continue
            try:
                resp = Frame.decode_response(raw)
            except ValueError:
                return BAD_CRC, None
            if resp.slave_id != self.slave_id or resp.master_id != self.master_id:
                return ID_MISMATCH, resp
            if resp.cmd != cmd:
                return CMD_MISMATCH, resp
            if expect_len is not None and len(resp.data) != expect_len:
                return BAD_LENGTH, resp
            return OK, resp
        return TIMEOUT, None

    def _read_frame(self) -> Optional[bytes]:
        """Accumulate until one complete frame (len + 5 bytes) is available."""
        buf = b""
        deadline = self.timeout
        while True:
            chunk = self.transport.read(self.timeout)
            if not chunk:
                return None
            buf += chunk
            if len(buf) >= 3:
                need = (buf[2] & 0x7F) + 5
                if len(buf) >= need:
                    return buf[:need]

    # -- convenience -------------------------------------------------------
    def read_bytes(self, cmd: int, size: int) -> tuple[str, Optional[bytes]]:
        status, frame = self.request(cmd, b"", rw=0, expect_len=size)
        return status, (frame.data if frame else None)

    def write_bytes(self, cmd: int, data: bytes, reply_size: int = 0) -> tuple[str, Optional[bytes]]:
        status, frame = self.request(cmd, data, rw=1, expect_len=reply_size)
        return status, (frame.data if frame else None)

    def close(self) -> None:
        self.transport.close()

    def __enter__(self) -> "UxbusClient":
        return self

    def __exit__(self, *exc) -> None:
        self.close()

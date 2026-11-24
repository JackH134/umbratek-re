# umbratek — Python client

Pure-Python client for the UTRA arm: the controller's HTTP API, the controller's
Uxbus service on TCP 502, and direct RS485 access to the servo drives.

## Install

```bash
pip install pyserial requests        # only these two are needed
cd client                            # directory containing the umbratek/ package
```

(Optional: `pip install .` if you add a `pyproject.toml`; not required — running
from this directory is enough.)

## Command line

```
umbratek ports
umbratek info       --tcp 192.168.1.84
umbratek servo-info --serial COM5 --baud 921600 --id 1
umbratek scan       --serial COM5 --baud 921600
umbratek read       --tcp 192.168.1.84 --id 1 --cmd 80 --len 24
umbratek write      --serial COM5 --id 1 --cmd 48 --data 3f800000
umbratek commands
umbratek http       --host 192.168.1.84 --path /api/get_uuid --connect
```

Target selection: `--tcp host[:port]` (default `192.168.1.84:502`),
`--serial COMx`, or `--udp` (port 5001).

## Library

### Controller over Uxbus

```python
from umbratek import TcpTransport, UxbusClient, ControllerClient

with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1) as ux:
    ctl = ControllerClient(ux)
    print(ctl.read_state())
    print("pose", ctl.get_floats(80, 6))     # x,y,z (mm), rx,ry,rz (rad)  [inferred]
    print("tcp maxacc", ctl.get_tcp_maxacc())
```

### Servo drive over RS485

```python
from umbratek import SerialTransport, UxbusClient, ServoClient

t = SerialTransport("COM5", 921600)
servo = ServoClient(UxbusClient(t, slave_id=1))
print(servo.info())
print(servo.temperature())
print(servo.error())
t.close()
```

### Raw frames

```python
from umbratek import Frame, TcpTransport, UxbusClient

ux = UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1)
status, frame = ux.request(cmd=80, data=b"", rw=0)
print(status, frame)          # ok master=0xAA slave=1 state=1 rw=0 cmd=80 data=...
print(Frame.decode_response(frame_bytes))   # if you already have raw bytes
```

### HTTP API

```python
from umbratek import ControllerApi

api = ControllerApi("192.168.1.84")
api.connect()
print(api.get_uuid())                 # {'mac': '...', 'ret': -4, 'success': True}
print(api.get_parameter())
print(api.call("POST", "/api/get_gpio_info"))
```

## Design notes

* One socket per `TcpTransport`. Do **not** churn connections — the 502 service
  can wedge (see `docs/05-controller-tcp-commands.md`).
* `ret == -4` is success. `ret == -3` means "no answer" (bus unpowered / wrong
  id / wrong baud).
* Requests go out as `AA <id> …`; replies come back as `<id> AA …`.
  `Frame.decode()` handles the request layout, `Frame.decode_response()` the
  reply layout.
* The servo client never writes unless you call a `set_*` / `write_*` method.

## Layout

```
umbratek/uxbus.py        framing, CRC, transports, request/response client
umbratek/controller.py   controller-level commands (port 502)
umbratek/servo.py        ADRA command table, error codes, ServoClient
umbratek/http_api.py     dashboard REST client
umbratek/cli.py          argparse CLI
```

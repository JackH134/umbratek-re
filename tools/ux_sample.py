"""Sample run_state + servo status repeatedly over ONE Uxbus connection."""
import sys
import time

sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import ControllerClient, TcpTransport, UxbusClient  # noqa: E402

with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as u:
    c = ControllerClient(u)
    print(f"{'t':>3} {'run':>4} {'motion_en':>10} {'err':>10} {'servo (comm|error)':>40}")
    for i in range(8):
        run = c.get_run_state()
        en = c.get_motion_enable()
        err = c.get_error_code()
        servo = c.get_servo_errors()
        print(f"{i:>3} {run:>4} {bin(en):>10} {str(err):>10} {str(servo):>40}")
        time.sleep(1.0)

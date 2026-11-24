const HOST = process.argv[2] || '192.168.1.84';
const eps = [
  '/api/checkConnect', '/api/get_uuid', '/api/get_sw_version', '/api/get_hw_version', '/api/get_axis',
  '/api/get_joint_pos', '/api/get_tcp_pose', '/api/get_motion_mode', '/api/get_motion_en', '/api/get_error_code',
  '/api/get_servo_msg', '/api/get_mount_dir', '/api/get_tcp_offset', '/api/get_tcp_load', '/api/get_store_parameter',
  '/api/check_controller_run', '/api/get_gpio_info', '/api/get_tgpio_in', '/api/get_cgpio_in', '/api/get_lite_version',
  '/api/get_tcp_maxacc', '/api/get_joint_maxacc', '/api/get_joint_jerk', '/api/get_tcp_jerk', '/api/get_servo_version',
];
(async () => {
  for (const ep of eps) {
    let out;
    try {
      const r = await fetch(`http://${HOST}${ep}`, { signal: AbortSignal.timeout(6000) });
      const t = await r.text();
      out = `${r.status} ${t.slice(0, 300).replace(/\s+/g, ' ')}`;
    } catch (e) { out = 'ERR ' + e.message; }
    console.log(ep.padEnd(28), out);
  }
})();

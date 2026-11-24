const HOST = process.argv[2] || '192.168.1.84';
const BASE = `http://${HOST}`;
async function g(p) {
  try {
    const r = await fetch(BASE + p, { signal: AbortSignal.timeout(8000) });
    const t = await r.text();
    try { return JSON.stringify(JSON.parse(t)); } catch { return r.status + ' ' + t.slice(0, 120); }
  } catch (e) { return 'ERR ' + e.message; }
}
(async () => {
  for (const p of ['/api/get_tcp_jerk', '/api/get_joint_jerk', '/api/init_position', '/api/get_tcp_maxacc',
    '/api/get_joint_maxacc', '/api/get_motion_mode', '/api/get_motion_en', '/api/get_error_code',
    '/api/get_mount_dir', '/api/parameter', '/api/get_gpio_info']) {
    console.log(p.padEnd(26), await g(p));
  }
})();

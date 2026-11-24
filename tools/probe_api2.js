const HOST = process.argv[2] || '192.168.1.84';
const BASE = `http://${HOST}`;

async function api(method, path, body) {
  const r = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = t.slice(0, 200); }
  return { status: r.status, body: j };
}

(async () => {
  console.log('POST /api/connect', JSON.stringify(await api('POST', '/api/connect', { ip: HOST })));
  await new Promise(r => setTimeout(r, 1500));

  const gets = ['/api/checkConnect', '/api/get_uuid', '/api/get_sw_version', '/api/get_hw_version', '/api/get_axis',
    '/api/get_joint_pos', '/api/get_tcp_pose', '/api/get_motion_mode', '/api/get_motion_en', '/api/get_error_code',
    '/api/get_servo_msg', '/api/get_mount_dir', '/api/get_tcp_offset', '/api/get_tcp_load',
    '/api/check_controller_run', '/api/get_servo_version', '/api/get_tcp_maxacc', '/api/get_joint_maxacc'];
  for (const g of gets) {
    const r = await api('GET', g);
    console.log(g.padEnd(26), r.status, JSON.stringify(r.body).slice(0, 400));
  }
})();

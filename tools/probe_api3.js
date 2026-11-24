const HOST = process.argv[2] || '192.168.1.84';
const BASE = `http://${HOST}`;
async function call(method, path, body) {
  try {
    const r = await fetch(BASE + path, {
      method, headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    const t = await r.text();
    let j; try { j = JSON.parse(t); } catch { j = t.replace(/\s+/g, ' ').slice(0, 160); }
    return `${r.status} ${JSON.stringify(j).slice(0, 500)}`;
  } catch (e) { return 'ERR ' + e.message; }
}
(async () => {
  const jobs = [
    ['GET', '/api/parameter'],
    ['POST', '/api/parameter', { key: 'axis', value: 6 }], // read-side probe of the key/value store
    ['GET', '/api/device_connect_conf'],
    ['POST', '/api/getNetwork', {}],
    ['POST', '/api/get_wifi_info', {}],
    ['POST', '/api/get_wifi_status', {}],
    ['POST', '/api/get_gpio_info', {}],
    ['POST', '/api/get_tgpio_in', {}],
    ['POST', '/api/get_tgpio_out', {}],
    ['POST', '/api/get_cgpio_in', {}],
    ['POST', '/api/get_cgpio_out', {}],
    ['POST', '/api/get_servo_info', { pw: '111111', info_type: 'enable' }],
    ['POST', '/api/get_servo_info', { pw: '111111', info_type: 'brake' }],
    ['POST', '/api/get_servo_info', { pw: '111111', info_type: 'cal_status' }],
    ['POST', '/api/get_servo_version', { ids: [1, 2, 3, 4, 5, 6] }],
    ['POST', '/api/get_servos_rigster', { ids: [1, 2, 3, 4, 5, 6] }],
    ['GET', '/api/paint_parameter'],
    ['POST', '/api/getArmControllerBigVersion', {}],
    ['POST', '/api/getStudioVersion', {}],
    ['POST', '/api/get_lite_version', {}],
    ['POST', '/api/get_clip_version', {}],
    ['POST', '/api/get_vacuum_version', {}],
  ];
  for (const [m, p, b] of jobs) console.log(`${m} ${p} ${b ? JSON.stringify(b) : ''}\n   `, await call(m, p, b));
})();

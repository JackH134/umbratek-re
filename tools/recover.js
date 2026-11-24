const HOST = process.argv[2] || '192.168.1.84';
async function p(path, body) {
  try {
    const r = await fetch(`http://${HOST}${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    return `${r.status} ${await r.text()}`.slice(0, 220);
  } catch (e) { return 'ERR ' + e.message; }
}
(async () => {
  console.log('checkForDependController', await p('/api/checkForDependController', {}));
  console.log('check_controller_run    ', await p('/api/check_controller_run', {}));
  console.log('getStudioVersion        ', await p('/api/getStudioVersion', {}));
  console.log('get_gpio_info           ', await p('/api/get_gpio_info', {}));
  console.log('connect 127.0.0.1       ', await p('/api/connect', { ip: '127.0.0.1' }));
  await new Promise(r => setTimeout(r, 1500));
  console.log('checkConnect            ', await p('/api/checkConnect', {}));
  console.log('get_uuid                ', await p('/api/get_uuid', {}));
  console.log('connect .215            ', await p('/api/connect', { ip: '192.168.1.215' }));
  await new Promise(r => setTimeout(r, 1500));
  console.log('get_uuid                ', await p('/api/get_uuid', {}));
})();

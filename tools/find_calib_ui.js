const fs = require('fs');
const L = fs.readFileSync('dashboard/app.pretty.js', 'utf8').split(/\r?\n/);
const re = /name: "|calibration_multi|calibration_zero|electricity_angle|encoder_linearity|servo_joint|select_servo|calibration/;
for (let i = 16500; i < 17650; i++) {
  const l = L[i] || '';
  if (re.test(l)) console.log((i + 1) + ': ' + l.trim().slice(0, 130));
}

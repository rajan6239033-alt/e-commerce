const { exec } = require('child_process');
exec('cat server.ts | grep -n "api/payment/create-order" -A 30', (err, stdout, stderr) => {
  console.log('stdout:', stdout);
});

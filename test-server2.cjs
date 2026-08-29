const { exec } = require('child_process');
exec('npx tsx server.ts', (err, stdout, stderr) => {
  console.log('stdout:', stdout);
  console.log('stderr:', stderr);
});

const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
  "const finalKeyId = (envKeyId && envKeySecret) ? envKeyId : 'rzp_test_TSURpnaNWW9NX0'; console.log('DEBUG_KEYS', finalKeyId, finalKeySecret);",
  "const finalKeyId = (envKeyId && envKeySecret) ? envKeyId : 'rzp_test_TSURpnaNWW9NX0';"
);

code = code.replace(
  "const finalKeySecret = (envKeyId && envKeySecret) ? envKeySecret : 'bNCEmJAFKAOb3pxbfEwFCTjq';",
  "const finalKeySecret = (envKeyId && envKeySecret) ? envKeySecret : 'bNCEmJAFKAOb3pxbfEwFCTjq'; console.log('DEBUG_KEYS_ACTUAL', finalKeyId, finalKeySecret);"
);

fs.writeFileSync('server.ts', code);

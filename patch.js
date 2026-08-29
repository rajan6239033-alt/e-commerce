const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const replacement = `
    const envKeyId = (process.env.RAZORPAY_KEY_ID || '').trim();
    const envKeySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    const finalKeyId = (envKeyId && envKeySecret) ? envKeyId : 'rzp_test_TSURpnaNWW9NX0';
    const finalKeySecret = (envKeyId && envKeySecret) ? envKeySecret : 'bNCEmJAFKAOb3pxbfEwFCTjq';

    const rzp = new Razorpay({ 
      key_id: finalKeyId, 
      key_secret: finalKeySecret 
    }); 
`;

code = code.replace(/console\.log\("KEYS_TO_RZP:".*?\}\);\s*/s, replacement);
fs.writeFileSync('server.ts', code);

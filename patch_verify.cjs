const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const replacement = `    const envKeyId = (process.env.RAZORPAY_KEY_ID || '').trim();
    const envKeySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    const secret = (envKeyId && envKeySecret) ? envKeySecret : 'bNCEmJAFKAOb3pxbfEwFCTjq';`;

code = code.replace(/const secret = .*?;/s, replacement);
fs.writeFileSync('server.ts', code);

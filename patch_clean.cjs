const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const replacement = `    const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
    const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    if (!keyId || !keySecret) {
      return res.status(500).json({ error: 'Razorpay keys are not configured' });
    }
    const rzp = new Razorpay({ 
      key_id: keyId, 
      key_secret: keySecret 
    }); 
    const order = await rzp.orders.create(options);`;

code = code.replace(/const envKeyId = .*?const order = await rzp\.orders\.create\(options\);/s, replacement);

const verifyReplacement = `    const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    if (!secret) {
      return res.status(500).json({ error: 'Razorpay keys are not configured' });
    }`;
code = code.replace(/const envKeyId = .*?const secret = .*?;/s, verifyReplacement);

fs.writeFileSync('server.ts', code);

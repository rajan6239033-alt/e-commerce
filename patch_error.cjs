const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace("console.error('Error creating Razorpay order:', error);\n    res.status(500).json({ error: \"Failed to verify payment\" });", "console.error('Error creating Razorpay order:', error);\n    res.status(500).json({ error: \"Failed to create payment order\" });");

fs.writeFileSync('server.ts', code);

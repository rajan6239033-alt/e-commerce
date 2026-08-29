const Razorpay = require('razorpay');
const rzp = new Razorpay({ 
  key_id: 'rzp_test_TSURpnaNWW9NX0', 
  key_secret: 'bNCEmJAFKAOb3pxbfEwFCTjq' 
}); 
rzp.orders.create({amount: 100, currency: 'INR', receipt: 'test'})
  .then(console.log)
  .catch(e => console.log('ERROR:', e));

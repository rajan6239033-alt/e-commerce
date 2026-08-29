import { useState, useEffect } from 'react';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const { items, getTotals, clearCart } = useCart();
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { subtotal } = getTotals();
  
  const [loading, setLoading] = useState(false);
  const [paymentType, setPaymentType] = useState<'ONLINE' | 'COD'>('ONLINE');
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'IN'
  });

  // Load Razorpay Script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  // Simplified: Add fixed shipping and tax for now. In a full system, you would calculate this from the DB.
  const shippingTotal = 15.00;
  const taxTotal = subtotal * 0.05; // 5% tax
  const total = subtotal + shippingTotal + taxTotal;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (paymentType === 'COD') {
        // 1. Create Order in Supabase for COD
        const { data: order, error: orderError } = await supabase
          .from('orders')
          .insert({
            user_id: profile?.id,
            subtotal,
            tax_total: taxTotal,
            shipping_total: shippingTotal,
            discount_total: 0,
            total,
            shipping_address: address,
            status: 'pending',
            payment_status: 'pending',
            payment_type: paymentType
          })
          .select()
          .single();

        if (orderError) throw orderError;

        // 2. Insert Order Items for COD
        const orderItems = items.map(item => ({
          order_id: order.id,
          product_id: item.id,
          quantity: item.quantity,
          price_at_time: item.price
        }));

        const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
        if (itemsError) throw itemsError;

        clearCart();
        alert('Order placed successfully via Cash on Delivery!');
        navigate('/dashboard');
        return;
      }

      // 3. Online Payment (Razorpay)
      
      // First create a pending order in Supabase
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: profile?.id,
          subtotal,
          tax_total: taxTotal,
          shipping_total: shippingTotal,
          discount_total: 0,
          total,
          shipping_address: address,
          status: 'pending',
          payment_status: 'pending',
          payment_type: 'ONLINE'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Insert Order Items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price_at_time: item.price
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;

      // Create razorpay order via backend
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId: order.id,
          amount: total
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to create Razorpay order');
      }

      const rzpOrder = await res.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_TSURpnaNWW9NX0',
        amount: Math.round(total * 100),
        currency: 'INR',
        name: 'LUXEMARKET',
        description: 'Order Payment',
        order_id: rzpOrder.id,
        handler: async function (response: any) {
          try {
            // Verify payment on backend
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                system_order_id: order.id
              }),
            });

            if (!verifyRes.ok) {
              throw new Error('Payment verification failed');
            }

            clearCart();
            alert('Payment successful!');
            navigate('/dashboard');
          } catch (err: any) {
            console.error(err);
            alert('Failed to verify payment: ' + err.message);
          }
        },
        prefill: {
          name: profile?.full_name,
          email: profile?.email,
        },
        theme: {
          color: '#2563EB'
        }
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', function (response: any) {
        alert(response.error.description);
      });
      rzp1.open();
      
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Address</h2>
        <form id="checkout-form" onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
            <input required type="text" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full border p-2 rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input required type="text" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full border p-2 rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <input required type="text" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} className="w-full border p-2 rounded-md" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ZIP / Postal Code</label>
              <input required type="text" value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})} className="w-full border p-2 rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input required type="text" value={address.country} onChange={e => setAddress({...address, country: e.target.value})} className="w-full border p-2 rounded-md" />
            </div>
          </div>
        </form>

        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h3>
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="paymentType"
                value="ONLINE"
                checked={paymentType === 'ONLINE'}
                onChange={() => setPaymentType('ONLINE')}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-900 font-medium">Online Payment (Razorpay)</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="paymentType"
                value="COD"
                checked={paymentType === 'COD'}
                onChange={() => setPaymentType('COD')}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-900 font-medium">Cash On Delivery (COD)</span>
            </label>
          </div>
        </div>
      </div>

      <div>
        <div className="bg-gray-50 border rounded-lg p-6 sticky top-24">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
          <div className="space-y-3 mb-6">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">{item.title} x {item.quantity}</span>
                <span className="font-medium text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium text-gray-900">₹{shippingTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span className="font-medium text-gray-900">₹{taxTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t mt-2">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">₹{total.toFixed(2)}</span>
            </div>
          </div>
          <button 
            type="submit" 
            form="checkout-form"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-md font-medium text-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Processing...' : paymentType === 'COD' ? 'Place Order' : 'Pay with Razorpay'}
          </button>
        </div>
      </div>
    </div>
  );
}

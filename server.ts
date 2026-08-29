import express from 'express';
import path from 'path';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Initialize Razorpay

let serverSupabaseUrl = process.env.VITE_SUPABASE_URL || 'http://mock.supabase.co';
try {
  new URL(serverSupabaseUrl);
} catch (e) {
  serverSupabaseUrl = 'http://mock.supabase.co';
}

// Initialize Supabase Admin Client for secure backend operations
const supabaseAdmin = createClient(
  serverSupabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock_service_key'
);

// ============================================================================
// RAZORPAY API ENDPOINTS
// ============================================================================

/**
 * 1. Create an Order
 * Frontend calls this to generate a Razorpay order ID before showing the checkout modal.
 */
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const { orderId, amount } = req.body; // amount in standard currency (e.g., INR/USD)

    if (!orderId || !amount) {
      return res.status(400).json({ error: 'Order ID and amount are required' });
    }

    const options = {
      amount: Math.round(amount * 100), // convert to smallest currency unit (paise)
      currency: 'INR',
      receipt: `receipt_${orderId}`,
    };

            const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
    const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    if (!keyId || !keySecret) {
      return res.status(500).json({ error: 'Razorpay keys are not configured' });
    }
    const rzp = new Razorpay({ 
      key_id: keyId, 
      key_secret: keySecret 
    }); 
    const order = await rzp.orders.create(options);

    // Save razorpay_order_id to our database
    await supabaseAdmin
      .from('orders')
      .update({ razorpay_order_id: order.id })
      .eq('id', orderId);

    res.json(order);
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ error: "Failed to create payment order", details: error });
  }
});

/**
 * 2. Verify Payment (Webhook or Frontend Callback)
 * Validates the cryptographic signature returned by Razorpay to prevent spoofing.
 */
app.post('/api/payment/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, system_order_id } = req.body;

    // Verify signature
            const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    if (!secret) {
      return res.status(500).json({ error: 'Razorpay keys are not configured' });
    }
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Payment is successful! Update the database.
      await supabaseAdmin
        .from('orders')
        .update({
          payment_status: 'paid',
          status: 'processing',
          razorpay_payment_id: razorpay_payment_id,
        })
        .eq('id', system_order_id);

      // Decrement stock for products (Simplified example)
      // In a real production system, do this inside a Supabase RPC transaction to avoid race conditions.

      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      // Payment failed signature verification
      await supabaseAdmin
        .from('orders')
        .update({ payment_status: 'failed' })
        .eq('id', system_order_id);

      res.status(400).json({ success: false, error: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ error: "Failed to verify payment" });
  }
});


// ============================================================================
// VITE DEV SERVER & PRODUCTION STATIC SERVING
// ============================================================================
app.delete("/api/admin/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await supabaseAdmin.from("order_items").delete().eq("product_id", id);
    await supabaseAdmin.from("wishlists").delete().eq("product_id", id);
    await supabaseAdmin.from("product_variants").delete().eq("product_id", id);
    const { error } = await supabaseAdmin.from("products").delete().eq("id", id);
    if (error) throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

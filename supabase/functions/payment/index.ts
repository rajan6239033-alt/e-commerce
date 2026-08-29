import "https://deno.land/x/xhr@0.3.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Razorpay from "npm:razorpay@2.9.2";
import crypto from "node:crypto";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { action, payload } = await req.json();

    // Initialize Razorpay SDK (Server-side only)
    const razorpay = new Razorpay({
      key_id: Deno.env.get('RAZORPAY_KEY_ID') || '',
      key_secret: Deno.env.get('RAZORPAY_KEY_SECRET') || '',
    });

    // Initialize Supabase Admin (Bypasses RLS for secure updates)
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // ========================================================================
    // ACTION 1: Create Order
    // ========================================================================
    if (action === 'create_order') {
      const { orderId, amount } = payload;
      
      const options = {
        amount: Math.round(amount * 100), // Razorpay expects smallest currency unit (paise)
        currency: "INR",
        receipt: `receipt_${orderId}`,
      };
      
      const order = await razorpay.orders.create(options);
      
      // Persist the Razorpay Order ID securely to the database
      const { error } = await supabaseAdmin
        .from('orders')
        .update({ razorpay_order_id: order.id })
        .eq('id', orderId);

      if (error) throw new Error(error.message);

      return new Response(JSON.stringify(order), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      });
    }
    
    // ========================================================================
    // ACTION 2: Verify Payment
    // ========================================================================
    if (action === 'verify_payment') {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, system_order_id } = payload;
      const secret = Deno.env.get('RAZORPAY_KEY_SECRET') || '';
      
      // Cryptographic signature verification
      const body = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(body.toString())
        .digest("hex");

      if (expectedSignature === razorpay_signature) {
        // Verification successful, update the system order
        const { error } = await supabaseAdmin
          .from('orders')
          .update({
            payment_status: 'paid',
            status: 'processing',
            razorpay_payment_id: razorpay_payment_id,
          })
          .eq('id', system_order_id);

        if (error) throw new Error(error.message);
          
        return new Response(JSON.stringify({ success: true, message: 'Payment verified' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        });
      } else {
        throw new Error("Invalid Razorpay signature. Potential spoofing attempt.");
      }
    }

    throw new Error("Invalid action type provided.");
    
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    });
  }
});

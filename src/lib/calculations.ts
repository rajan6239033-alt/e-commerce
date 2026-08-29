import { supabase } from './supabase';

interface CalculationResult {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

/**
 * Server-side / Backend logic for calculating exact order totals.
 * Handles Coupon validations, Shipping thresholds, and Tax integrations.
 */
export async function calculateOrderTotals(
  subtotal: number, 
  couponCode?: string, 
  countryCode: string = 'IN'
): Promise<CalculationResult> {
  
  let discount = 0;
  let shipping = 0;
  let tax = 0;

  // 1. Validate & Calculate Coupon Discount
  if (couponCode) {
    const { data: coupon } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', couponCode)
      .eq('is_active', true)
      .single();

    if (coupon) {
      const isExpired = coupon.expires_at ? new Date(coupon.expires_at) < new Date() : false;
      const meetsMinOrder = subtotal >= (coupon.min_order_value || 0);
      const underUsageLimit = coupon.usage_limit ? coupon.used_count < coupon.usage_limit : true;

      if (!isExpired && meetsMinOrder && underUsageLimit) {
        if (coupon.discount_type === 'percentage') {
          discount = subtotal * (coupon.discount_value / 100);
        } else if (coupon.discount_type === 'fixed') {
          discount = coupon.discount_value;
        }
      }
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);

  // 2. Calculate Shipping Rules (Global or Country specific)
  const { data: shippingRules } = await supabase
    .from('shipping_rules')
    .select('*')
    .eq('is_active', true);

  if (shippingRules && shippingRules.length > 0) {
    const rule = shippingRules.find(r => r.country === countryCode) || shippingRules.find(r => r.country === null);
    
    if (rule) {
      if (rule.min_order_value && afterDiscount >= rule.min_order_value) {
        shipping = 0; // Free shipping threshold met
      } else {
        shipping = rule.rate;
      }
    }
  }

  // 3. Calculate Taxes
  const { data: taxes } = await supabase
    .from('taxes')
    .select('*')
    .eq('is_active', true);

  if (taxes && taxes.length > 0) {
    const taxRule = taxes.find(t => t.country === countryCode) || taxes.find(t => t.country === null);
    if (taxRule) {
      tax = afterDiscount * (taxRule.rate / 100);
    }
  }

  const total = afterDiscount + shipping + tax;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2))
  };
}

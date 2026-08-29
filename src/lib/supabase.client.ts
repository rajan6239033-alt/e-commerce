import { supabase } from './supabase';

// ============================================================================
// TYPES
// ============================================================================

export interface UserAddress {
  id: string;
  user_id: string;
  title: string | null;
  is_default: boolean;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  created_at: string;
  updated_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  products?: any; // Joined product details
}

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string | null;
  variant_name: string;
  variant_value: string;
  price_adjustment: number;
  stock: number;
  created_at: string;
}

// ============================================================================
// USER ADDRESSES LOGIC
// ============================================================================

/**
 * Fetch all addresses for a specific user, with the default address appearing first.
 */
export async function getUserAddresses(userId: string): Promise<UserAddress[]> {
  const { data, error } = await supabase
    .from('user_addresses')
    .select('*')
    .eq('user_id', userId)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false });
    
  if (error) throw new Error(error.message);
  return data as UserAddress[];
}

/**
 * Add a new address for a user.
 */
export async function addUserAddress(
  address: Omit<UserAddress, 'id' | 'created_at' | 'updated_at'>
): Promise<UserAddress> {
  const { data, error } = await supabase
    .from('user_addresses')
    .insert([address])
    .select()
    .single();
    
  if (error) throw new Error(error.message);
  return data as UserAddress;
}

/**
 * Mark a specific address as the user's default.
 * Handles resetting the previous default automatically.
 */
export async function setAddressAsDefault(userId: string, addressId: string): Promise<void> {
  // 1. Remove default status from all of the user's addresses
  await supabase
    .from('user_addresses')
    .update({ is_default: false })
    .eq('user_id', userId);
    
  // 2. Set the target address as the new default
  const { error } = await supabase
    .from('user_addresses')
    .update({ is_default: true })
    .eq('id', addressId);
    
  if (error) throw new Error(error.message);
}

/**
 * Delete a specific address.
 */
export async function deleteUserAddress(id: string): Promise<void> {
  const { error } = await supabase.from('user_addresses').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// WISHLISTS LOGIC
// ============================================================================

/**
 * Fetch a user's wishlist, including the joined product details.
 */
export async function getUserWishlist(userId: string): Promise<WishlistItem[]> {
  const { data, error } = await supabase
    .from('wishlists')
    .select(`
      id,
      user_id,
      product_id,
      created_at,
      products (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
    
  if (error) throw new Error(error.message);
  return data as WishlistItem[];
}

/**
 * Toggle a product in the user's wishlist.
 */
export async function toggleWishlist(
  userId: string, 
  productId: string, 
  isCurrentlySaved: boolean
): Promise<void> {
  if (isCurrentlySaved) {
    const { error } = await supabase
      .from('wishlists')
      .delete()
      .match({ user_id: userId, product_id: productId });
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase
      .from('wishlists')
      .insert([{ user_id: userId, product_id: productId }]);
    if (error) throw new Error(error.message);
  }
}

// ============================================================================
// PRODUCT VARIANTS LOGIC (Admin & Public)
// ============================================================================

/**
 * Fetch all variants (e.g., sizes, colors) for a specific product.
 */
export async function getProductVariants(productId: string): Promise<ProductVariant[]> {
  const { data, error } = await supabase
    .from('product_variants')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: true });
    
  if (error) throw new Error(error.message);
  return data as ProductVariant[];
}

/**
 * Add a new variant to a product. (Requires Admin role based on RLS).
 */
export async function addProductVariant(
  variant: Omit<ProductVariant, 'id' | 'created_at'>
): Promise<ProductVariant> {
  const { data, error } = await supabase
    .from('product_variants')
    .insert([variant])
    .select()
    .single();
    
  if (error) throw new Error(error.message);
  return data as ProductVariant;
}

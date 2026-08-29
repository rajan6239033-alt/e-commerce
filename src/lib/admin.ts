import { supabase } from './supabase';
import { Product } from '../types';

/**
 * Admin logic for managing products using the Supabase Client.
 * RLS ensures these operations only succeed if the authenticated user is an admin.
 */

export async function createProduct(productData: Partial<Product>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select()
    .single();
    
  if (error) throw new Error(`Failed to create product: ${error.message}`);
  return data as Product;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw new Error(`Failed to update product: ${error.message}`);
  return data as Product;
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);
    
  if (error) throw new Error(`Failed to delete product: ${error.message}`);
}

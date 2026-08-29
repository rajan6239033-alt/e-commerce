import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { useCart } from '../store/useCart';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (!error && data) {
        setProduct(data as Product);
      }
      setLoading(false);
    }
    loadProduct();
  }, [slug]);

  if (loading) return <div className="py-20 text-center">Loading...</div>;
  if (!product) return <div className="py-20 text-center text-red-500">Product not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Shop</Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-100 rounded-xl overflow-hidden min-h-[400px]">
          {product.image_url ? (
            <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg">No Image</div>
          )}
        </div>
        
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">₹{product.price.toFixed(2)}</p>
          
          <div className="prose text-gray-600 mb-8 max-w-none">
            {product.description || 'No description available for this product.'}
          </div>
          
          <div className="mt-auto border-t pt-6 space-y-4">
            <div className="flex items-center gap-4 mb-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => addItem(product)}
                disabled={product.stock <= 0}
                className="w-full md:w-auto px-8 py-3 bg-blue-50 text-blue-700 rounded-md font-medium hover:bg-blue-100 disabled:opacity-50 transition-colors"
              >
                Add to Cart
              </button>
              <button 
                onClick={() => {
                  addItem(product);
                  navigate('/checkout');
                }}
                disabled={product.stock <= 0}
                className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

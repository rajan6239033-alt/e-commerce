import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { useCart } from '../store/useCart';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get('search');
  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (searchQuery) {
        query = query.ilike('title', `%${searchQuery}%`);
      }
      
      // If categories are added to DB later, this would be uncommented
      // if (categoryFilter) {
      //   query = query.eq('category', categoryFilter);
      // }

      const { data, error } = await query;

      if (!error && data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    }
    loadProducts();
  }, [searchQuery, categoryFilter]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {searchQuery ? `Search Results for "${searchQuery}"` : categoryFilter ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)} Gifts` : 'All Products'}
        </h1>
        {searchQuery && (
          <Link to="/shop" className="text-sm text-rose-600 hover:text-rose-700 font-medium">
            &larr; Clear Search
          </Link>
        )}
      </div>
      
      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 mb-4">No products found for your criteria.</p>
          <Link to="/shop" className="text-rose-600 font-medium hover:text-rose-700">Browse all products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
              <Link to={`/product/${product.slug}`} className="block h-36 bg-gray-100 relative">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <Link to={`/product/${product.slug}`}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1 hover:text-rose-600 transition-colors">{product.title}</h3>
                </Link>
                <p className="text-xl font-bold text-gray-900 mb-4">₹{product.price.toFixed(2)}</p>
                <div className="mt-auto flex flex-col gap-2">
                  <button 
                    onClick={() => addItem(product)}
                    disabled={product.stock <= 0}
                    className="w-full bg-rose-50 text-rose-700 py-2 rounded-md font-medium hover:bg-rose-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                  <button 
                    onClick={() => {
                      addItem(product);
                      navigate('/checkout');
                    }}
                    disabled={product.stock <= 0}
                    className="w-full bg-gray-900 text-white py-2 rounded-md font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

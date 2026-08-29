import { Link } from 'react-router-dom';
import { useWishlist } from '../store/useWishlist';
import { useCart } from '../store/useCart';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';

export default function Wishlist() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  const handleAddToCart = (product: any) => {
    addItem(product);
    // Optionally remove from wishlist after adding to cart
    // removeItem(product.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-8 h-8 text-rose-600" />
        <h1 className="text-3xl font-serif font-bold text-gray-900">Your Wishlist</h1>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-gray-900 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8">Save items you love to your wishlist to buy them later.</p>
          <Link to="/shop" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-rose-600 hover:bg-rose-700 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <div className="relative aspect-square">
                <img
                  src={product.image_url || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80'}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={() => removeItem(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur text-red-500 rounded-full hover:bg-red-50 transition-colors shadow-sm"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4">
                <Link to={`/product/${product.id}`} className="block">
                  <h3 className="text-lg font-medium text-gray-900 mb-1 hover:text-rose-600 transition-colors line-clamp-1">{product.name}</h3>
                </Link>
                <div className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">₹{product.price.toFixed(2)}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                    title="Add to Cart"
                  >
                    <ShoppingBag className="w-5 h-5" />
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

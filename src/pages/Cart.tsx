import { useCart } from '../store/useCart';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const { items, updateQuantity, removeItem, getTotals } = useCart();
  const { subtotal } = getTotals();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 text-gray-400 mb-4">
          <ShoppingBag size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      <div className="bg-white border rounded-lg shadow-sm overflow-hidden mb-6">
        <ul className="divide-y divide-gray-200">
          {items.map((item) => (
            <li key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-24 h-24 bg-gray-100 rounded-md flex-shrink-0">
                {item.image_url ? (
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover rounded-md" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">No Img</div>
                )}
              </div>
              
              <div className="flex-1 text-center sm:text-left">
                <Link to={`/product/${item.slug}`} className="text-lg font-medium text-gray-900 hover:text-blue-600">
                  {item.title}
                </Link>
                <p className="text-gray-500 text-sm mt-1">₹{item.price.toFixed(2)}</p>
              </div>
              
              <div className="flex items-center gap-4 mt-4 sm:mt-0">
                <div className="flex items-center border rounded-md">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="p-2 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                    className="p-2 text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <div className="w-24 text-right font-bold text-gray-900">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>
                
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="bg-white border rounded-lg shadow-sm p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <p className="text-gray-500 mb-1">Subtotal</p>
          <p className="text-2xl font-bold text-gray-900">₹{subtotal.toFixed(2)}</p>
          <p className="text-sm text-gray-500 mt-1">Shipping and taxes calculated at checkout.</p>
        </div>
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-md font-medium text-lg hover:bg-blue-700 transition-colors"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

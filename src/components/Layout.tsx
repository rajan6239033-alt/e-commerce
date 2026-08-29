import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/useAuth';
import { useCart } from '../store/useCart';
import { ShoppingCart, User, LogOut, Settings, LogIn, Search, Heart, Gift, X, Facebook, Instagram, Twitter, Send } from 'lucide-react';

export default function Layout() {
  const { session, profile, signOut } = useAuth();
  const { getTotals } = useCart();
  const navigate = useNavigate();
  const { itemsCount } = getTotals();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/30 flex flex-col">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="text-2xl font-serif font-bold text-rose-600 tracking-tight flex items-center gap-2">
                <Gift className="w-8 h-8" />
                <span>Elovia Collection</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Home</Link>
              <Link to="/shop" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Shop</Link>
              <Link to="/categories" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Categories</Link>
              <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">About Us</Link>
              <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Contact</Link>
            </div>

            {/* Actions & Icons */}
            <div className="flex items-center space-x-5">
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-full px-3 py-1 animate-in fade-in slide-in-from-right-4">
                  <Search className="h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm px-2 w-32 sm:w-48"
                  />
                  <button type="button" onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <button onClick={() => setIsSearchOpen(true)} className="text-gray-600 hover:text-rose-600 transition-colors" title="Search">
                  <Search className="h-5 w-5" />
                </button>
              )}
              
              <Link to="/wishlist" className="text-gray-600 hover:text-rose-600 transition-colors hidden sm:block" title="Wishlist">
                <Heart className="h-5 w-5" />
              </Link>

              <Link to="/cart" className="relative text-gray-600 hover:text-rose-600 transition-colors" title="Cart">
                <ShoppingCart className="h-5 w-5" />
                {itemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold leading-none text-white bg-rose-600 rounded-full px-1">
                    {itemsCount}
                  </span>
                )}
              </Link>
              
              <div className="h-6 w-px bg-gray-200 hidden sm:block mx-2"></div>

              {session ? (
                <div className="flex items-center space-x-4">
                  {profile?.role === 'admin' && (
                    <Link to="/admin" className="text-sm font-medium text-gray-700 hover:text-rose-600 flex items-center space-x-1">
                      <Settings className="w-4 h-4" />
                      <span className="hidden lg:inline">Admin</span>
                    </Link>
                  )}
                  <Link to="/dashboard" className="text-gray-600 hover:text-rose-600" title="Dashboard">
                    <User className="h-5 w-5" />
                  </Link>
                  <button onClick={handleSignOut} className="text-gray-600 hover:text-rose-600" title="Sign Out">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/auth" className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-rose-600">
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      
      <footer className="bg-white border-t pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            {/* Brand Col */}
            <div>
              <Link to="/" className="text-xl font-serif font-bold text-gray-900 mb-4 block flex items-center gap-2">
                <Gift className="w-6 h-6 text-rose-600" />
                Elovia Collection
              </Link>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Curating beautiful gifts and unforgettable moments for the people you cherish most. Making every occasion special.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="https://www.instagram.com/elovia.collections?utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-rose-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span className="sr-only">Instagram</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-rose-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                  <span className="sr-only">Twitter</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/shop" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Shop All</Link></li>
                <li><Link to="/categories" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Categories</Link></li>
                <li><Link to="/about" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Customer Service</h3>
              <ul className="space-y-3">
                <li><Link to="/contact" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">FAQ</Link></li>
                <li><Link to="/refund-period" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Refund Period</Link></li>
                <li><Link to="/return-policy" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Return Policy</Link></li>
                <li><Link to="/track-order" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Track Order</Link></li>
                <li><Link to="/contact" className="text-sm text-gray-500 hover:text-rose-600 transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Elovia Collection. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-500">
              <Link to="/contact" className="hover:text-rose-600 transition-colors">Terms</Link>
              <Link to="/contact" className="hover:text-rose-600 transition-colors">Privacy</Link>
              <Link to="/contact" className="hover:text-rose-600 transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

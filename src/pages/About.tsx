import { Heart, Gift, Users, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">About Elovia Collection</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We believe that every gift tells a story. Since our beginning, we've been on a mission 
          to make giving as joyful as receiving through our carefully curated selection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <img
            src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80"
            alt="Gift wrapping"
            className="rounded-2xl shadow-sm object-cover h-full"
          />
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Story</h2>
            <p className="text-gray-600">
              It started with a simple idea: finding the perfect gift shouldn't be stressful. 
              We've traveled the world to source the most unique, meaningful, and beautiful items 
              that bring a smile to everyone's face.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Promise</h2>
            <p className="text-gray-600">
              Quality, care, and a touch of magic in every box. We package every order with love 
              and ensure it arrives perfectly, ready to make someone's day special.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-6 rounded-xl border border-gray-100 text-center shadow-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">Curated Gifts</h3>
          <p className="text-sm text-gray-500">Handpicked items for every occasion</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 text-center shadow-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">Made with Love</h3>
          <p className="text-sm text-gray-500">Packaged and prepared with care</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 text-center shadow-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">Happy Customers</h3>
          <p className="text-sm text-gray-500">Over 10,000 smiles delivered</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 text-center shadow-sm">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">Premium Quality</h3>
          <p className="text-sm text-gray-500">Only the best products make the cut</p>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Gift, Sparkles, Heart, Star, Cake, PartyPopper } from 'lucide-react';

const categories = [
  { id: 'anniversary', name: 'Anniversary', icon: Heart, description: 'Celebrate your special milestones with romantic gifts.', color: 'bg-rose-50 text-rose-600' },
  { id: 'birthday', name: 'Birthday', icon: Cake, description: 'Make their day unforgettable with our birthday picks.', color: 'bg-blue-50 text-blue-600' },
  { id: 'wedding', name: 'Wedding', icon: Sparkles, description: 'Elegant gifts for the perfect couple.', color: 'bg-amber-50 text-amber-600' },
  { id: 'graduation', name: 'Graduation', icon: Star, description: 'Reward their hard work and bright future.', color: 'bg-indigo-50 text-indigo-600' },
  { id: 'holiday', name: 'Holidays', icon: Gift, description: 'Seasonal specials for festive giving.', color: 'bg-emerald-50 text-emerald-600' },
  { id: 'party', name: 'Party Favors', icon: PartyPopper, description: 'Small treats and gifts for guests.', color: 'bg-purple-50 text-purple-600' },
];

export default function Categories() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Shop by Category</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Find the perfect gift for every occasion. Browse our curated collections tailored for those special moments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/shop?category=${category.id}`}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all group"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${category.color}`}>
              <category.icon className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h2>
            <p className="text-gray-500">{category.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

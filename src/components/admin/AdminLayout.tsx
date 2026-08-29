import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Tag, Users, Store } from 'lucide-react';

export default function AdminLayout() {
  const navItems = [
    { name: 'Dashboard', path: '/admin', end: true, icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', end: false, icon: Package },
    { name: 'Orders', path: '/admin/orders', end: false, icon: ShoppingBag },
    { name: 'Coupons', path: '/admin/coupons', end: false, icon: Tag },
    { name: 'Customers', path: '/admin/customers', end: false, icon: Users },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-6rem)] bg-[#f8fafc] border border-gray-200/60 rounded-xl overflow-hidden shadow-sm">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-r border-gray-100 flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-gray-50">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Store className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-gray-900 tracking-tight">Admin Portal</span>
        </div>
        
        <nav className="flex-1 flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all rounded-lg ${
                  isActive
                    ? 'bg-blue-50/80 text-blue-700 shadow-sm ring-1 ring-blue-100/50'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5 opacity-80" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-8 md:px-10 bg-[#f8fafc] overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

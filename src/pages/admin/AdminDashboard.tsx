import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ sales: 0, orders: 0, customers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      // 1. Total Sales (from paid orders)
      const { data: salesData } = await supabase
        .from('orders')
        .select('total')
        .eq('payment_status', 'paid');
      
      const totalSales = salesData?.reduce((sum, order) => sum + order.total, 0) || 0;

      // 2. Active Orders (pending & processing)
      const { count: ordersCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .in('status', ['pending', 'processing']);

      // 3. Customers
      const { count: customersCount } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'customer');

      setStats({
        sales: totalSales,
        orders: ordersCount || 0,
        customers: customersCount || 0
      });
      setLoading(false);
    }
    
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-100">
        Dashboard
      </h1>
      
      {loading ? (
        <div className="text-gray-500">Loading metrics...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sales Card */}
          <div className="bg-white p-6 rounded-lg shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 border-l-4 border-l-purple-500">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Sales</h3>
            <p className="text-3xl font-bold text-gray-900">₹{stats.sales.toFixed(2)}</p>
          </div>

          {/* Orders Card */}
          <div className="bg-white p-6 rounded-lg shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 border-l-4 border-l-emerald-500">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Active Orders</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.orders}</p>
          </div>

          {/* Customers Card */}
          <div className="bg-white p-6 rounded-lg shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100 border-l-4 border-l-amber-400">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Customers</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.customers}</p>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Order } from '../types';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    setIsTracking(true);
    setLoading(true);
    setError('');
    
    try {
      const { data, error: err } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId.trim())
        .single();

      if (err) {
        throw new Error('Order not found. Please check your order ID and try again.');
      }
      
      if (data) {
        setOrder(data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch order status.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status: string) => {
    switch (status) {
      case 'cancelled': return -1;
      case 'pending': return 1;
      case 'processing': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      default: return 0;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Track Your Order</h1>
        <p className="text-gray-600">Enter your order ID or tracking number to get the latest shipping updates.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6 md:p-8 mb-8">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order ID (e.g., d5b4...)"
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-rose-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-rose-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Search className="w-5 h-5" />
            {loading ? 'Tracking...' : 'Track'}
          </button>
        </form>
      </div>

      {isTracking && error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-lg">
          {error}
        </div>
      )}

      {isTracking && order && (
        <div className="bg-white rounded-lg shadow-sm border p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-8 border-b">
            <div>
              <h2 className="text-xl font-semibold mb-1">Order Status</h2>
              <p className="text-sm text-gray-500">ID: {order.id}</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="text-sm text-gray-500">Order Date</p>
              <p className="font-medium text-gray-900">{new Date(order.created_at).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="relative">
            {order.status !== 'cancelled' && (
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-200" />
            )}
            
            <div className="space-y-8 relative">
              {order.status === 'cancelled' ? (
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div className="pt-2">
                    <h3 className="font-medium text-gray-900">Order Cancelled</h3>
                    <p className="text-sm text-gray-500 mt-1">This order has been cancelled.</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white ${getStatusStep(order.status) >= 1 ? 'bg-rose-100 text-rose-600' : 'bg-gray-100 text-gray-400'}`}>
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="pt-2">
                      <h3 className={`font-medium ${getStatusStep(order.status) >= 1 ? 'text-gray-900' : 'text-gray-400'}`}>Order Placed</h3>
                      <p className={`text-sm mt-1 ${getStatusStep(order.status) >= 1 ? 'text-gray-500' : 'text-gray-400'}`}>Your order has been received.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white ${getStatusStep(order.status) >= 2 ? 'bg-rose-100 text-rose-600' : 'bg-gray-100 text-gray-400'}`}>
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div className="pt-2">
                      <h3 className={`font-medium ${getStatusStep(order.status) >= 2 ? 'text-gray-900' : 'text-gray-400'}`}>Processing</h3>
                      <p className={`text-sm mt-1 ${getStatusStep(order.status) >= 2 ? 'text-gray-500' : 'text-gray-400'}`}>Your order is being prepared for shipping.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white ${getStatusStep(order.status) >= 3 ? 'bg-rose-100 text-rose-600' : 'bg-gray-100 text-gray-400'}`}>
                      <Package className="w-6 h-6" />
                    </div>
                    <div className="pt-2">
                      <h3 className={`font-medium ${getStatusStep(order.status) >= 3 ? 'text-gray-900' : 'text-gray-400'}`}>Shipped</h3>
                      <p className={`text-sm mt-1 ${getStatusStep(order.status) >= 3 ? 'text-gray-500' : 'text-gray-400'}`}>Your item is on the way to the sorting facility.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-4 border-white ${getStatusStep(order.status) >= 4 ? 'bg-rose-100 text-rose-600' : 'bg-gray-100 text-gray-400'}`}>
                      <Truck className="w-6 h-6" />
                    </div>
                    <div className="pt-2">
                      <h3 className={`font-medium ${getStatusStep(order.status) >= 4 ? 'text-gray-900' : 'text-gray-400'}`}>Delivered</h3>
                      <p className={`text-sm mt-1 ${getStatusStep(order.status) >= 4 ? 'text-gray-500' : 'text-gray-400'}`}>Your item has been delivered.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

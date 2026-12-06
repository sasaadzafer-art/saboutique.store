'use client';

import React, { useState, useEffect } from 'react';
import { Users, Search, ShoppingBag, MapPin, Phone, Mail, Ban, CheckCircle, ShieldCheck, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/customers');
      const data = await res.json();
      if (data.customers) setCustomers(data.customers);
    } catch (err) {
      console.error('Fetch customers error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleToggleBlock = async (customer: any) => {
    const nextState = !customer.isBlocked;
    const confirmMsg = nextState
      ? `Are you sure you want to suspend client "${customer.name}"?`
      : `Reactivate client "${customer.name}"?`;

    if (!window.confirm(confirmMsg)) return;

    try {
      const res = await fetch('/api/admin/customers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: customer.id, isBlocked: nextState }),
      });

      if (res.ok) {
        setCustomers((prev) =>
          prev.map((c) => (c.id === customer.id ? { ...c, isBlocked: nextState } : c))
        );
      }
    } catch (err) {
      console.error('Failed to update customer status:', err);
    }
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.phone && c.phone.includes(search)) ||
      (c.city && c.city.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Clientele</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Registered Patrons ({customers.length})
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Member accounts, lifetime acquisition spending, and account permissions.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-zinc-300 rounded-xl text-xs focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-24 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Client Directory...</p>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="py-20 text-center text-zinc-400 text-xs">
            No patrons found matching your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Patron Name</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">City / Address</th>
                  <th className="px-6 py-4">Total Consignments</th>
                  <th className="px-6 py-4">Lifetime Spend</th>
                  <th className="px-6 py-4">Account Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-zinc-50 transition">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-zinc-900 text-sm">{c.name}</p>
                      <p className="text-[10px] text-zinc-400">
                        Joined {new Date(c.createdAt).toLocaleDateString('en-PK', { month: 'short', year: 'numeric' })}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-zinc-800">{c.email}</p>
                      <p className="text-[11px] text-zinc-500">{c.phone || 'No phone added'}</p>
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-medium text-zinc-900">{c.city || '—'}</span>
                      {c.address && (
                        <p className="text-[10px] text-zinc-400 truncate max-w-xs">{c.address}</p>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-semibold text-zinc-900">{c.totalOrders} orders</span>
                    </td>

                    <td className="px-6 py-4 font-bold text-zinc-900">
                      {formatPrice(c.totalSpent)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                          c.isBlocked
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {c.isBlocked ? 'Suspended' : 'Privileged Active'}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => setSelectedCustomer(c)}
                          className="px-3 py-1 bg-zinc-100 hover:bg-black hover:text-white rounded-lg text-xs font-semibold transition"
                        >
                          Orders
                        </button>

                        <button
                          onClick={() => handleToggleBlock(c)}
                          title={c.isBlocked ? 'Reactivate' : 'Suspend Account'}
                          className={`p-1.5 rounded-lg text-xs font-semibold transition ${
                            c.isBlocked
                              ? 'text-emerald-700 hover:bg-emerald-50'
                              : 'text-rose-600 hover:bg-rose-50'
                          }`}
                        >
                          {c.isBlocked ? <CheckCircle className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Orders Drawer / Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Patron Order History
                </span>
                <h3 className="text-lg font-bold font-serif text-zinc-900">{selectedCustomer.name}</h3>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="p-1 rounded-full text-zinc-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 text-xs text-zinc-600 space-y-1">
                <p>Email: <span className="font-semibold text-zinc-900">{selectedCustomer.email}</span></p>
                <p>Phone: <span className="font-semibold text-zinc-900">{selectedCustomer.phone || 'N/A'}</span></p>
                <p>Address: <span className="font-semibold text-zinc-900">{selectedCustomer.address || 'N/A'}, {selectedCustomer.city}</span></p>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Consignments ({selectedCustomer.orders?.length || 0})
              </h4>

              {selectedCustomer.orders?.length === 0 ? (
                <p className="text-xs text-zinc-400 text-center py-6">No orders placed yet.</p>
              ) : (
                <div className="divide-y divide-zinc-100 border border-zinc-200 rounded-2xl overflow-hidden">
                  {selectedCustomer.orders?.map((o: any) => (
                    <div key={o.id} className="p-3.5 flex items-center justify-between bg-white text-xs">
                      <div>
                        <p className="font-mono font-bold text-zinc-900">{o.orderNumber}</p>
                        <p className="text-[10px] text-zinc-400">
                          {new Date(o.createdAt).toLocaleDateString('en-PK', { dateStyle: 'medium' })}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-zinc-900">{formatPrice(o.grandTotal)}</p>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-bold uppercase">
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

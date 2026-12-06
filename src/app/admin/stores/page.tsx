'use client';

import React, { useState, useEffect } from 'react';
import { Store, Plus, Trash2, X, Check, MapPin, Phone, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import { PAKISTAN_CITIES } from '@/lib/constants';

export default function AdminStoresPage() {
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Karachi');
  const [storeImage, setStoreImage] = useState('');
  const [openingHours, setOpeningHours] = useState('11:00 AM – 10:00 PM (Mon – Sun)');
  const [phone, setPhone] = useState('+92 (21) 3587-9100');
  const [whatsapp, setWhatsapp] = useState('+923001234567');
  const [mapsEmbedUrl, setMapsEmbedUrl] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchStores = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stores');
      const data = await res.json();
      if (data.stores) setStores(data.stores);
    } catch (err) {
      console.error('Fetch stores error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleDelete = async (id: string, storeName: string) => {
    if (!window.confirm(`Delete store branch "${storeName}"?`)) return;

    try {
      const res = await fetch(`/api/admin/stores/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setStores((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (err) {
      console.error('Delete store error:', err);
    }
  };

  const handleCreateStore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !city) {
      setError('Name, address, and city are required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const res = await fetch('/api/admin/stores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          address: address.trim(),
          city,
          storeImage: storeImage.trim() || null,
          openingHours: openingHours.trim() || null,
          phone: phone.trim() || null,
          whatsapp: whatsapp.trim() || null,
          mapsEmbedUrl: mapsEmbedUrl.trim() || null,
          order: stores.length,
          isActive: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create boutique branch');

      setIsModalOpen(false);
      setName('');
      setAddress('');
      setStoreImage('');
      fetchStores();
    } catch (err: any) {
      setError(err.message || 'Error saving boutique');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Physical Footprint</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Boutiques & Ateliers ({stores.length})
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage flagship showrooms, concierge contact numbers, and opening hours across Pakistan.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>Add Boutique</span>
        </button>
      </div>

      {/* Stores List */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Boutiques...</p>
        </div>
      ) : stores.length === 0 ? (
        <div className="bg-white p-16 rounded-3xl border border-zinc-200 text-center text-zinc-400 text-xs">
          No physical boutiques added yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {stores.map((st) => (
            <div
              key={st.id}
              className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Store Image */}
                <div className="h-44 bg-zinc-950 relative overflow-hidden">
                  {st.storeImage ? (
                    <img src={st.storeImage} alt={st.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-400">
                      <Store className="w-10 h-10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                      {st.city} Boutique
                    </span>
                    <h3 className="text-base font-bold font-serif">{st.name}</h3>
                  </div>
                </div>

                <div className="p-5 space-y-3 text-xs text-zinc-600">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-800 leading-relaxed">{st.address}</span>
                  </div>

                  {st.openingHours && (
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                      <span>{st.openingHours}</span>
                    </div>
                  )}

                  {st.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                      <span>{st.phone}</span>
                    </div>
                  )}

                  {st.whatsapp && (
                    <div className="flex items-center space-x-2">
                      <MessageCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>WhatsApp: {st.whatsapp}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
                <a
                  href="/stores"
                  target="_blank"
                  className="text-xs font-semibold text-zinc-600 hover:text-black flex items-center space-x-1"
                >
                  <span>Public View</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </a>

                <button
                  onClick={() => handleDelete(st.id, st.name)}
                  className="text-xs text-rose-600 hover:text-rose-800 font-semibold p-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Boutique Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h3 className="text-lg font-bold font-serif text-zinc-900">Add Boutique Showroom</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-zinc-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="m-6 p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateStore} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Boutique Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flagship Atelier Clifton"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    placeholder="11:00 AM – 10:00 PM"
                    value={openingHours}
                    onChange={(e) => setOpeningHours(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Physical Address *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Ground Floor, Clrina Tower, Main Clifton Road, Block 4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Concierge Phone
                  </label>
                  <input
                    type="text"
                    placeholder="+92 (21) 3587-9100"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    WhatsApp Concierge
                  </label>
                  <input
                    type="text"
                    placeholder="+923001234567"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Showroom Photo URL
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={storeImage}
                  onChange={(e) => setStoreImage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Google Maps Embed URL (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://www.google.com/maps/embed?pb=..."
                  value={mapsEmbedUrl}
                  onChange={(e) => setMapsEmbedUrl(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Add Boutique'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

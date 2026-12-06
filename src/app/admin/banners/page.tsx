'use client';

import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Plus, Trash2, X, Check, ExternalLink, AlertCircle, Upload } from 'lucide-react';

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [tag, setTag] = useState('Haute Couture');
  const [imageUrl, setImageUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('/shop');
  const [buttonText, setButtonText] = useState('Explore Collection');
  const [position, setPosition] = useState('HERO');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [imageMode, setImageMode] = useState<'upload' | 'url'>('upload');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setImageUrl(data.url);
      } else {
        alert(data.error || 'Failed to upload image');
      }
    } catch (err) {
      console.error('File upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/banners');
      const data = await res.json();
      if (data.banners) setBanners(data.banners);
    } catch (err) {
      console.error('Fetch banners error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleDelete = async (id: string, bannerTitle: string) => {
    if (!window.confirm(`Delete banner "${bannerTitle}"?`)) return;

    try {
      const res = await fetch(`/api/admin/banners/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBanners((prev) => prev.filter((b) => b.id !== id));
      }
    } catch (err) {
      console.error('Delete banner error:', err);
    }
  };

  const handleCreateBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      setError('Title and image URL are required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const res = await fetch('/api/admin/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          subtitle: subtitle.trim() || null,
          tag: tag.trim() || null,
          imageUrl: imageUrl.trim(),
          linkUrl: linkUrl.trim() || '/shop',
          buttonText: buttonText.trim() || 'Shop Now',
          position,
          order: banners.length,
          isActive: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create banner');

      setIsModalOpen(false);
      setTitle('');
      setSubtitle('');
      setImageUrl('');
      fetchBanners();
    } catch (err: any) {
      setError(err.message || 'Error saving banner');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Visual Merchandising</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Hero Sliders & Promotional Banners
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Configure full-width runway hero slides, editorial campaign banners, and CTAs.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>New Slide Banner</span>
        </button>
      </div>

      {/* Banners Grid */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Banners...</p>
        </div>
      ) : banners.length === 0 ? (
        <div className="bg-white p-16 rounded-3xl border border-zinc-200 text-center text-zinc-400 text-xs">
          No banners found. Click New Slide Banner to create homepage runway visuals.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {banners.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Banner Image Preview */}
                <div className="h-56 bg-zinc-950 relative overflow-hidden">
                  <img src={b.imageUrl} alt={b.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-gold px-2.5 py-1 rounded-full border border-gold/30">
                      {b.position}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    {b.tag && (
                      <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-gold block mb-1">
                        {b.tag}
                      </span>
                    )}
                    <h3 className="text-xl font-bold font-serif leading-tight">{b.title}</h3>
                    {b.subtitle && (
                      <p className="text-xs text-zinc-200 mt-1 line-clamp-1">{b.subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between text-xs text-zinc-600">
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-semibold">
                      Destination Link
                    </span>
                    <span className="font-mono text-zinc-800">{b.linkUrl || '/shop'}</span>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      b.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {b.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
                <a
                  href={b.linkUrl || '/shop'}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-zinc-600 hover:text-black flex items-center space-x-1"
                >
                  <span>Test Link</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </a>

                <button
                  onClick={() => handleDelete(b.id, b.title)}
                  className="text-xs text-rose-600 hover:text-rose-800 font-semibold p-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Banner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h3 className="text-lg font-bold font-serif text-zinc-900">Add Slide Banner</h3>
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

            <form onSubmit={handleCreateBanner} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Headline Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Velvet Couture Collection"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Subtitle / Editorial Blurb
                </label>
                <input
                  type="text"
                  placeholder="e.g. Handcrafted pure silks tailored to royal perfection"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Category Tag
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Haute Couture"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Placement Position
                  </label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  >
                    <option value="HERO">Homepage Hero Slider</option>
                    <option value="MIDDLE_BANNER">Middle Promo Banner</option>
                    <option value="PROMO_BAR">Announcement Promo</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                    Banner Runway Image (File or URL)
                  </label>
                  <div className="flex space-x-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImageMode('upload')}
                      className={`font-semibold px-2 py-0.5 rounded transition ${
                        imageMode === 'upload' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black bg-zinc-100'
                      }`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageMode('url')}
                      className={`font-semibold px-2 py-0.5 rounded transition ${
                        imageMode === 'url' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black bg-zinc-100'
                      }`}
                    >
                      Paste URL
                    </button>
                  </div>
                </div>

                {imageMode === 'upload' ? (
                  <div className="border-2 border-dashed border-zinc-300 rounded-2xl p-4 text-center hover:border-black transition bg-zinc-50/50">
                    {uploading ? (
                      <div className="py-3">
                        <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-1" />
                        <p className="text-[11px] text-zinc-500">Uploading...</p>
                      </div>
                    ) : imageUrl ? (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-zinc-200">
                        <div className="flex items-center space-x-3">
                          <img src={imageUrl} alt="Uploaded" className="w-12 h-10 object-cover rounded-lg" />
                          <span className="text-xs font-semibold text-emerald-700">Uploaded</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setImageUrl('')}
                          className="text-xs text-rose-600 font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer block py-3">
                        <Upload className="w-6 h-6 text-zinc-400 mx-auto mb-1" />
                        <span className="text-xs font-semibold text-zinc-700 block">Select image from PC/Mobile</span>
                        <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Destination Link URL
                  </label>
                  <input
                    type="text"
                    placeholder="/shop or /category/..."
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    CTA Button Text
                  </label>
                  <input
                    type="text"
                    placeholder="Shop Now"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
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
                  {saving ? 'Publishing...' : 'Publish Banner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

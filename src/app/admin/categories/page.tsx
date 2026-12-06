'use client';

import React, { useState, useEffect } from 'react';
import { Layers, Plus, Trash2, Edit, X, Check, AlertCircle, ExternalLink, Image as ImageIcon, Upload } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [parentId, setParentId] = useState('');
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
        setImage(data.url);
      } else {
        alert(data.error || 'Failed to upload image');
      }
    } catch (err) {
      console.error('File upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories');
      const data = await res.json();
      if (data.categories) setCategories(data.categories);
    } catch (err) {
      console.error('Fetch categories error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string, catName: string) => {
    if (!window.confirm(`Are you sure you want to delete category "${catName}"?`)) return;

    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCategories((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert('Failed to delete category. Ensure no products are linked.');
      }
    } catch (err) {
      console.error('Delete category error:', err);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    setError('');

    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim() || null,
          image: image.trim() || null,
          parentId: parentId || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create category');

      setIsModalOpen(false);
      setName('');
      setDescription('');
      setImage('');
      setParentId('');
      fetchCategories();
    } catch (err: any) {
      setError(err.message || 'Error creating category');
    } finally {
      setSaving(false);
    }
  };

  // Only top-level categories for parent dropdown
  const parentCategories = categories.filter((c) => !c.parentId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Taxonomy</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Department Categories
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Organize haute couture, fragrances, watches, and beauty departments.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Categories...</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-white p-16 rounded-3xl border border-zinc-200 text-center text-zinc-400 text-xs">
          No categories found. Click Add Category to establish your departments.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {parentCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {/* Category Header Image */}
                <div className="h-40 bg-zinc-100 relative overflow-hidden">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-300">
                      <ImageIcon className="w-10 h-10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                      /{cat.slug}
                    </span>
                    <h3 className="text-lg font-bold font-serif">{cat.name}</h3>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {cat.description || 'No description provided.'}
                  </p>

                  <div className="flex items-center justify-between text-xs text-zinc-600 pt-2 border-t border-zinc-100">
                    <span className="font-semibold text-zinc-900">
                      {cat._count?.products || 0} Products
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        cat.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      {cat.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>

                  {/* Subcategories list */}
                  {cat.children && cat.children.length > 0 && (
                    <div className="pt-2 border-t border-zinc-100">
                      <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1.5">
                        Subcategories ({cat.children.length})
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.children.map((sub: any) => (
                          <span
                            key={sub.id}
                            className="text-[10px] bg-zinc-100 text-zinc-700 px-2.5 py-1 rounded-lg"
                          >
                            {sub.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
                <a
                  href={`/category/${cat.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-zinc-600 hover:text-black flex items-center space-x-1"
                >
                  <span>View Public</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </a>

                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="text-xs text-rose-600 hover:text-rose-800 font-semibold p-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <h3 className="text-lg font-bold font-serif text-zinc-900">Add New Category</h3>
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

            <form onSubmit={handleCreateCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Silk Scarves & Stoles"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Parent Category (Optional)
                </label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                >
                  <option value="">None (Top-Level Category)</option>
                  {parentCategories.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                    Banner Image (File or URL)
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
                    ) : image ? (
                      <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-zinc-200">
                        <div className="flex items-center space-x-3">
                          <img src={image} alt="Uploaded" className="w-10 h-10 object-cover rounded-lg" />
                          <span className="text-xs font-semibold text-emerald-700">Uploaded</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setImage('')}
                          className="text-xs text-rose-600 font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer block py-2">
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
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Editorial Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief description for category banner..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  {saving ? 'Saving...' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

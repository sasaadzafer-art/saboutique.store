'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Plus,
  Trash2,
  Edit,
  Tag,
  Package,
  Layers,
  X,
  Check,
  AlertCircle,
  ExternalLink,
  Sparkles,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // New Product Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formRegularPrice, setFormRegularPrice] = useState('');
  const [formSalePrice, setFormSalePrice] = useState('');
  const [formBrand, setFormBrand] = useState('SA BOUTIQUE');
  const [formSku, setFormSku] = useState('');
  const [formStock, setFormStock] = useState('20');
  const [formCategoryId, setFormCategoryId] = useState('');
  const [formSubcategoryId, setFormSubcategoryId] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formIsNewArrival, setFormIsNewArrival] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [imageInputMode, setImageInputMode] = useState<'upload' | 'url'>('upload');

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
        setFormImageUrl(data.url);
      } else {
        alert(data.error || 'Failed to upload image');
      }
    } catch (err) {
      console.error('File upload error:', err);
      alert('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (data.categories) {
        setCategories(data.categories);
        if (data.categories.length > 0 && !formCategoryId) {
          setFormCategoryId(data.categories[0].id);
        }
      }
    } catch (err) {
      console.error('Fetch categories error:', err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (selectedCategory) params.set('category', selectedCategory);
      if (selectedStatus) params.set('status', selectedStatus);

      const res = await fetch(`/api/admin/products?${params.toString()}`);
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (err) {
      console.error('Fetch products error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}" from the catalog?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert('Failed to delete product.');
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleToggleStatus = async (product: any) => {
    const nextStatus = product.status === 'ACTIVE' ? 'DRAFT' : 'ACTIVE';
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? { ...p, status: nextStatus } : p))
        );
      }
    } catch (err) {
      console.error('Status toggle error:', err);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formName.trim() || !formRegularPrice || !formSku.trim() || !formCategoryId) {
      setFormError('Please fill in all required fields.');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        name: formName.trim(),
        description: formDescription.trim(),
        regularPrice: parseFloat(formRegularPrice),
        salePrice: formSalePrice ? parseFloat(formSalePrice) : null,
        brand: formBrand.trim() || null,
        sku: formSku.trim().toUpperCase(),
        stock: parseInt(formStock, 10) || 0,
        categoryId: formCategoryId,
        subcategoryId: formSubcategoryId || null,
        isFeatured: formIsFeatured,
        isBestSeller: formIsBestSeller,
        isNewArrival: formIsNewArrival,
        images: formImageUrl.trim()
          ? [{ url: formImageUrl.trim(), alt: formName, isPrimary: true, order: 0 }]
          : [],
      };

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create product');

      // Reset & Refresh
      setIsModalOpen(false);
      setFormName('');
      setFormDescription('');
      setFormRegularPrice('');
      setFormSalePrice('');
      setFormSku('');
      setFormImageUrl('');
      fetchProducts();
    } catch (err: any) {
      setFormError(err.message || 'Error saving product');
    } finally {
      setSaving(false);
    }
  };

  const activeCategoryObj = categories.find((c) => c.id === formCategoryId);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold">Merchandising</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
            Luxury Catalogue ({products.length})
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Add bespoke items, update stock quotas, and configure pricing.
          </p>
        </div>

        <button
          onClick={() => {
            // Auto generate a dummy SKU
            setFormSku(`CLR-${Math.floor(1000 + Math.random() * 9000)}`);
            setIsModalOpen(true);
          }}
          className="px-5 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 shadow-lg"
        >
          <Plus className="w-4 h-4 text-gold" />
          <span>New Catalog Item</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-zinc-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-black"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-black"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active (Live)</option>
            <option value="DRAFT">Draft (Hidden)</option>
          </select>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search piece by name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-black"
          />
        </form>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-24 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-widest text-zinc-500">Loading Product Inventory...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center text-zinc-400 text-xs">
            No products match the selected criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500 uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Piece</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Pricing</th>
                  <th className="px-6 py-4">Inventory</th>
                  <th className="px-6 py-4">Catalog Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {products.map((p) => {
                  const primaryImage = p.images?.[0]?.url || '/placeholder.jpg';

                  return (
                    <tr key={p.id} className="hover:bg-zinc-50 transition">
                      {/* Product image & name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={primaryImage}
                            alt={p.name}
                            className="w-12 h-12 object-cover rounded-xl border border-zinc-200 flex-shrink-0"
                          />
                          <div className="min-w-0 max-w-xs">
                            <p className="font-semibold text-zinc-900 truncate">{p.name}</p>
                            <p className="text-[10px] font-mono text-zinc-400">SKU: {p.sku}</p>
                            <div className="flex items-center space-x-1 mt-0.5">
                              {p.isFeatured && (
                                <span className="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded font-semibold">
                                  Featured
                                </span>
                              )}
                              {p.isBestSeller && (
                                <span className="text-[9px] px-1.5 py-0.2 bg-purple-100 text-purple-800 rounded font-semibold">
                                  Best Seller
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="font-medium text-zinc-800">{p.category?.name || '—'}</span>
                        {p.subcategory?.name && (
                          <span className="block text-[10px] text-zinc-400">
                            ↳ {p.subcategory.name}
                          </span>
                        )}
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-zinc-900 text-sm">
                            {formatPrice(p.salePrice || p.regularPrice)}
                          </span>
                          {p.salePrice && (
                            <span className="text-[10px] text-zinc-400 line-through">
                              {formatPrice(p.regularPrice)}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold inline-block ${
                            p.stock === 0
                              ? 'bg-rose-100 text-rose-800'
                              : p.stock <= 5
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                        </span>
                      </td>

                      {/* Status toggle */}
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(p)}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition ${
                            p.status === 'ACTIVE'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-zinc-200 text-zinc-600 border border-zinc-300'
                          }`}
                        >
                          {p.status}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Link
                            href={`/product/${p.slug}`}
                            target="_blank"
                            title="View live piece on storefront"
                            className="p-2 text-zinc-400 hover:text-black rounded-lg hover:bg-zinc-100 transition"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            title="Delete Piece"
                            className="p-2 text-zinc-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-zinc-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Catalog Acquisition
                </span>
                <h3 className="text-xl font-bold font-serif text-zinc-900">Add New Luxury Piece</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="m-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreateProduct} className="p-6 sm:p-8 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Piece Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pure Cambodian Royal Oud (50ml)"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Category *
                  </label>
                  <select
                    required
                    value={formCategoryId}
                    onChange={(e) => {
                      setFormCategoryId(e.target.value);
                      setFormSubcategoryId('');
                    }}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Subcategory (Optional)
                  </label>
                  <select
                    value={formSubcategoryId}
                    onChange={(e) => setFormSubcategoryId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  >
                    <option value="">None / Primary Category</option>
                    {activeCategoryObj?.children?.map((sub: any) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Regular Price (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 15000"
                    value={formRegularPrice}
                    onChange={(e) => setFormRegularPrice(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Sale Price (PKR, Optional)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 12500"
                    value={formSalePrice}
                    onChange={(e) => setFormSalePrice(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 25"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    SKU Identifier *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CLR-OUD-001"
                    value={formSku}
                    onChange={(e) => setFormSku(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm font-mono uppercase focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Brand Atelier
                  </label>
                  <input
                    type="text"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                    Product Image (File or URL)
                  </label>
                  <div className="flex space-x-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImageInputMode('upload')}
                      className={`font-semibold px-2 py-0.5 rounded transition ${
                        imageInputMode === 'upload' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black bg-zinc-100'
                      }`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageInputMode('url')}
                      className={`font-semibold px-2 py-0.5 rounded transition ${
                        imageInputMode === 'url' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black bg-zinc-100'
                      }`}
                    >
                      Paste URL
                    </button>
                  </div>
                </div>

                {imageInputMode === 'upload' ? (
                  <div className="border-2 border-dashed border-zinc-300 rounded-2xl p-4 text-center hover:border-black transition bg-zinc-50/50">
                    {uploading ? (
                      <div className="py-4">
                        <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                        <p className="text-xs text-zinc-500 font-medium">Uploading image to server...</p>
                      </div>
                    ) : formImageUrl ? (
                      <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-zinc-200">
                        <div className="flex items-center space-x-3">
                          <img
                            src={formImageUrl}
                            alt="Uploaded"
                            className="w-12 h-12 object-cover rounded-lg border border-zinc-200"
                          />
                          <div className="text-left">
                            <p className="text-xs font-semibold text-emerald-700">✓ Image Uploaded Successfully</p>
                            <p className="text-[10px] text-zinc-400 font-mono truncate max-w-xs">{formImageUrl}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormImageUrl('')}
                          className="text-xs text-rose-600 hover:text-rose-800 font-semibold px-2"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer block py-3">
                        <Upload className="w-7 h-7 text-zinc-400 mx-auto mb-2" />
                        <span className="text-xs font-semibold text-zinc-800 block">
                          Click to select image from your device / PC
                        </span>
                        <span className="text-[10px] text-zinc-400 mt-0.5 block">
                          PNG, JPG, WEBP up to 4MB (Firebase Storage)
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={formImageUrl}
                      onChange={(e) => setFormImageUrl(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                    />
                    {formImageUrl && (
                      <div className="mt-2 flex items-center space-x-3 p-2 bg-zinc-50 rounded-xl border border-zinc-200">
                        <img
                          src={formImageUrl}
                          alt="Preview"
                          className="w-10 h-10 object-cover rounded-lg border border-zinc-200"
                        />
                        <span className="text-xs text-zinc-600 truncate flex-1">{formImageUrl}</span>
                        <button
                          type="button"
                          onClick={() => setFormImageUrl('')}
                          className="text-xs text-rose-600 font-semibold"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Artisanal Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the craftsmanship, materials, weave, or olfactory notes..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black"
                />
              </div>

              {/* Showcase Flags */}
              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center space-x-2 text-xs font-semibold text-zinc-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsFeatured}
                    onChange={(e) => setFormIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-black focus:ring-black"
                  />
                  <span>Feature on Homepage</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-semibold text-zinc-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBestSeller}
                    onChange={(e) => setFormIsBestSeller(e.target.checked)}
                    className="w-4 h-4 rounded text-black focus:ring-black"
                  />
                  <span>Best Seller Badge</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-semibold text-zinc-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNewArrival}
                    onChange={(e) => setFormIsNewArrival(e.target.checked)}
                    className="w-4 h-4 rounded text-black focus:ring-black"
                  />
                  <span>New Arrival Badge</span>
                </label>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition flex items-center space-x-2 disabled:opacity-50"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <span>Publish to Catalogue</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

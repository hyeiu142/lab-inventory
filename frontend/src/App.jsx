// Copyright 2026 Lab Inventory Contributors
// Licensed under the Apache License, Version 2.0

import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { FlaskConical, PlusCircle, RefreshCw } from 'lucide-react';
import StatsBar from './components/StatsBar';
import SearchFilter from './components/SearchFilter';
import InventoryTable from './components/InventoryTable';
import ItemModal from './components/ItemModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

const API = '/api';

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, available: 0, inUse: 0, underRepair: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  // Modals
  const [itemModal, setItemModal] = useState({ open: false, item: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, item: null });
  const [deleting, setDeleting] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (locationFilter) params.location = locationFilter;

      const [itemsRes, statsRes] = await Promise.all([
        axios.get(`${API}/inventory`, { params }),
        axios.get(`${API}/stats`),
      ]);
      setItems(itemsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError('Failed to load inventory. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, locationFilter]);

  // Debounced fetch on filter change
  useEffect(() => {
    const timer = setTimeout(fetchItems, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleSave = async (formData) => {
    if (itemModal.item) {
      await axios.put(`${API}/inventory/${itemModal.item.id}`, formData);
    } else {
      await axios.post(`${API}/inventory`, formData);
    }
    await fetchItems();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.item) return;
    setDeleting(true);
    try {
      await axios.delete(`${API}/inventory/${deleteModal.item.id}`);
      setDeleteModal({ open: false, item: null });
      await fetchItems();
    } finally {
      setDeleting(false);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setLocationFilter('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <FlaskConical size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                Lab Equipment Inventory
              </h1>
              <p className="text-xs text-gray-500 leading-tight">Laboratory Asset Management System</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchItems}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              title="Refresh"
            >
              <RefreshCw size={17} />
            </button>
            <button
              onClick={() => setItemModal({ open: true, item: null })}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              <PlusCircle size={16} />
              Add Equipment
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Search & Filters */}
        <SearchFilter
          search={search}
          status={statusFilter}
          location={locationFilter}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
          onLocationChange={setLocationFilter}
          onClear={clearFilters}
        />

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <span className="font-semibold">Error:</span> {error}
          </div>
        )}

        {/* Table */}
        <InventoryTable
          items={items}
          loading={loading}
          onEdit={(item) => setItemModal({ open: true, item })}
          onDelete={(item) => setDeleteModal({ open: true, item })}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-gray-400">
        Laboratory Equipment Inventory &mdash; Licensed under{' '}
        <a
          href="https://www.apache.org/licenses/LICENSE-2.0"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600"
        >
          Apache License 2.0
        </a>
      </footer>

      {/* Modals */}
      <ItemModal
        isOpen={itemModal.open}
        item={itemModal.item}
        onClose={() => setItemModal({ open: false, item: null })}
        onSave={handleSave}
      />
      <DeleteConfirmModal
        isOpen={deleteModal.open}
        item={deleteModal.item}
        onClose={() => setDeleteModal({ open: false, item: null })}
        onConfirm={handleDeleteConfirm}
        deleting={deleting}
      />
    </div>
  );
}

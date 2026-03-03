// Copyright 2026 Lab Inventory Contributors
// Licensed under the Apache License, Version 2.0

import { Pencil, Trash2, MapPin, Tag, FlaskConical } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function InventoryTable({ items, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          <span className="ml-3 text-gray-500">Loading inventory...</span>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <FlaskConical size={48} className="mb-3 opacity-30" />
          <p className="text-lg font-medium">No items found</p>
          <p className="text-sm mt-1">Try adjusting your search or add a new item.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs w-8">#</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs">Item Name</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs">Category</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs">Storage Location</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs">Status</th>
              <th className="text-right px-6 py-3 font-semibold text-gray-600 uppercase tracking-wide text-xs">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-gray-400 text-xs">{idx + 1}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FlaskConical size={15} className="text-blue-400 shrink-0" />
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Tag size={13} className="text-gray-400" />
                    {item.category}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <MapPin size={13} className="text-gray-400" />
                    {item.location}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
        Showing {items.length} item{items.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}

// Copyright 2026 Lab Inventory Contributors
// Licensed under the Apache License, Version 2.0

import { PackageCheck, Clock, Wrench, Package } from 'lucide-react';

export default function StatsBar({ stats }) {
  const cards = [
    {
      label: 'Total Items',
      value: stats.total,
      icon: Package,
      color: 'bg-gray-100 text-gray-700',
      iconColor: 'text-gray-500',
    },
    {
      label: 'Available',
      value: stats.available,
      icon: PackageCheck,
      color: 'bg-green-50 text-green-700',
      iconColor: 'text-green-500',
    },
    {
      label: 'In Use',
      value: stats.inUse,
      icon: Clock,
      color: 'bg-blue-50 text-blue-700',
      iconColor: 'text-blue-500',
    },
    {
      label: 'Under Repair',
      value: stats.underRepair,
      icon: Wrench,
      color: 'bg-amber-50 text-amber-700',
      iconColor: 'text-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon, color, iconColor }) => (
        <div key={label} className={`rounded-xl p-4 ${color} flex items-center gap-3`}>
          <div className={`p-2 rounded-lg bg-white/60 ${iconColor}`}>
            <Icon size={20} />
          </div>
          <div>
            <div className="text-2xl font-bold">{value ?? '—'}</div>
            <div className="text-xs font-medium opacity-80">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

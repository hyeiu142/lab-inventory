// Copyright 2026 Lab Inventory Contributors
// Licensed under the Apache License, Version 2.0

import { CheckCircle, Clock, Wrench } from 'lucide-react';

const STATUS_CONFIG = {
  Available: {
    label: 'Available',
    classes: 'bg-green-100 text-green-800 border border-green-200',
    Icon: CheckCircle,
  },
  'In Use': {
    label: 'In Use',
    classes: 'bg-blue-100 text-blue-800 border border-blue-200',
    Icon: Clock,
  },
  'Under Repair': {
    label: 'Under Repair',
    classes: 'bg-amber-100 text-amber-800 border border-amber-200',
    Icon: Wrench,
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    classes: 'bg-gray-100 text-gray-700 border border-gray-200',
    Icon: null,
  };
  const { label, classes, Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${classes}`}
    >
      {Icon && <Icon size={12} />}
      {label}
    </span>
  );
}

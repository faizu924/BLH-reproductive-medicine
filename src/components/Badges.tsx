import React from 'react';

const STATUS_MAP: Record<string, string> = {
  Completed: 'badge-green',
  Confirmed: 'badge-green',
  Active: 'badge-green',
  Obtained: 'badge-green',
  Due: 'badge-green',
  Ongoing: 'badge-blue',
  'In Progress': 'badge-blue',
  Scheduled: 'badge-blue',
  Reviewed: 'badge-blue',
  'Sample Collected': 'badge-blue',
  'Under Assessment': 'badge-blue',
  Next: 'badge-amber',
  Pending: 'badge-amber',
  Planned: 'badge-amber',
  Ordered: 'badge-amber',
  Inactive: 'badge-red',
  Cancelled: 'badge-red',
  Overdue: 'badge-red',
};

const TYPE_MAP: Record<string, string> = {
  IVF: 'badge-purple',
  IUI: 'badge-green',
  ICSI: 'badge-green',
  'Ovulation Induction': 'badge-purple',
  'Frozen Embryo Transfer': 'badge-amber',
  'Hormonal Test': 'badge-purple',
  Ultrasound: 'badge-blue',
  'Male Fertility': 'badge-green',
  'Tubal Assessment': 'badge-amber',
  'Other Tests': 'badge-pink',
  'Initial Consultation': 'badge-purple',
  'Ultrasound / Scan': 'badge-blue',
  'IVF Follow-up': 'badge-green',
  'Fertility Assessment': 'badge-amber',
  'Pregnancy Follow-up': 'badge-pink',
  Treatment: 'badge-green',
  Investigation: 'badge-purple',
  'Follow-up': 'badge-amber',
  Patient: 'badge-blue',
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span className={`badge ${STATUS_MAP[status] || 'badge-blue'}`}>{status}</span>
);

export const TypeBadge: React.FC<{ type: string }> = ({ type }) => (
  <span className={`badge ${TYPE_MAP[type] || 'badge-blue'}`}>{type}</span>
);

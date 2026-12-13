import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Info,
  Terminal,
} from 'lucide-react';

const iconMap = {
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: ShieldAlert,
  cyan: Terminal,
  info: Info,
};

const StatusBadge = ({ label, variant = 'info', showIcon = true }) => {
  const Icon = iconMap[variant] || Info;
  return (
    <span className={`status-badge badge-${variant}`}>
      {showIcon && <Icon size={12} strokeWidth={2.2} />}
      <span>{label}</span>
    </span>
  );
};

export default StatusBadge;

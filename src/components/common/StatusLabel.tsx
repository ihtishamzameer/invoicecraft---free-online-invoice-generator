import React from 'react';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { InvoiceStatus } from '../../types/invoice';

interface StatusLabelProps {
  status: InvoiceStatus;
}

export const StatusLabel: React.FC<StatusLabelProps> = ({ status }) => {
  if (status === 'paid') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>Paid</span>
      </span>
    );
  }
  if (status === 'overdue') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-400">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
        <span>Overdue</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
      <Clock className="h-3.5 w-3.5 shrink-0" />
      <span>Unpaid</span>
    </span>
  );
};

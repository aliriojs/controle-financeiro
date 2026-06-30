import { ReactNode } from 'react';
import './SummaryCard.css';

interface SummaryCardProps {
  label: string;
  value: string;
  valueClass: string;
  icon: ReactNode;
  iconClass: string;
}

export function SummaryCard({ label, value, valueClass, icon, iconClass }: SummaryCardProps) {
  return (
    <div className="summary-card">
      <div className={`summary-card__icon ${iconClass}`}>{icon}</div>
      <span className="summary-card__label">{label}</span>
      <span className={`summary-card__value ${valueClass}`}>{value}</span>
    </div>
  );
}

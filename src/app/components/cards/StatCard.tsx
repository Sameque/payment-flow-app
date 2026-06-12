import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  hint?: string;
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'accent';
  icon?: ReactNode;
}

const ACCENT: Record<NonNullable<StatCardProps['variant']>, string> = {
  default: 'bg-ink-faint',
  success: 'bg-success',
  danger: 'bg-danger',
  warning: 'bg-warning',
  accent: 'bg-accent',
};

export function StatCard({ title, value, hint, variant = 'default', icon }: StatCardProps) {
  return (
    <div className="panel relative overflow-hidden">
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${ACCENT[variant]}`} />
      <div className="px-5 py-4 pl-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label-caps">{title}</p>
            <p className="text-2xl font-semibold tabular-nums text-ink dark:text-ink-dark mt-1.5 leading-none">
              {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
            </p>
            {hint && (
              <p className="text-[11px] text-ink-faint dark:text-ink-faint-dark mt-2">{hint}</p>
            )}
          </div>
          {icon && (
            <div className="text-ink-faint dark:text-ink-faint-dark shrink-0 mt-0.5">{icon}</div>
          )}
        </div>
      </div>
    </div>
  );
}

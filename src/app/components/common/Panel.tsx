import type { ReactNode } from 'react';

interface PanelProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
  className?: string;
}

export function Panel({ title, subtitle, action, children, noPadding, className = '' }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      {title && (
        <div className="panel-header">
          <div>
            <h2 className="text-sm font-medium text-ink dark:text-ink-dark">{title}</h2>
            {subtitle && (
              <p className="text-xs text-ink-faint dark:text-ink-faint-dark mt-0.5">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
    </section>
  );
}

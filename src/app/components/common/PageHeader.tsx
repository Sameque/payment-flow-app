import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 pb-5 border-b border-line dark:border-line-dark">
      <div>
        <h2 className="text-lg font-semibold text-ink dark:text-ink-dark tracking-tight">{title}</h2>
        {description && (
          <p className="text-sm text-ink-muted dark:text-ink-muted-dark mt-1 max-w-2xl">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2 shrink-0">{children}</div>}
    </div>
  );
}

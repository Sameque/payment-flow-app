interface EmptyStateProps {
  title: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="py-16 text-center">
      <p className="text-sm font-medium text-ink-muted dark:text-ink-muted-dark">{title}</p>
      {description && (
        <p className="text-[13px] text-ink-faint dark:text-ink-faint-dark mt-1">{description}</p>
      )}
    </div>
  );
}

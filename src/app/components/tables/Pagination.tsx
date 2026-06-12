import { IconChevronLeft, IconChevronRight } from '@/app/components/common/Icons';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, totalCount, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-line dark:border-line-dark bg-surface-inset/40 dark:bg-surface-inset-dark/30">
      <p className="text-[12px] font-mono text-ink-faint dark:text-ink-faint-dark tabular-nums">
        {totalCount} records
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="btn-ghost flex items-center gap-1"
          aria-label="Previous page"
        >
          <IconChevronLeft width={14} height={14} />
        </button>
        <span className="text-[12px] font-mono text-ink-muted dark:text-ink-muted-dark px-2 tabular-nums">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="btn-ghost flex items-center gap-1"
          aria-label="Next page"
        >
          <IconChevronRight width={14} height={14} />
        </button>
      </div>
    </div>
  );
}

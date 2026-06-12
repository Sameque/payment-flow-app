interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Unable to load this view.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="panel p-8 text-center max-w-md mx-auto">
      <p className="text-sm text-danger mb-1 font-medium">Request failed</p>
      <p className="text-[13px] text-ink-muted dark:text-ink-muted-dark">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-primary mt-5">
          Try again
        </button>
      )}
    </div>
  );
}

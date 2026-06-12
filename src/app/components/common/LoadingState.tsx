interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading data' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-5 h-5 border border-line dark:border-line-dark border-t-accent dark:border-t-accent-dark animate-spin" />
      <p className="text-[13px] text-ink-faint dark:text-ink-faint-dark mt-4 font-mono">{message}</p>
    </div>
  );
}

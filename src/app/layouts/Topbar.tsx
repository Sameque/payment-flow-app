import { useLocation } from 'react-router-dom';
import { IconMoon, IconSun } from '@/app/components/common/Icons';
import { useTheme } from '@/app/providers/ThemeProvider';
import { getRouteMeta } from '@/shared/constants/routes';

export function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const { title, section } = getRouteMeta(pathname);

  return (
    <header className="h-14 shrink-0 bg-surface-raised dark:bg-surface-raised-dark border-b border-line dark:border-line-dark flex items-center justify-between px-6">
      <div>
        <p className="label-caps">{section}</p>
        <h1 className="text-[15px] font-medium text-ink dark:text-ink-dark leading-tight -mt-0.5">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono text-ink-faint dark:text-ink-faint-dark border border-line dark:border-line-dark px-2 py-1">
          <span className="w-1.5 h-1.5 bg-accent" />
          PROD
        </span>

        <button
          type="button"
          onClick={toggleTheme}
          className="p-1.5 text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <IconMoon /> : <IconSun />}
        </button>

        <div className="flex items-center gap-2.5 pl-5 border-l border-line dark:border-line-dark">
          <div className="text-right hidden sm:block">
            <p className="text-[13px] font-medium text-ink dark:text-ink-dark leading-none">S. Admin</p>
            <p className="text-[11px] text-ink-faint dark:text-ink-faint-dark mt-0.5">Operator</p>
          </div>
          <div className="w-8 h-8 bg-surface-inset dark:bg-surface-inset-dark border border-line dark:border-line-dark flex items-center justify-center text-[11px] font-medium text-ink-muted dark:text-ink-muted-dark">
            SA
          </div>
        </div>
      </div>
    </header>
  );
}

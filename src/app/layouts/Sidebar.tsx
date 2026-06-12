import { NavLink } from 'react-router-dom';
import {
  IconAudit,
  IconDashboard,
  IconDlq,
  IconMonitoring,
  IconPayments,
} from '@/app/components/common/Icons';

const NAV = [
  { name: 'Overview', path: '/dashboard', icon: IconDashboard },
  { name: 'Payments', path: '/payments', icon: IconPayments },
  { name: 'Audit', path: '/audit', icon: IconAudit },
  { name: 'DLQ', path: '/dlq', icon: IconDlq },
  { name: 'Monitoring', path: '/monitoring', icon: IconMonitoring },
] as const;

export function Sidebar() {
  return (
    <aside className="w-[220px] shrink-0 h-screen bg-sidebar flex flex-col border-r border-sidebar-line">
      <div className="h-14 flex items-center px-5 border-b border-sidebar-line">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-accent flex items-center justify-center">
            <span className="text-[11px] font-semibold text-white tracking-tight">PF</span>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-sidebar-active leading-none">PaymentFlow</p>
            <p className="text-[10px] text-sidebar-muted mt-0.5 tracking-wide">OPS CONSOLE</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3">
        <p className="label-caps px-2 mb-2 text-sidebar-muted">Navigation</p>
        <ul className="space-y-0.5">
          {NAV.map(({ name, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `group flex items-center gap-2.5 px-2.5 py-2 text-[13px] transition-colors border-l-2 ${
                    isActive
                      ? 'border-accent-dark text-sidebar-active bg-white/[0.04]'
                      : 'border-transparent text-sidebar-muted hover:text-sidebar-active hover:bg-white/[0.02]'
                  }`
                }
              >
                <Icon className="shrink-0 opacity-70 group-hover:opacity-100" />
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-5 py-4 border-t border-sidebar-line">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-sidebar-muted">Platform</span>
          <span className="flex items-center gap-1.5 text-sidebar-active">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-dark" />
            Operational
          </span>
        </div>
      </div>
    </aside>
  );
}

import { IconCheck, IconCircle, IconMinus, IconX } from '@/app/components/common/Icons';
import type { PaymentTimelineStep } from '@/models/payment';
import { formatDate } from '@/shared/helpers/format';

interface PaymentTimelineProps {
  steps: PaymentTimelineStep[];
}

const STEP_ICON = {
  completed: IconCheck,
  pending: IconCircle,
  failed: IconX,
  skipped: IconMinus,
} as const;

const STEP_STYLE = {
  completed: 'border-success text-success bg-success-muted',
  pending: 'border-line dark:border-line-dark text-ink-faint dark:text-ink-faint-dark bg-surface-inset dark:bg-surface-inset-dark',
  failed: 'border-danger text-danger bg-danger-muted',
  skipped: 'border-line dark:border-line-dark text-ink-faint bg-transparent',
} as const;

export function PaymentTimeline({ steps }: PaymentTimelineProps) {
  return (
    <div className="panel p-6">
      <p className="label-caps mb-6">Processing pipeline</p>

      <div className="hidden md:flex items-start">
        {steps.map((step, index) => {
          const Icon = STEP_ICON[step.status];
          const isLast = index === steps.length - 1;

          return (
            <div key={step.id} className={`flex items-start ${isLast ? 'shrink-0' : 'flex-1'}`}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 border flex items-center justify-center shrink-0 ${STEP_STYLE[step.status]}`}
                >
                  <Icon width={14} height={14} />
                </div>
                <div className="mt-3 text-center w-28">
                  <p className="text-[13px] font-medium text-ink dark:text-ink-dark leading-tight">
                    {step.label}
                  </p>
                  <p className="text-[10px] font-mono text-ink-faint dark:text-ink-faint-dark mt-1 truncate">
                    {step.eventType}
                  </p>
                  {step.timestamp && (
                    <p className="text-[10px] text-ink-faint dark:text-ink-faint-dark mt-1">
                      {formatDate(step.timestamp)}
                    </p>
                  )}
                </div>
              </div>
              {!isLast && (
                <div
                  className={`flex-1 h-px mt-4 mx-2 ${
                    step.status === 'completed' ? 'bg-success/40' : 'bg-line dark:bg-line-dark'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="md:hidden space-y-0">
        {steps.map((step, index) => {
          const Icon = STEP_ICON[step.status];
          return (
            <div key={step.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 border flex items-center justify-center shrink-0 ${STEP_STYLE[step.status]}`}
                >
                  <Icon width={12} height={12} />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 min-h-8 bg-line dark:bg-line-dark my-1" />
                )}
              </div>
              <div className="pb-5 pt-0.5">
                <p className="text-[13px] font-medium text-ink dark:text-ink-dark">{step.label}</p>
                <p className="text-[10px] font-mono text-ink-faint dark:text-ink-faint-dark mt-0.5">
                  {step.eventType}
                </p>
                {step.timestamp && (
                  <p className="text-[11px] text-ink-faint dark:text-ink-faint-dark mt-1">
                    {formatDate(step.timestamp)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

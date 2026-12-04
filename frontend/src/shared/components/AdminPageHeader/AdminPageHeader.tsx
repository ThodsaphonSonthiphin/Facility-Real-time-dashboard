import type { AdminPageHeaderProps } from './type';

/**
 * Standardized header across all Admin pages (Heuristic #4: Consistency & Standards).
 * Keeps typography, subtitle rhythm, and right-aligned actions uniform on desktop and mobile.
 */
export function AdminPageHeader({
  kicker, title, titleSize = 'standard', subtitle, badge, actions, back, className,
}: AdminPageHeaderProps) {
  return (
    <header className={`flex flex-col gap-1.5 border-b border-border pb-4${className ? ` ${className}` : ''}`}>
      {back && <div className="flex items-center">{back}</div>}
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {kicker && <p className="font-mono text-xs font-medium tracking-wider text-signal-text uppercase">{kicker}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <h1 className={`font-display text-2xl font-semibold text-text${titleSize === 'prominent' ? ' sm:text-3xl' : ''}`}>
              {title}
            </h1>
            {badge}
          </div>
          {subtitle !== undefined && (
            <p className="min-h-5 text-sm text-text-2">{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-2">{actions}</div>
        )}
      </div>
    </header>
  );
}

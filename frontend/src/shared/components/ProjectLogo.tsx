export function ProjectLogo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <div className="inline-flex min-w-0 items-center gap-2.5">
      <span aria-hidden="true" className={compact ? 'size-2.5 shrink-0 bg-signal' : 'size-3 shrink-0 bg-signal'} />
      <div className="flex min-w-0 flex-col">
        <span
          className={`truncate font-display font-semibold tracking-wide ${
            compact ? 'text-sm' : 'text-base'
          } ${dark ? 'text-on-accent' : 'text-text'}`}
        >
          FACILITY OPS
        </span>
        <span
          className={`truncate font-mono text-xs ${
            dark ? 'text-ink-muted' : 'text-text-2'
          }`}
        >
          Janitorial Management Dashboard
        </span>
      </div>
    </div>
  );
}

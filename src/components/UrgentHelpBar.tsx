export function UrgentHelpBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-surface/90 px-4 py-4 shadow-[0_-12px_40px_-8px_rgb(7_11_18/0.12)] backdrop-blur-2xl sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between lg:px-4">
        <div className="flex items-start gap-4">
          <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-mint to-surface-2 text-primary shadow-inner-soft ring-1 ring-primary/15">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </span>
          <div>
            <p className="font-display text-base font-bold text-ink">Need urgent help right now?</p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
              We can flag available pros nearby — you still choose who to message.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border-strong bg-ink px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-navy sm:w-auto"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Request urgent assistance
        </button>
      </div>
    </div>
  )
}

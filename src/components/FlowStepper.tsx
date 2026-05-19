type Step = { key: string; label: string; short?: string }

type FlowStepperProps = {
  steps: Step[]
  current: number
  onSelect?: (index: number) => void
}

export function FlowStepper({ steps, current, onSelect }: FlowStepperProps) {
  return (
    <div className="mt-8 flex items-center gap-2 overflow-x-auto sm:gap-3">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <button
            key={s.key}
            type="button"
            disabled={!onSelect || i > current}
            onClick={() => onSelect?.(i)}
            className={[
              'flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-left transition sm:px-4',
              active
                ? 'border-primary/35 bg-mint/80 shadow-sm'
                : done
                  ? 'border-primary/20 bg-surface-2'
                  : 'border-border bg-surface-2/60 opacity-70',
            ].join(' ')}
          >
            <span
              className={[
                'flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold',
                active || done ? 'bg-primary text-white' : 'bg-surface-3 text-subtle',
              ].join(' ')}
            >
              {done ? '✓' : i + 1}
            </span>
            <span className="hidden text-sm font-bold text-ink sm:inline">{s.label}</span>
            <span className="text-sm font-bold text-ink sm:hidden">{s.short ?? s.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function FlowDiagram() {
  const steps = [
    {
      label: "Your Program",
      sub: "CPI summon()",
      color: "text-accent",
      border: "border-accent/30",
      bg: "bg-accent/5",
    },
    {
      label: "ContextX",
      sub: "Escrow + verify",
      color: "text-foreground",
      border: "border-border",
      bg: "bg-surface-raised",
    },
    {
      label: "Clockwork",
      sub: "Fetch & upload",
      color: "text-violet",
      border: "border-violet/30",
      bg: "bg-violet/5",
    },
    {
      label: "Shadow Drive",
      sub: "Archival storage",
      color: "text-amber",
      border: "border-amber/30",
      bg: "bg-amber/5",
    },
  ];

  return (
    <div className="relative rounded-xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-4 sm:flex-1 sm:flex-col sm:gap-3">
            <div
              className={`flex flex-1 flex-col rounded-lg border px-4 py-3 ${step.border} ${step.bg}`}
            >
              <span className={`font-mono text-sm font-medium ${step.color}`}>
                {step.label}
              </span>
              <span className="mt-0.5 text-xs text-muted">{step.sub}</span>
            </div>
            {i < steps.length - 1 && (
              <svg
                className="hidden h-4 w-8 shrink-0 text-border sm:block"
                viewBox="0 0 32 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M0 8 H24 M20 4 L28 8 L20 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="4 4"
                  style={{ animation: "flow-dash 1s linear infinite" }}
                />
              </svg>
            )}
            {i < steps.length - 1 && (
              <svg
                className="h-4 w-4 shrink-0 rotate-90 text-border sm:hidden"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M8 0 V12 M4 8 L8 12 L12 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted font-mono">
        summon → fetch → upload → callback → delete
      </p>
    </div>
  );
}
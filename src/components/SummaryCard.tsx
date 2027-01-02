type SummaryCardProps = {
  label: string
  value: string
  tone?: 'neutral' | 'income' | 'expense'
}

// Tailwind only finds class names written in full, so `text-${tone}` would not work.
const toneClasses = {
  neutral: 'text-slate-900',
  income: 'text-income',
  expense: 'text-expense',
}

export function SummaryCard({ label, value, tone = 'neutral' }: SummaryCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-md">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd className={`mt-1 text-2xl font-semibold ${toneClasses[tone]}`}>{value}</dd>
    </div>
  )
}

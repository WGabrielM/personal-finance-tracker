import type { ReactNode } from 'react'

type PanelProps = {
  title: string
  children: ReactNode
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="mt-8 rounded-xl bg-white p-5 shadow-md">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

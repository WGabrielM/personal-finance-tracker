const LOCALE = 'en-US'
const CURRENCY = 'BRL'

const moneyFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY,
})

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: 'medium',
  // new Date('2026-12-05') means midnight in UTC. Without this line, a browser
  // in Brazil would show the day before.
  timeZone: 'UTC',
})

export function formatMoney(amountInCents: number): string {
  return moneyFormatter.format(amountInCents / 100)
}

export function formatDate(date: string): string {
  return dateFormatter.format(new Date(date))
}

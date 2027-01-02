export function Header() {
  return (
    <header className="bg-brand text-white">
      {/* The extra space at the bottom is where the cards overlap the header. */}
      <div className="mx-auto max-w-5xl px-4 pt-8 pb-20">
        <h1 className="text-2xl font-bold">Personal Finance Tracker</h1>
        <p className="mt-1">See where your money goes.</p>
      </div>
    </header>
  )
}

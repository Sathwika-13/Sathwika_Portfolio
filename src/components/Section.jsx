export default function Section({ id, title, subtitle, alt = false, children }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${alt ? 'bg-white' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 text-lg text-slate-600">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

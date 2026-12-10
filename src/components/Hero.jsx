import { Download, Mail } from 'lucide-react'
import { profile } from '../data'

const base = import.meta.env.BASE_URL
const facts = ['1.5+ years experience', 'Sify Technologies · FedEx', 'Hyderabad, India']

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-24">
      <div className="rise max-w-3xl">
        <p className="mb-4 text-sm font-semibold text-accent">{profile.name} · Business and data analyst</p>
        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">{profile.headline}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`${base}resume.pdf`} download="Sathwika_Resume.pdf" className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-800">
            <Download size={18} aria-hidden="true" /> Download Resume
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-navy hover:border-navy">
            <Mail size={18} aria-hidden="true" /> Let’s Connect
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold text-slate-600">
          {facts.map((f) => <li key={f} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{f}</li>)}
        </ul>
      </div>
    </section>
  )
}

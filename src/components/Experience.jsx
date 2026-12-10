import Section from './Section'
import { experience as xp } from '../data'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience" subtitle="One employer, two client engagements.">
      <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-extrabold text-navy">{xp.org}</h3>
          <p className="text-sm font-semibold text-slate-500">{xp.period} · {xp.duration}</p>
        </div>
        <p className="mt-1 font-semibold text-accent">{xp.role}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Core responsibilities">
          {xp.responsibilities.map((r) => <li key={r} className="rounded-full bg-navy-50 px-3 py-1.5 text-sm font-medium text-navy">{r}</li>)}
        </ul>
      </div>
      <ol className="relative ml-3 border-l-2 border-slate-200 pl-8">
        {xp.engagements.map((e) => (
          <li key={e.client} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-slate-50 bg-accent ring-2 ring-accent/30" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-500">{e.period}</p>
            <h3 className="mt-1 text-xl font-extrabold text-navy">{e.client}</h3>
            <p className="font-semibold text-slate-600">{e.title}, via Compass Group India</p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

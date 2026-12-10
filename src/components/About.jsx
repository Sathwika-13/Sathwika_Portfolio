import Section from './Section'
import { about } from '../data'

export default function About() {
  return (
    <Section id="about" title="About me" subtitle="Analytical thinking, applied to real business questions." alt>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          {about.traits.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <dt className="font-bold text-navy">{t}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

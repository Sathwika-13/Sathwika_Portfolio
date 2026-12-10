import Section from './Section'
import { skills } from '../data'
import { iconMap } from './icons'

export default function Skills() {
  return (
    <Section id="skills" title="Skills and expertise" alt>
      <div className="grid gap-6 max-w-3xl">
        {skills.map(({ title, icon, items }) => {
          const Icon = iconMap[icon]
          return (
            <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white"><Icon size={22} aria-hidden="true" /></span>
              <h3 className="mt-4 text-xl font-extrabold text-navy">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => <li key={s} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700">{s}</li>)}
              </ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

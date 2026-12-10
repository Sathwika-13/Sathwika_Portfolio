import { GraduationCap } from 'lucide-react'
import Section from './Section'
import { achievements, education } from '../data'
import { iconMap } from './icons'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements and education" alt>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          {achievements.map(({ icon, title, org, text }) => {
            const Icon = iconMap[icon]
            return (
              <article key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><Icon size={22} aria-hidden="true" /></span>
                <div>
                  <h3 className="text-lg font-extrabold text-navy">{title}</h3>
                  <p className="text-sm font-semibold text-accent">{org}</p>
                  <p className="mt-2 text-slate-600">{text}</p>
                </div>
              </article>
            )
          })}
        </div>
        <article id="education" className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <h3 className="text-lg font-extrabold text-navy">{education.degree}</h3>
            <p className="mt-1 text-slate-600">{education.school}</p>
            <p className="mt-2 text-sm font-semibold text-slate-500">Graduated {education.year} · GPA {education.gpa}</p>
          </div>
        </article>
      </div>
    </Section>
  )
}

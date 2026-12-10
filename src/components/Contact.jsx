import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const field = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // Opens the visitor's email app with the message filled in. To receive messages
  // directly instead, point this form at a service such as Formspree or Netlify Forms.
  const submit = (e) => {
    e.preventDefault()
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Section id="contact" title="Let’s connect">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <ul className="space-y-4">
          {[
            [Mail, profile.email, `mailto:${profile.email}`],
          ].map(([Icon, label, href]) => (
            <li key={href}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-accent">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-white"><Icon size={20} aria-hidden="true" /></span>
                <span className="font-semibold text-navy group-hover:text-accent">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <label className="block font-semibold text-navy">Name
            <input required className={field} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
          </label>
          <label className="mt-5 block font-semibold text-navy">Email
            <input required type="email" className={field} value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@company.com" />
          </label>
          <label className="mt-5 block font-semibold text-navy">Message
            <textarea required rows={5} className={field} value={f.message} onChange={set('message')} placeholder="How can I help?" />
          </label>
          <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-800">
            <Send size={18} aria-hidden="true" /> Send message
          </button>
        </form>
      </div>
    </Section>
  )
}

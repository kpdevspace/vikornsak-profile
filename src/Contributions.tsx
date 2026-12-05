import { useState } from 'react'
import days from './contributions.json'

const colors = ['#28483e', '#496e50', '#75a367', '#a4c784', '#dcf4ac']
const total = days.reduce((sum, day) => sum + day.count, 0)
const offset = new Date(days[0].date).getUTCDay()
const width = 26 + 14 * Math.ceil((days.length + offset) / 7)
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })

function describe(day: typeof days[number]) {
  return dateFormat.format(new Date(day.date)) + ' · ' + day.count + (day.count === 1 ? ' contribution' : ' contributions')
}

export function Contributions() {
  const [selected, select] = useState(days.length - 1)
  return <figure className="activity">
    <figcaption>GitHub contributions</figcaption>
    <p><strong>{total.toLocaleString('en')}</strong> contributions in the last year</p>
    <div className="calendar-scroll">
      <svg viewBox={`0 0 ${width} 117`} aria-label="Daily contributions" role="group">
        {['Mon', 'Wed', 'Fri'].map((label, i) => <text key={label} x="0" y={42 + 28*i}>{label}</text>)}
        {days.map((day, index) => {
          const slot = index + offset
          const x = 26 + 14 * Math.floor(slot / 7)
          const y = 19 + 14 * (slot % 7)
          return <g key={day.date}>
            {day.date.endsWith('-01') && x < width - 22 && <text x={x} y="11">{new Date(day.date).toLocaleString('en', {month:'short', timeZone:'UTC'})}</text>}
            <rect x={x} y={y} width="12" height="12" rx="2" fill={colors[day.level]}
              role="button" aria-label={describe(day)} aria-pressed={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onFocus={() => select(index)} onPointerEnter={() => select(index)} onClick={() => select(index)}
              onKeyDown={event => {
                const steps: Record<string, number> = {ArrowRight: 7, ArrowLeft: -7, ArrowUp: -1, ArrowDown: 1}
                if (event.key in steps) {
                  event.preventDefault()
                  const next = Math.max(0, Math.min(days.length - 1, index + steps[event.key]))
                  event.currentTarget.ownerSVGElement?.querySelectorAll('rect')[next]?.focus()
                }
              }} />
          </g>
        })}
      </svg>
    </div>
    <p aria-live="polite">{describe(days[selected])}</p>
    <small>{days.filter(day => day.count > 0).length} active days · {days[0].date} – {days[days.length-1].date} · Brighter squares indicate more activity.</small>
  </figure>
}

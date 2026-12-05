import { useState } from 'react'
import calendar from './contributions.json'

const days = Object.entries(calendar.totals)
const months = Array.from({ length: 12 }, (_, month) =>
  new Date(Date.UTC(2000, month, 1)).toLocaleString('en', { month: 'short', timeZone: 'UTC' }))
const colors = ['#28483e', '#496e50', '#75a367', '#a4c784', '#dcf4ac']
const peak = Math.max(1, ...days.map(([, count]) => count))
const period = calendar.firstYear + '–' + calendar.lastYear

function describe(index: number) {
  const [key, count] = days[index]
  const [month, day] = key.split('-').map(Number)
  return months[month - 1] + ' ' + day + ' · ' + count + (count === 1 ? ' contribution' : ' contributions') + ' across ' + period
}

export function Contributions() {
  const [selected, select] = useState<number | null>(null)
  return <figure className="activity">
    <figcaption>GitHub contributions · All years</figcaption>
    <div className="calendar-scroll">
      <svg viewBox="0 0 472 191" role="group" aria-label={'Contributions by month and day across ' + period}>
        {[1, 5, 10, 15, 20, 25, 31].map(day =>
          <text key={day} x={30 + 14 * (day - 1)} y="11">{day}</text>)}
        {months.map((month, i) => <text key={month} x="0" y={29 + 14 * i}>{month}</text>)}
        {days.map(([key, count], index) => {
          const [month, day] = key.split('-').map(Number)
          const level = Math.ceil(4 * Math.log1p(count) / Math.log1p(peak))
          return <rect key={key} x={30 + 14 * (day - 1)} y={19 + 14 * (month - 1)}
            width="12" height="12" rx="2" fill={colors[level]} role="button"
            aria-label={describe(index)} aria-pressed={selected === index}
            tabIndex={index === (selected ?? 0) ? 0 : -1}
            onFocus={() => select(index)} onPointerEnter={() => select(index)} onClick={() => select(index)}
            onKeyDown={event => {
              const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
              if (step) {
                event.preventDefault()
                event.currentTarget.ownerSVGElement?.querySelectorAll('rect')[index + step]?.focus()
              }
              if (event.key === 'Escape') select(null)
            }} />
        })}
      </svg>
    </div>
    <output aria-live="polite">{selected !== null && describe(selected)}</output>
  </figure>
}

import calendar from './contributions.json'

const colors = ['#eff2f5', '#aceebb', '#4ac26b', '#2da44e', '#116329']
const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
// A common leap-year layout keeps February 29 visible across all source years.
// January 1, 2012 was a Sunday, the first row of a GitHub calendar week.
const cells = Object.entries(calendar.totals).sort().map(([key, count], index) => ({
  key,
  count,
  monthLabel: key.endsWith('-01') ? monthName.format(new Date('2012-' + key + 'T00:00:00Z')) : '',
  x: 30 + Math.floor(index / 7) * 14,
  y: 18 + index % 7 * 14,
}))
const peak = Math.max(1, ...cells.map(cell => cell.count))

export function Contributions() {
  return <figure className="activity">
    <figcaption>GitHub contributions · All years</figcaption>
    <div className="calendar-scroll">
      <svg viewBox="0 0 774 118" role="img" aria-label={`Public contributions from ${calendar.firstYear} through ${calendar.lastYear}, combined by month and day on a shared leap-year calendar.`}>
        {['Mon', 'Wed', 'Fri'].map((label, index) =>
          <text key={label} x="0" y={41 + index * 28}>{label}</text>)}
        {cells.map(({ key, count, monthLabel, x, y }) =>
          <g key={key}>
            {monthLabel && <text x={x} y="11">{monthLabel}</text>}
            <rect x={x} y={y} width="11" height="11" rx="2"
              fill={colors[Math.ceil(4 * Math.log1p(count) / Math.log1p(peak))]} />
          </g>)}
      </svg>
    </div>
    <div className="calendar-key" aria-hidden="true">Less
      {colors.map(color => <span key={color} style={{ backgroundColor: color }} />)}
      More
    </div>
  </figure>
}

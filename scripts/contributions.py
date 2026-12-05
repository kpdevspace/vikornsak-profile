from datetime import date, timedelta
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen


class Calendar(HTMLParser):
    def __init__(self):
        super().__init__()
        self.days = {}

    def handle_starttag(self, tag, attrs):
        cell = dict(attrs)
        if tag == 'td' and cell.get('data-level') in ('0', '1', '2', '3', '4'):
            self.days[date.fromisoformat(cell['data-date'])] = int(cell['data-level'])


calendar = Calendar()
with urlopen('https://github.com/users/kpdevspace/contributions', timeout=20) as response:
    calendar.feed(response.read().decode())
days = sorted(calendar.days)
if not 360 <= len(days) <= 371 or (days[-1] - days[0]).days + 1 != len(days):
    raise ValueError('Incomplete GitHub contribution calendar')

start = days[0] - timedelta(days=(days[0].weekday() + 1) % 7)
colors = ['#28483e', '#496e50', '#75a367', '#a4c784', '#dcf4ac']
parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 765 145">',
         '<style>text{fill:#dce9d8;font:10px sans-serif}</style>']
for row, label in [(1, 'Mon'), (3, 'Wed'), (5, 'Fri')]:
    parts.append(f'<text x="0" y="{28+14*row}">{label}</text>')
for day in days:
    week, row = divmod((day - start).days, 7)
    x, y = 26 + 14 * week, 19 + 14 * row
    if day.day == 1 and week < 52:
        parts.append(f'<text x="{x}" y="11">{day:%b}</text>')
    level = calendar.days[day]
    parts.append(f'<rect x="{x}" y="{y}" width="11" height="11" rx="2" fill="{colors[level]}"/>')
active = sum(value > 0 for value in calendar.days.values())
parts.append(f'<text x="0" y="138">{active} active days · {days[0]:%d %b %Y} – {days[-1]:%d %b %Y}</text>')
parts.append('<text x="620" y="138">Less</text>')
for level, color in enumerate(colors):
    parts.append(f'<rect x="{648+14*level}" y="128" width="11" height="11" rx="2" fill="{color}"/>')
parts.append('<text x="722" y="138">More</text></svg>')
Path('public/contributions.svg').write_text('\n'.join(parts))

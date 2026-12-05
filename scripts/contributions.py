import json
import re
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen


class Calendar(HTMLParser):
    def __init__(self):
        super().__init__()
        self.days = {}
        self.counts = {}
        self.tooltip = None

    def handle_starttag(self, tag, attrs):
        cell = dict(attrs)
        if tag == 'td' and cell.get('data-level') in ('0', '1', '2', '3', '4'):
            self.days[date.fromisoformat(cell['data-date'])] = (cell['id'], int(cell['data-level']))
        if tag == 'tool-tip':
            self.tooltip = cell.get('for')

    def handle_data(self, text):
        if self.tooltip:
            count = re.match(r'(No|[0-9,]+) contributions? on ', text.strip())
            if count:
                value = count.group(1)
                self.counts[self.tooltip] = 0 if value == 'No' else int(value.replace(',', ''))

    def handle_endtag(self, tag):
        if tag == 'tool-tip':
            self.tooltip = None


calendar = Calendar()
with urlopen('https://github.com/users/kpdevspace/contributions', timeout=20) as response:
    html = response.read().decode()
    calendar.feed(html)
days = sorted(calendar.days)
if not 360 <= len(days) <= 371 or (days[-1] - days[0]).days + 1 != len(days):
    raise ValueError('Incomplete GitHub contribution calendar')

records = []
for day in days:
    cell, level = calendar.days[day]
    records.append(dict(date=day.isoformat(), level=level, count=calendar.counts[cell]))

total = re.search(r'([0-9,]+)\s+contributions?\s+in the last year', html)
if not total or int(total[1].replace(',', '')) != sum(day['count'] for day in records):
    raise ValueError('Daily counts differ from the GitHub annual total')
Path('src/contributions.json').write_text(json.dumps(records, indent=2) + '\n')

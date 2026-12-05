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


# kpdevspace joined GitHub in March 2013.
today = date.today()
totals = {}
for year in range(2013, today.year + 1):
    first = date(year, 1, 1)
    last = min(today, date(year, 12, 31))
    url = f'https://github.com/users/kpdevspace/contributions?from={first}&to={year}-12-31'
    calendar = Calendar()
    with urlopen(url, timeout=20) as response:
        html = response.read().decode()
    calendar.feed(html)
    days = sorted(day for day in calendar.days if first <= day <= last)
    if len(days) != (last - first).days + 1:
        raise ValueError(f'Incomplete calendar for {year}')
    annual = 0
    for day in days:
        cell, _ = calendar.days[day]
        count = calendar.counts[cell]
        key = day.strftime('%m-%d')
        totals[key] = totals.get(key, 0) + count
        annual += count
    match = re.search(rf'([0-9,]+)\s+contributions?\s+in {year}', html)
    if not match or int(match[1].replace(',', '')) != annual:
        raise ValueError(f'Contribution count mismatch for {year}')

data = dict(firstYear=2013, lastYear=today.year, totals=dict(sorted(totals.items())))
Path('src/contributions.json').write_text(json.dumps(data, indent=2) + '\n')

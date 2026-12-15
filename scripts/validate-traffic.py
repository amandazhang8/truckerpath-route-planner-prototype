"""Validate the static Traffic and Cameras series without third-party dependencies."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json
import re

ROOT = Path(__file__).resolve().parents[1]

def clean(value):
    return ' '.join(value.split())

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.h1 = 0
        self.canonical = []
        self.descriptions = []
        self.links = []
        self.schema = []
        self.stylesheets = []
        self.faq = []
        self.mode = None
        self.parts = []
        self.question = ''
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'h1': self.h1 += 1
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical.append(a.get('href'))
        if tag == 'link' and a.get('rel') == 'stylesheet': self.stylesheets.append(a.get('href', ''))
        if tag == 'meta' and a.get('name') == 'description': self.descriptions.append(a.get('content', ''))
        if tag == 'a': self.links.append(a.get('href', ''))
        if tag == 'script' and a.get('type') == 'application/ld+json': self.mode, self.parts = 'schema', []
        if tag == 'summary': self.mode, self.parts = 'question', []
        if tag == 'div' and 'tpl-faq-answer' in a.get('class', '').split(): self.mode, self.parts = 'answer', []
    def handle_data(self, data):
        if self.mode: self.parts.append(data)
    def handle_endtag(self, tag):
        if self.mode == 'schema' and tag == 'script':
            self.schema.append(json.loads(''.join(self.parts))); self.mode = None
        elif self.mode == 'question' and tag == 'summary':
            self.question = clean(''.join(self.parts)); self.mode = None
        elif self.mode == 'answer' and tag == 'div':
            self.faq.append((self.question, clean(''.join(self.parts)))); self.mode = None

def faq_nodes(data):
    if isinstance(data, dict):
        if data.get('@type') == 'FAQPage': yield data
        for value in data.values(): yield from faq_nodes(value)
    elif isinstance(data, list):
        for value in data: yield from faq_nodes(value)

pages = sorted([*ROOT.glob('traffic/**/*.html'), *ROOT.glob('traffic-cameras/**/*.html')])
assert len(pages) == 71, f'Unexpected series scope: {len(pages)} pages'
for path in pages:
    source = path.read_text()
    page = Page(); page.feed(source)
    route = '/' + path.parent.relative_to(ROOT).as_posix() + '/'
    assert page.h1 == 1, (route, 'one H1 required')
    assert page.canonical == ['https://truckerpath.com' + route], (route, 'canonical')
    assert len(page.descriptions) == 1 and page.descriptions[0], (route, 'description')
    assert sum('assets/traffic.css' in x for x in page.stylesheets) == 1, (route, 'shared series stylesheet')
    nodes = [n for data in page.schema for n in faq_nodes(data)]
    assert len(nodes) == 1, (route, 'FAQ schema')
    encoded = [(clean(x['name']), clean(x['acceptedAnswer']['text'])) for x in nodes[0]['mainEntity']]
    assert encoded == page.faq, (route, 'visible FAQ differs from JSON-LD')
    for link in page.links:
        u = urlsplit(link)
        if u.scheme or u.netloc: continue
        target = u.path.lstrip('/')
        if target.startswith(('traffic/', 'traffic-cameras/')):
            assert (ROOT / target / 'index.html').is_file() or (ROOT / target).is_file(), (route, link)
            assert not re.search(r'(?:^|&)utm_', u.query), (route, 'UTM on internal link')
    assert not re.search(r'A route that fits the truck|You get the .* cameras|Truck [Tt]ravel [Ii]nformation', source), (route, 'legacy copy')
print(f'PASS: {len(pages)} pages; canonical, H1, description, FAQ/schema parity, series links, and legacy copy.')

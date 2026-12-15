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

# Both views of a state/interstate pair must come from the same inventory.
cameras = ROOT / 'traffic-cameras'
inventory = {}
for path in cameras.glob('*/index.html'):
    slug = path.parent.name
    board = path.read_text().split('<div class="tp-cam-board">')[1]
    for group in re.split('<section class="tp-cam-(?:state|count)">', board)[1:]:
        group = group.split('</section>')[0]
        place = re.sub('<[^>]+>', '', re.search('<h3>(.*?)</h3>', group)[1])
        count = re.search(r'data-title="See all (\d+) cameras"', group)
        if not count:
            assert '<p>1 camera</p>' in group and '>View camera</a>' in group, (slug, place)
        total = int(count[1]) if count else 1
        names = re.findall('data-place="([^"]+)"', group)
        labels = re.findall('class="rp-cam-place" aria-hidden="true">([^<]+)</span>', group)
        assert len(labels) == len(names) <= min(total, 3), (slug, place)
        for name, label in zip(names, labels):
            if re.fullmatch(r'SR[ -]\d+', name):
                state = place.lower() if slug.startswith('i-') else slug
                highway = slug.upper() if slug.startswith('i-') else place
                kind = {'indiana': 'State Road', 'ohio': 'State Route', 'california': 'State Route'}[state]
                assert label == f'{highway} · {kind} {name[3:]}', (slug, place, label)
        inventory[slug, place.lower().replace(' ', '-')] = total, names, labels

pairs = 0
for (slug, place), data in inventory.items():
    if (place, slug) in inventory:
        assert data == inventory[place, slug], (slug, place)
        pairs += 1
directory = (cameras / 'index.html').read_text()
counts = 0
for slug, card in re.findall(r'<a class="tp-planner-lane tp-directory-card" href="traffic-cameras/([^/]+)/"(.*?)</a>', directory, re.S):
    for place, n in re.findall('<span class="tp-camera-count"><span>([^<]+)</span><b>([^<]+)</b>', card):
        assert inventory[slug, place.lower().replace(' ', '-')][0] == int(n), (slug, place, n)
        counts += 1
assert pairs and counts
print(f'PASS: {pairs // 2} shared camera groups, {counts} directory counts and state road display labels.')
for path in cameras.glob('*/index.html'):
    slug = path.parent.name
    page = Page()
    page.feed(path.read_text())
    answers = ' '.join(a for q, a in page.faq).replace('‑', '-').lower()
    for (source, place), (n, _, _) in inventory.items():
        if source == slug:
            phrase = f'{n} on {place}' if place.startswith('i-') else f"{n} in {place.replace('-', ' ')}"
            assert re.search(r'\b' + re.escape(phrase) + r'\b', answers), (slug, phrase)
print('PASS: camera FAQ counts match listed groups.')

# A camera page always has two public next steps. Never invent a traffic detail URL.
seen = set()
for path in cameras.rglob('index.html'):
    source = path.read_text()
    slug = path.parent.name
    links = re.findall(r'<a class="tp-drive-tool tp-drive-tool--(\w+)" href="([^"]+)"', source)
    assert [k for k, _ in links] == ['traffic', 'route'], path
    local = ROOT / 'traffic' / slug / 'index.html'
    assert links[0][1] == (f'traffic/{slug}/' if local.exists() else 'traffic/'), path
    target = urlsplit(links[1][1].replace('&amp;', '&'))
    assert target.path == 'index.html' and target.fragment == 'tp-check', path
    assert bool(target.query) == (slug.startswith('i-') and slug != 'i-69'), path
    assert source.index('tp-drive-tools') < source.index('id="tp-cam-faq-title"'), path
    assert 'tp-planner-lane_fact' not in source and 'tp-camera-related' not in source, path
for path in (ROOT / 'traffic').glob('*/index.html'):
    if path.parent.name == '511':
        continue
    source = path.read_text()
    notes = re.findall(r'<section class="tp-local-check"><h3>(.*?)</h3><p>(.*?)</p></section>', source)
    assert len(notes) == 1 and notes[0] not in seen, path
    assert source.index('tp-local-check') < source.index('tp-state-tools'), path
    seen.add(notes[0])
for pattern in [r'<title>(.*?)</title>', r'name="description" content="([^"]+)"',r'<h1[^>]*>(.*?)</h1>']:
    assert len(set(re.search(pattern, p.read_text())[1] for p in pages)) == len(pages)
print(f'PASS: camera cross-links, {len(seen)} local driving notes and unique page titles, H1s and descriptions.')

# Ensure the two-column offer and the 29 individual road notes match the handoff.
from html import unescape
spec = (ROOT / 'docs/prd-511.md').read_text()
for path in (ROOT / 'traffic').rglob('index.html'):
    source = path.read_text()
    offers = re.findall(r'<section class="tp-planner-offer".*?</section>', source, re.S)
    assert len(offers) == 1 and offers[0].count('js-pitch') == 1, path
    rows = re.findall(r'<strong>(.*?)</strong>(.*?)</div>', offers[0])
    assert len(rows) == 3 and len(set(rows)) == 3, path
    for title, desc in rows:
        assert f'`{title}` — {desc}' in spec, (path, title)
    lede = re.search(r'__lede">([^<]+)', offers[0])[1]
    assert lede in spec and '20261215-trial' in source, path
    for title, detail in re.findall(r'tp-local-check"><h3>(.*?)</h3><p>(.*?)</p>',source):
        assert unescape(f'| {path.parent.name} | {title} | {detail} |').replace('‑','-') in spec.replace('‑','-'), path
for path in cameras.rglob('index.html'):
    assert 'js-pitch' not in path.read_text(), path
assert re.search(r'name="description" content="([^"]+)"',(ROOT/'traffic/511/index.html').read_text())[1] in spec
print('PASS: Traffic benefits, page-specific trip notes, 511 meta and camera membership exclusions.')

# Trial CTA must include its visible qualifier. Checkout confirms eligibility.
for path in (ROOT / 'traffic').rglob('index.html'):
    source = path.read_text()
    assert not re.search(r'\b30[ -]days?\b|reports of crashes|locate the delay', source, re.I), path
    assert 'id="tp-pitch-title">Truck GPS Navigation</h2>' in source, path
    assert source.count('<span>Start Your 7-Day Free Trial</span>') == 1, path
    assert source.count('aria-describedby="tp-trial-note"') == 1, path
    assert source.count('<p id="tp-trial-note">Free trial for eligible users.</p>') == 1, path
    assert 'window.tpPaintMembership(role(), membershipUrl())' in source, path
    if 'tp-state-corridors' in source:
        assert '<button class="tp-road-line js-traffic-road"' in source, path
    if path.parent.name == 'traffic':
        assert '>Traffic by Highway or State</h1>' in source
    elif path.parent.name.startswith('i-'):
        assert 'View available 511 alerts in the Trucker Path app. Coverage varies by state and location.' in source, path
print('PASS: plan CTAs, directory heading, road buttons and 511 scope.')

#!/usr/bin/env python3
"""Build crew-to-do.com v2 for Tilda (T123 blocks) from Crew-To-Do-App/website.

Step 1:  python3 build_tilda.py assets <path-to-website>   -> copy assets into crew-to-do/ (patched for CDN)
Step 2:  commit + push, take the commit hash H
Step 3:  python3 build_tilda.py snippets <path-to-website> H -> crew-to-do/tilda/*.html
"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
DST = os.path.join(ROOT, 'crew-to-do')
PAGES = {  # tilda snippet -> source html, page path on Tilda
    'index': 'index.html',
    'privacy': 'privacy/index.html',
    'terms': 'terms/index.html',
    'impressum': 'impressum/index.html',
    'delete-account': 'delete-account/index.html',
}
LINKS = {'/privacy': '/v2-privacy', '/terms': '/v2-terms', '/impressum': '/v2-impressum',
         '/delete-account': '/v2-delete-account', '/': '/v2'}
BASE_DETECT = ("(window.CTD_BASE || (function () { var s = document.querySelector('script[src*=\"/crew-to-do/site.js\"]');"
               " return s ? s.src.replace(/site\\.js.*$/, '') : '/'; })())")


def assets(src):
    for f in ['style.css', 'i18n.js', 'prices.js', 'site.js', 'screens.js', 'crew.js']:
        shutil.copy2(os.path.join(src, f), os.path.join(DST, f))
    for d in ['img', 'clips', 'fonts']:
        if os.path.isdir(os.path.join(DST, d)):
            shutil.rmtree(os.path.join(DST, d))
        shutil.copytree(os.path.join(src, d), os.path.join(DST, d))
    for d in ['privacy', 'terms', 'impressum', 'delete-account']:
        os.makedirs(os.path.join(DST, d), exist_ok=True)
        shutil.copy2(os.path.join(src, d, 'text.js'), os.path.join(DST, d, 'text.js'))
    # CDN base for images / clips / flags (the page lives on crew-to-do.com, files on jsDelivr)
    p = os.path.join(DST, 'site.js'); s = open(p, encoding='utf-8').read()
    s, n = re.subn(r'var BASE = "[^"]*";', 'var BASE = ' + BASE_DETECT + ';', s); assert n == 1, 'site.js BASE'
    open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(DST, 'screens.js'); s = open(p, encoding='utf-8').read()
    a = "return typeof assets==='undefined'?path:assets[path]"
    assert a in s, 'screens.js urlOf'
    s = s.replace(a, "return typeof assets==='undefined'?(window.CTD_BASE||'')+path:assets[path]")
    open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(DST, 'crew.js'); s = open(p, encoding='utf-8').read()
    a = "sheet.src='clips/'+names[i]+'.webp'"
    assert a in s, 'crew.js clips'
    s = s.replace(a, "sheet.src=(window.CTD_BASE||'')+'clips/'+names[i]+'.webp'")
    open(p, 'w', encoding='utf-8').write(s)
    print('assets copied')


def snippets(src, h):
    cdn = 'https://cdn.jsdelivr.net/gh/CrewTo-Do/website-assets@%s/crew-to-do/' % h
    out = os.path.join(DST, 'tilda'); os.makedirs(out, exist_ok=True)
    for name, rel in PAGES.items():
        html = open(os.path.join(src, rel), encoding='utf-8').read()
        head = re.search(r'<head>(.*?)</head>', html, re.S).group(1)
        m = re.search(r'<body([^>]*)>(.*)</body>', html, re.S)
        body_attrs, body = m.group(1), m.group(2)

        def asset(u):
            u = u.lstrip('/')
            return cdn + u

        def fix(t):
            # assets (relative or absolute) -> CDN
            t = re.sub(r'(src|href)="(/?(?:img|clips|fonts|privacy|terms|impressum|delete-account|reset-password)/[^"]+\.(?:webp|svg|png|js|woff2))"',
                       lambda mm: '%s="%s"' % (mm.group(1), asset(mm.group(2))), t)
            t = re.sub(r'src="/?((?:i18n|prices|site|screens|crew)\.js)"', lambda mm: 'src="%s"' % asset(mm.group(1)), t)
            # internal pages -> /v2...
            t = re.sub(r'href="(/[a-z-]*)"', lambda mm: 'href="%s"' % LINKS.get(mm.group(1), mm.group(1)), t)
            return t

        top = ['<link rel="stylesheet" href="%sstyle.css">' % cdn,
               '<style>.t-body,body{margin:0}#allrecords{font-family:inherit}</style>',
               '<script>window.CTD_BASE=%r;</script>' % cdn]
        for sm in re.finditer(r'<script src="([^"]+)"></script>', head):
            top.append(fix('<script src="%s"></script>' % sm.group(1)))
        cls = re.search(r'class="([^"]+)"', body_attrs)
        if cls:
            top.append("<script>document.body.classList.add(%s);</script>" % ', '.join(repr(c) for c in cls.group(1).split()))
        snippet = '\n'.join(top) + '\n' + fix(body).strip() + '\n'
        snippet = snippet.replace('href="#home" class="brand"', 'href="#" class="brand"')
        left = re.findall(r'(?:src|href)="(?!https?:|#|mailto:|/v2)[^"]+"', snippet)
        assert not left, (name, left)
        size = len(snippet.encode('utf-8'))
        assert size < 78000, (name, size)
        open(os.path.join(out, name + '.html'), 'w', encoding='utf-8').write(snippet)
        print(name, size, 'bytes')


if __name__ == '__main__':
    if sys.argv[1] == 'assets':
        assets(sys.argv[2])
    else:
        snippets(sys.argv[2], sys.argv[3])

"""Assemble the deployed entry point. The individual scripts still work in a local checkout."""
import hashlib
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

site = Path(__file__).resolve().parent / 'site'
out = Path(sys.argv[1]) if len(sys.argv) > 1 else site
html = (site / 'index.html').read_text(encoding='utf-8')
head, body = html.split('</head>', 1)


def local_asset(url):
    path = (site / urlsplit(url).path).resolve()
    if site not in path.parents:
        raise ValueError(url)
    return path.read_text(encoding='utf-8')


def inline_css(match):
    css = local_asset(match[1])
    # Stylesheets with relative image or font references must retain their base URL.
    if re.search(r'url\s*\(|@import|</style', css, re.I):
        return match[0]
    return '<style>\n' + css + '\n</style>'


head = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, head)
scripts = re.compile(r'<script defer src="([^"]+)"></script>')
sources = scripts.findall(head)
if not sources or sources[0] != 'vendor/three.min.js':
    raise SystemExit('Review the room dependency order before deploying.')
# Separate files explicitly so a leading IIFE cannot continue the previous expression.
bundle = '\n;\n'.join(map(local_asset, sources)) + '\n'
version = hashlib.sha256(bundle.encode()).hexdigest()[:16]
head = scripts.sub('', head)
head += f'<script defer id="room-core" src="room-core.js?v={version}"></script>\n'
out.mkdir(exist_ok=True)
(out / 'room-core.js').write_text(bundle, encoding='utf-8')
(out / 'index.html').write_text(head + '</head>' + body, encoding='utf-8')

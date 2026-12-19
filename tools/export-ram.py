"""Bundle the single-ram study for local, offline review."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]

def read(name):
    return (root / name).read_text(encoding="utf-8-sig")

def inline(match):
    source = read(match[1])
    if match[1] == 'three.min.js':
        source = '/*\n' + read('THREE-LICENSE.txt') + '\n*/\n' + source
    assert '</script' not in source.lower()
    return '<script>\n' + source + '\n</script>'

html = re.sub(r'<nav>.*?</nav>', '<small style="color:#ace0d7">Single ram study</small>', read('ram.html'))
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
out = root / 'exports' / 'BOP_U_Type.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf-8')

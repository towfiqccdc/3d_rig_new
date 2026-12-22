"""Refresh the offline viewer from the 30 HSE inspection workbooks."""
from pathlib import Path
import base64
import json
import re
from io import BytesIO
from openpyxl import load_workbook
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'data' / 'hse-checklists'


def read_group(path, number, images):
    expected = f'HSE-{number:03}'
    book = load_workbook(path)
    sheet = book['Checklist']
    title = sheet['B1'].value
    if sheet['A1'].value != expected or not title or not path.name.startswith(expected + '-'):
        raise ValueError(f'{path.name} must have {expected} in A1 and a group title in B1')
    photos = {}
    for photo in sheet._images:
        anchor = photo.anchor._from
        if anchor.col != 2 or anchor.row < 2:
            raise ValueError(f'{path.name} place floating photos inside column C from row 3')
        raw = photo._data()
        with Image.open(BytesIO(raw)) as pic:
            mime = Image.MIME[pic.format]
        if mime not in ('image/png', 'image/jpeg', 'image/gif'):
            raise ValueError(f'{path.name} use JPEG, PNG or GIF images')
        url = 'data:' + mime + ';base64,' + base64.b64encode(raw).decode()
        key = images.setdefault(url, len(images))
        photos.setdefault(anchor.row + 1, []).append(key)
    rows = []
    seen = set()
    for n, values in enumerate(sheet.iter_rows(min_row=3, max_col=5, values_only=True), 3):
        if not any(values):
            continue
        item, part, _, content, hazard = [str(v or '').strip() for v in values]
        if not re.fullmatch(f'{number:03}-[0-9]+', item) or item in seen or not hazard:
            raise ValueError(f'{path.name} row {n} requires a unique item ID and classification')
        seen.add(item)
        rows.append(dict(id=item, part=part, text=content, hazard=hazard, photos=photos.pop(n, [])))
    if photos or not rows:
        raise ValueError(f'{path.name} contains an unassigned photo or no checklist rows')
    return dict(id=expected, title=title, rows=rows)


def main():
    files = sorted(SOURCE.glob('HSE-*.xlsx'))
    if len(files) != 30:
        raise ValueError('Expected one HSE workbook per group, 001 through 030')
    images = {}
    groups = [read_group(path, n, images) for n, path in enumerate(files, 1)]
    payload = json.dumps(dict(groups=groups, images=list(images)), separators=(',', ':'))
    # A script wrapper lets the same JSON load when index.html opens from disk.
    out = ROOT / 'data' / 'hse-checklists.js'
    tmp = out.with_suffix('.js.tmp')
    tmp.write_text('window.rigChecklists=' + payload + ';\n', encoding='utf8')
    tmp.replace(out)
    print(len(groups), 'groups,', sum(len(g['rows']) for g in groups), 'rows,', len(images), 'unique photos')


if __name__ == '__main__':
    main()

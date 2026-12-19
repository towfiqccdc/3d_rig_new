"""Check application data, geometry and runtime files without rebuilding the project."""
import base64
import json
from pathlib import Path
import re
import subprocess
import zipfile

root = Path(__file__).resolve().parents[1]
read = lambda name: (root / name).read_text(encoding="utf-8")
for script in re.findall(r'<script src="([^"]+)"', read("index.html")) + ["packed.js"]:
    subprocess.run(["node", "--check", script], cwd=root, check=True)

def assignments(name):
    return {k: json.loads(v) for k,v in re.findall(
        r'^const (\w+) = (.+);$', read(name), re.MULTILINE
    )}

data = assignments("checks.js")
for key,source in [("DATA","equipment"), ("checks","checks"), ("views","views"),
                   ("siteLayout","site-layout"), ("meshSpecs","meshes")]:
    assert data[key] == json.loads(read(f"data/{source}.json")), source
cards = data["inspectionViews"]
assert set(cards) == set(data["checks"])
assert {c["path"] for c in cards.values()} == {
    p.relative_to(root).as_posix() for p in (root/"data/inspections").rglob("*.json")}
assert len({c["viewId"] for c in cards.values()}) == len(cards)
for key, card in cards.items():
    path = Path(card["path"])
    assert path.name == f'{card["viewId"]}-{key}.json'
    assert json.loads(read(path)) == {k:v for k,v in card.items() if k not in ("category","path")}
meshes = assignments("geometry.js")["rigGeometry"]
for name,encoded in meshes.items():
    assert base64.b64decode(encoded, validate=True) == (root / "geometry" / (name+".bin")).read_bytes(), name
boards,models = read("packed.js").split("window.localBoards=")[1].split(";window.packedModels=")
assert json.loads(boards) == json.loads(read("boards.json"))
for path in re.findall(r'"(img/[^"]+)"', boards):
    assert (root / path).is_file(), path
for n in range(1,22):
    assert (root / f"img/induction/s{n:02}.jpg").is_file()
models = json.loads(models.strip().rstrip(";"))
assert set(models) == {p.relative_to(root).as_posix() for p in (root/"asset").glob("*.glb")}
for path,encoded in models.items():
    assert base64.b64decode(encoded, validate=True) == (root/path).read_bytes(), path
order = read("src/order.txt").splitlines()
body = "\n".join(f"// src/{name}\n" + read("src/"+name) for name in order)
assert read("app.js").split("\n",1)[1]==body+"\n", "Rebuild with python repack.py"
print(f"Verified {len(order)} sections, {len(meshes)} binary assets, {len(models)} GLBs, board paths and induction slides.")

archive = root/"backups/rig-before-modules.zip"
if archive.exists():
    with zipfile.ZipFile(archive) as original:
        source = original.read("app.js").decode("utf8")
        payloads = re.findall(r'[A-Za-z0-9+/]{5000,}={0,2}', source)
        assert sorted(payloads)==sorted(meshes.values()), "Embedded geometry changed"
        print("All embedded meshes match the original backup.")

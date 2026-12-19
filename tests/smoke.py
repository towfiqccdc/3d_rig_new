"""Browser smoke test. Requires Python websocket-client and Microsoft Edge."""
import argparse
import base64
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import subprocess
import tempfile
import threading
import time
from urllib.request import urlopen

import websocket

parser = argparse.ArgumentParser()
parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
parser.add_argument('--browser', default=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
parser.add_argument('--http', action='store_true')
parser.add_argument('--full', action='store_true')
parser.add_argument('--shot', type=Path)
parser.add_argument('--scratch', type=Path)
args = parser.parse_args()
url = (args.root / 'index.html').resolve().as_uri()
if args.http:
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(args.root)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/index.html'
if not args.full:
    url += '?lite=1'

profile = Path(tempfile.mkdtemp(prefix='RigSmoke-', dir=args.scratch))
process = subprocess.Popen([args.browser, '--headless=new', '--user-data-dir='+str(profile),
    '--remote-debugging-port=0', '--no-first-run', '--disable-background-networking',
    '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=840,600',
    'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
errors = []
ws = None
try:
    port_file = profile / 'DevToolsActivePort'
    for _ in range(150):
        if port_file.exists() and port_file.stat().st_size:
            break
        time.sleep(.1)
    port = port_file.read_text().splitlines()[0]
    print('Edge',port,flush=True)
    with urlopen(f'http://127.0.0.1:{port}/json',timeout=10) as response:
        target = next(t for t in json.load(response) if t['type']=='page')
    ws = websocket.create_connection(target['webSocketDebuggerUrl'], timeout=120, suppress_origin=True)
    def call(method, **params):
        ws.send(json.dumps(dict(id=1, method=method, params=params)))
        while True:
            message = json.loads(ws.recv())
            if message.get('id') == 1:
                return message['result']
            if message.get('method') == 'Runtime.exceptionThrown':
                errors.append(str(message['params'])[:550])
                print(errors[-1], flush=True)
    def js(code):
        result = call('Runtime.evaluate', expression=code, returnByValue=True, userGesture=True)
        if 'exceptionDetails' in result:
            raise RuntimeError(result['result'].get('description'))
        return result['result'].get('value')
    print('Attached',flush=True)
    call('Runtime.enable')
    call('Page.enable')
    # Fixed test seed and clock make two captures of the same view comparable.
    call('Page.addScriptToEvaluateOnNewDocument', source="""
        let rigSeed=25;
        Math.random=()=>((rigSeed=Math.imul(1664525,rigSeed)+1013904223>>>0)/4294967296);
        performance.now=()=>1000;
    """)
    start = time.monotonic()
    call('Page.navigate', url=url)
    print('Navigated',flush=True)
    for _ in range(80):
        time.sleep(.25)
        if _%10==0: print(js("[document.readyState,document.title,document.getElementById('status')?.textContent,typeof PF==='undefined'?0:PF.n]"),flush=True)
        if errors:
            raise RuntimeError(errors)
        if js("document.readyState==='complete' && typeof PF!=='undefined' && PF.n>=4 && !document.getElementById('boot')"):
            break
    else:
        raise RuntimeError(js("document.body.innerText.slice(-450)"))
    print('Ready in', round(time.monotonic()-start,2), 's', url, flush=True)
    stats = js("""({items:DATA.length,missing:DATA.filter(d=>!reg[d[0]]?.length||!checks[d[0]]),
        views:Object.keys(views).length,frame:PF.n,render:renderer.info.render,memory:renderer.info.memory,
        images:sitePhotos,models:window.crewModels.length})""")
    print(stats, flush=True)
    assert stats['items']==82 and not stats['missing'] and stats['views']==15
    assert stats['images']==args.http and stats['render']['triangles']>0
    if args.shot:
        args.shot.write_bytes(base64.b64decode(call('Page.captureScreenshot',format='png')['data']))
    checks = js("""(()=>{
        const ok={};
        for(const id of ['bZ','bM','bC','bOp']){
            let b=$(id),s=b.getAttribute('aria-pressed');
            b.click(); ok[id]=s!==b.getAttribute('aria-pressed'); b.click();
        }
        $('filter').value='bop'; $('filter').dispatchEvent(new Event('input'));
        ok.search=Array.from(list.children).some(b=>!b.hidden && b.dataset.id==='bop');
        sel('bop',true); $('isolate').click(); ok.isolate=study?.mode==='isolate';
        $('returnSite').click(); $('hidePart').click(); ok.hide=removedParts.length===1;
        $('undoPart').click(); $('bR').click(); ok.reset=!study&&!sid&&!removedParts.length;
        WK.enter(); ok.walk=WK.on; WK.leave(); ok.exit=!WK.on;
        H2S.start({from:90,speed:4,src:'floor',spawn:[10,.2,31]});
        H2S.step(.025); ok.drill=H2S.on && H2S.state.T>0;
        H2S.stop(); WK.leave(); ok.stop=!H2S.on;
        return ok;
    })()""")
    print(checks, flush=True)
    assert all(checks.values()) and not errors
finally:
    if ws:
        ws.send(json.dumps(dict(id=2,method='Browser.close')))
        ws.close(timeout=1)
    try:
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.terminate()
    if args.http:
        server.shutdown()

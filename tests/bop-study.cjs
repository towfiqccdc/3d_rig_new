// Exercise the unified viewer with the project's real Three.js geometry.
const assert=require('node:assert/strict');
const {env}=require('../tools/headless.cjs')(undefined,'','bop.html');
const get=id=>env.document.getElementById(id);
const buttons=get('levels').children;
for(const id of ['options','views','parts']){
  const el=get(id);
  el.replaceChildren=()=>{el.children.length=0};
}
const slide=n=>{get('travel').value=n;get('travel').oninput()};
assert.equal(buttons.length,4);
get('inside').onclick();
for(const [i,title] of ['Annular','Blind shear ram','Pipe ram','Drilling spool'].entries()){
  buttons[i].onclick();
  assert.equal(get('heading').textContent,title);
  assert.equal(get('actuation').hidden,false);
  slide(55);assert.equal(get('percent').textContent,'55%');
  slide(100);
  if(i===1){
    assert.equal(get('state').textContent,'Bore sealed');
    slide(0);assert.equal(get('state').textContent,'Pipe severed');
    get('reset').onclick();assert.equal(get('state').textContent,'Pipe intact');
  }
  if(i===2){
    get('options').children[1].onclick();assert.equal(get('percent').textContent,'0%');
    slide(25);assert.match(get('detail').textContent,/Upper 100% .*Lower 25%/);
    const view=key=>get('views').children.find(b=>b.dataset.view===key).onclick();
    const lug=()=>get('parts').children.find(b=>b.textContent==='Lifting lug').onclick();
    view('inspect');lug();assert.match(get('detail').textContent,/lifting capacity/);
    view('section');view('inspect');
    assert.match(get('detail').textContent,/Select an inspection point/);
    lug();
    const corner={pointerId:1,x:1,y:1};
    get('model').onpointerdown(corner);get('model').onpointerup(corner);
    assert.equal(get('pick').textContent,'');
    assert.match(get('detail').textContent,/Select an inspection point/);
  }
  for(const b of get('options').children)b.onclick();
  for(const b of get('views').children){
    b.onclick();slide(50);slide(100);
  }
  for(const b of get('parts').children)b.onclick();
  get('outside').onclick();get('inside').onclick();get('back').onclick();
  assert.equal(get('heading').textContent,'Surface stack');
  assert.equal(get('actuation').hidden,true);
}
get('gap').value='100';get('gap').oninput();
get('reset').onclick();
assert.equal(get('outside').getAttribute('aria-pressed'),'true');
console.log('Unified inspection controls passed.');

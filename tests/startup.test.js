import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const bundle=readFileSync(new URL('../app.bundle.js',import.meta.url),'utf8');
function launch(fetchImpl,stored=null){
  const nodes=new Map();
  function element(id){if(!nodes.has(id))nodes.set(id,{value:id==='tour'?'atp':'',textContent:'',innerHTML:'',hidden:false,classList:{toggle(){}},setAttribute(){},scrollBy(){}});return nodes.get(id)}
  const context={document:{getElementById:element,addEventListener(){}},window:{addEventListener(){}},navigator:{onLine:true},localStorage:{getItem(k){if(stored==='blocked')throw Error('Storage blocked');return k==='courtday-follows-v1'?stored:null},setItem(){if(stored==='blocked')throw Error('Storage blocked')}},fetch:fetchImpl,AbortController,URL,console,setTimeout(){return 1},clearTimeout(){},setInterval(){return 2}};
  // Deliberately omit AbortSignal.timeout: browsers must not need that newer API.
  vm.runInNewContext(bundle,context);return {nodes,element};
}
test('player picker and Slams work immediately even if every network request hangs',()=>{
  const {element}=launch(()=>new Promise(()=>{}));
  assert.equal((element('players').innerHTML.match(/data-player=/g)||[]).length,50);
  assert.equal((element('slams').innerHTML.match(/data-slam=/g)||[]).length,4);
  assert.match(element('rankStatus').textContent,/Saved snapshot/);
  assert.doesNotMatch(element('rankStatus').textContent,/loading/i);
  element('tour').value='wta';element('tour').onchange();
  assert.equal((element('players').innerHTML.match(/data-player=/g)||[]).length,50);
  assert.match(element('players').innerHTML,/data-player="wta:/);
  element('search').value='Sabalenka';element('search').oninput();
  assert.equal((element('players').innerHTML.match(/data-player=/g)||[]).length,1);
});
test('offline startup retains follows and a usable list when storage is unavailable',async()=>{
  const {element}=launch(()=>Promise.reject(Error('Offline')),'blocked');
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(element('rankStatus').textContent,/Saved snapshot/);
  assert.equal((element('players').innerHTML.match(/data-player=/g)||[]).length,50);
  assert.match(element('version').textContent,/1\.0\.3/);
});
test('saved player pins survive initial offline rendering',()=>{
  const saved=JSON.stringify({players:[{id:'3623',tour:'atp',name:'Jannik Sinner',rank:2}],slams:['wim']});
  const {element}=launch(()=>new Promise(()=>{}),saved);
  assert.match(element('pinCount').textContent,/1 players · 1 Grand Slams/);
  assert.match(element('pins').innerHTML,/Jannik Sinner/);
});

import {readFileSync as read} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const {units,papers,distinctions}=vm.runInNewContext(['curriculum.js','papers.js','distinctions.js'].map(x=>read(new URL(x,import.meta.url),'utf8')).join('\n')+';({units,papers,distinctions})');
assert.equal(units.length,11);assert.equal(papers.length,4);const seen=new Set();
for (const u of units){assert.ok(u.source&&u.example&&u.cards.length>=4);for(const c of u.cards)assert.ok(c.length===3&&c.every(Boolean))}
for(const p of papers){assert.equal(p.mc.length,6);assert.equal(p.writing.length,2);for(const q of p.mc){assert.equal(q.length,6);assert.ok(units[q[0]]);assert.equal(new Set(q.slice(2,5)).size,3);assert.ok(!seen.has(q[1]));seen.add(q[1])}for(const q of p.writing){assert.equal(q[2].length,3);assert.ok(q[3]&&units[q[0]]);assert.ok(!seen.has(q[1]));seen.add(q[1])}}
console.log(units.length+' units, '+units.reduce((s,u)=>s+u.cards.length,0)+' flashcards, '+seen.size+' distinct paper tasks verified.');

assert.equal(distinctions.length,18);for(const q of distinctions){assert.equal(q.length,5);assert.ok(units[q[0]]);assert.ok(q.slice(1).every(Boolean));assert.notEqual(q[2],q[3])}

const briefs=vm.runInNewContext(read(new URL('readings.js',import.meta.url),'utf8')+';readingBriefs');
assert.deepEqual(Array.from(briefs,r=>r.id),['saussure','hall','barthes','anderson']);
for(const r of briefs)for(const k of ['name','title','claim','argument','case','ask','answer','source','de'])assert.ok(r[k]);

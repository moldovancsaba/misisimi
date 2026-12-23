import assert from 'node:assert/strict';
import {sections,start,initial,scoresFor,validHistory,transition} from '../public/comic/issue-3/game.mjs';
assert.equal(Object.keys(sections).length,28);
const visited=new Set(),ends=new Set(),lengths=[],paths=[];
function visit(id,h){visited.add(id);const node=sections[id];assert(node);assert(validHistory(h));assert(scoresFor(h).every(v=>v>=0&&v<=100));if(!node.choices.length){assert(node.recommendation);ends.add(id);lengths.push(h.length+1);paths.push(h);return}assert(node.choices.length>=2);assert.equal(new Set(node.choices.map(c=>c.to)).size,node.choices.length);for(const c of node.choices){assert(sections[c.to]);assert(sections[c.to].day>node.day);assert(c.delta.length===3);visit(c.to,transition(h,c.to))}}
visit(start,[]);
assert.equal(visited.size,28);assert.equal(ends.size,4);assert.deepEqual(scoresFor([]),initial);assert(!validHistory([{from:start,to:'999'}]));assert.throws(()=>transition([],'399'));assert(paths.length>20);
console.log('PASS:',visited.size,'reachable sections,',paths.length,'complete journeys,',ends.size,'endings,',Math.min(...lengths)+'–'+Math.max(...lengths),'sections per journey');

const {sections: hungarian}=await import('../public/comic/issue-3/hu.mjs');
for(const [id,section] of Object.entries(sections)){
 if(hungarian[id].title===section.title || hungarian[id].day!==section.day || JSON.stringify(hungarian[id].choices.map(c=>c.to))!==JSON.stringify(section.choices.map(c=>c.to)))throw Error('Incorrect Hungarian branch '+id);
}
console.log('PASS: all Hungarian sections preserve the English decision graph');

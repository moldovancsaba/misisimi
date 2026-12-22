import assert from 'node:assert/strict';
import {scenes,initial,scoresFor,ending,validHistory} from '../public/comic/issue-3/game.mjs';
assert.equal(scenes.length,8);assert.equal(new Set(scenes.map(s=>s[0])).size,8);assert.deepEqual(scoresFor([]),initial);
const outcomes=new Set();
let count=0;
function visit(history){assert(validHistory(history));const scores=scoresFor(history);assert(scores.every(v=>Number.isInteger(v)&&v>=0&&v<=100));if(history.length===8){outcomes.add(ending(scores)[0]);count++;return;}assert.equal(scenes[history.length][6].length,3);for(let i=0;i<3;i++)visit([...history,i]);}
visit([]);assert.equal(count,6561);assert.equal(outcomes.size,5);assert(!validHistory([4]));assert(!validHistory(Array(9).fill(0)));assert.deepEqual(scoresFor([0,1,2,2,0,1,1,1]),[47,100,81]);console.log('PASS:',count,'complete journeys,',outcomes.size,'endings');

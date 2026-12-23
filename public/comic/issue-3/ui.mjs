import {sections as enSections,start,initial,resources as enResources,transition,validHistory,scoresFor} from './game.mjs';
import {sections as huSections} from './hu.mjs';
const hu=document.documentElement.lang==='hu';
const t=(en,magyar)=>hu?magyar:en;
const sections=hu?huSections:enSections;
const resources=hu?['Pénz','Idő','Bizalom']:enResources;
const $=id=>document.getElementById(id);
const key='misisimi-issue-3-branch-v2';
let trail=[],started=false;
try{const saved=JSON.parse(localStorage.getItem(key));if(validHistory(saved))trail=saved}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(key,JSON.stringify(trail))}catch{}}
const current=()=>trail.at(-1)?.to||start;
function meters(){const scores=scoresFor(trail);return '<div class="resource-bar" aria-label="'+t('Illustrative resources','Szemléltető erőforrások')+'">'+resources.map((r,i)=>`<div class="resource">${r} · ${scores[i]}/100<div class="meter" role="meter" aria-label="${r}" aria-valuenow="${scores[i]}" aria-valuemin="0" aria-valuemax="100"><span style="width:${scores[i]}%"></span></div></div>`).join('')+'</div>'}
function render(scroll=true){
 const node=sections[current()];
 $('play').hidden=!started;
 $('position').textContent=started?'§ '+node.id:t('COVER','BORÍTÓ');
 $('prev').disabled=!started;
 $('next').disabled=started;
 $('back').disabled=!started;
 if(!started){if(scroll)window.scrollTo({top:0,behavior:'instant'});return}
 const last=trail.at(-1);const prior=last?sections[last.from].choices.find(c=>c.to===last.to):null;
 $('chapter').innerHTML=`<header class="chapter-heading"><span class="page-number">§ ${node.id}</span><span class="place">2027 · ${hu?node.day+ ". NAP":"DAY "+node.day}</span><h2 tabindex="-1">${esc(node.title)}</h2></header><div class="story-panel"><div class="story-art"><img class="scene-art" src="/comic/issue-3/panel-${node.art}.webp" alt=""></div><p class="story-text">${esc(node.story)}</p><div class="advisers">${['Misi','Csaba'].map((name,i)=>`<div class="adviser"><img src="/comic/issue-3/${name.toLowerCase()}.webp" alt="${name}"><div class="speech"><b>${name}</b><p>${esc(i?node.csaba:node.misi)}</p></div></div>`).join('')}</div></div><div class="choices">${prior?`<p class="decision-receipt">${t("YOUR DECISION:","DÖNTÉSED:")} ${esc(prior.label)}</p>`:''}${node.choices.length?`<h3>${t("WHAT DO YOU DO?","MIT TESZEL?")}</h3>${node.choices.map((choice,i)=>`<button class="choice" data-to="${choice.to}"><span class="letter">${'ABC'[i]}</span><span>${esc(choice.label)}<small class="turn-to">${t("TURN TO","LAPOZZ IDE")} § ${choice.to}</small></span></button>`).join('')}`:`<h3>${t("THE END · YOUR NEXT MOVE","VÉGE · A KÖVETKEZŐ LÉPÉSED")}</h3><p class="recommendation">${esc(node.recommendation)}</p><a class="cta" href="#booking">${t("BOOK 48H DIAGNOSTIC","48 ÓRÁS DIAGNOSZTIKA")}</a><p class="note">${t("This fictional scenario is illustrative, not a financial forecast.","A kitalált történet szemléltető jellegű, nem pénzügyi előrejelzés.")}</p>`}</div>${meters()}`;
 document.querySelectorAll('[data-to]').forEach(button=>button.onclick=()=>{trail=transition(trail,button.dataset.to);save();render()});
 if(scroll){$('play').scrollIntoView({block:'start',behavior:'instant'});$('chapter').querySelector('h2').focus({preventScroll:true})}
}
function startStory(fresh=false){if(fresh)trail=[];started=true;save();render()}
function previous(){if(!started)return;if(trail.length){trail.pop();save();render()}else{started=false;render()}}
$('begin').onclick=()=>startStory(true);$('next').onclick=()=>startStory(true);$('prev').onclick=$('back').onclick=previous;
$('restart').onclick=()=>{trail=[];save();started=false;render()};
if(trail.length){const resume=document.createElement('button');resume.className='turn';resume.textContent=t('RESUME YOUR STORY','FOLYTASD A TÖRTÉNETET');resume.onclick=()=>startStory();$('begin').after(resume)}
render(false);

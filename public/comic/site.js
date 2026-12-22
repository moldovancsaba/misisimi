const hu=document.documentElement.lang==='hu'
const t=(en,magyar)=>hu?magyar:en
const cases=[
[t('Private coding','Privát fejlesztés'),t('How can developers use AI on confidential code? We built a Mac app that runs private tasks on a local model. Developers can delegate larger jobs to remote computing services separately.','Hogyan használhatunk AI-t bizalmas kódhoz? A Macre készült alkalmazásunk helyben futtatja a privát feladatokat. A fejlesztő külön dönthet arról, mely nagyobb munkákat bízza távoli gépekre.'),t('Time to complete a reviewed change','Ellenőrzött módosítás átfutási ideje')],
[t('Chat to tasks','Chatből feladat'),t('Decisions disappeared in chat. We put an AI assistant, projects and tasks in one private workspace. Teammates can ask the assistant a question, then record the decision with an owner and due date.','A döntések elvesztek az üzenetek között. Egy privát munkafelületre hoztuk az AI-asszisztenst, a projekteket és a feladatokat. A csapat a beszélgetés mellett rögzítheti a döntést, a felelőst és a határidőt.'),t('Decisions still missing an owner after a day','Egy nap után is felelős nélkül maradt döntések száma')],
[t('Event reports','Eseményriportok'),t('A corrected event photo could leave a sponsor report out of date. Our system links AI findings to each photo and recalculates the report when a photo changes or is removed.','Egy javított fotó miatt a szponzori riport elavulhatott. Rendszerünk képenként tárolja az AI elemzését, majd módosítás vagy törlés után újraszámolja a riport adatait.'),t('Staff time per corrected report','Egy riport javítására fordított munkaidő')],
[t('Catalog control','Katalóguskezelés'),t('Running several catalogs meant repeating setup work while keeping records separate. We built a shared admin console with reusable industry settings. Each catalog has its own database and accepts research from an external service.','Több katalógusnál ismétlődtek a beállítások, az adatokat viszont külön kellett tartani. Közös kezelőfelületet építettünk újrahasználható iparági beállításokkal. Minden katalógus saját adatbázisba fogadja a külső kutatási eredményeket.'),t('Hours to launch a new catalog','Új katalógus indításához szükséges munkaórák')],
[t('Flag review','Jelzések vizsgálata'),t('Investigators needed a second opinion on posts flagged for antisemitism. A local model assesses each post without seeing the original flag. The system compares the results and returns a report with supporting quotes for human investigation.','A vizsgálóknak független vélemény kellett az antiszemitizmus miatt megjelölt bejegyzésekről. A helyi modell az eredeti jelzés ismerete nélkül értékel. A rendszer összeveti az eredményeket, és idézetekkel segíti az emberi vizsgálatot.'),t('Disagreements confirmed by investigators','A vizsgálók által megerősített eltérések száma')]
]
const work=t('Case studies','Esettanulmányok'), services=t('How it works','Hogyan dolgozunk'), value=t('Value calculator','Kalkulátor'), talk=t('Let’s talk','Beszéljünk')
const steps=hu?[
['01. Felmérés','Fix díjért feltérképezünk egy folyamatot, felmérjük a ráfordítást, és kiszámoljuk a várható megtérülést. Ha egy egyszerűbb digitális megoldás elég, azt javasoljuk.'],
['02. Megvalósítás','Előre rögzítjük az árat és az elfogadási feltételeket. Összekötjük a meglévő rendszereket, valós példákon tesztelünk, és betanítjuk a csapatot.'],
['03. Támogatás','Átadjuk a dokumentációt. Opcionális havidíjért figyeljük a működést, javítjuk a hibákat és összevetjük az eredményt a kiinduló adatokkal.']]:[
['01. Map the work','For a fixed fee, we trace one workflow, measure its cost and give you a business case. If a simpler digital process will do the job, we’ll recommend it.'],
['02. Build & launch','We agree on a project price and what success looks like. We connect your tools, test real examples with your team and train the people who will use the system.'],
['03. Keep it running','You get the operating guide at handover. Optional monthly support covers monitoring, fixes and a review of actual results against your starting numbers.']]
const live=location.pathname.startsWith('/preview')
document.body.innerHTML=`
<header><a class="logo" href="#"><img src="/comic/misisimi.svg" alt="MisiSimi"></a>
<nav><a href="#work">${work}</a><a href="#services">${services}</a><a href="#value">${value}</a></nav>
<div class="row"><a href="${live?t('/preview/hu','/preview'):t('hu.html','index.html')}">${t('HU','EN')}</a><a class="btn" href="#contact">${talk} <em>↗</em></a></div></header>
<main><div class="hero"><small>${t('AI consulting & automation','AI-tanácsadás és automatizálás')}</small>
<h1>${t('Less busywork.','Kevesebb admin.')}<span>${t('More business.','Több üzlet.')}</span></h1>
<p>${t('We find the repetitive work slowing your team down, calculate what it costs, then build AI systems to take it off their hands.','Felmérjük, mely ismétlődő feladatok lassítják a csapatot, kiszámoljuk a költségüket, majd AI-rendszert építünk az automatizálásukra.')}</p>
<div class="actions"><a class="btn" href="#contact">${t('Talk to us','Beszéljünk')} <em>→</em></a><a class="link" href="#work">${t('See our work','Munkáink')} ↓</a></div><div class="art"><small>Misi · ${t('The Hero','A hős')}</small><small>Simi · ${t('The Villain','A főgonosz')}</small></div></div>
<section id="work"><h2>${t('AI in action','AI a gyakorlatban')}</h2><div class="grid">${cases.map(([name],i)=>`<button class="case"><i></i><b>#0${i+1}</b><span>${name}</span></button>`).join('')}</div></section>
<section id="services"><h2>${services}</h2><div class="steps">${steps.map(([name,body])=>`<article><h3>${name}</h3>${body}</article>`).join('')}</div></section>
<section id="value"><h2>${t('What’s your time worth?','Mennyit ér az időtök?')}</h2>
<p>${t('Try one weekly task, like compiling sales reports. Change the example figures to match your team.','Válasszatok egy heti feladatot, például az értékesítési riport összeállítását. Írjátok át a példa számait a saját adataitokra.')}</p>
<div class="steps">${t(['Team hours per week','Cost per hour (HUF)','Time you expect to save (%)'],['Heti munkaórák összesen','Óránkénti költség (Ft)','Várt időmegtakarítás (%)']).map((s,i)=>`<label>${s}<strong aria-hidden="true"></strong><input type=range min=0 step=${[1,100,1][i]} max=${[400,50000,100][i]} value=${[20,6000,40][i]}></label>`).join('')}</div>
<output></output><p>${t('This estimates the value of time freed over 52 weeks. Cash savings depend on how you use that time and what the system costs to build and run.','A becslés 52 hét felszabaduló munkaidejének értékét mutatja. A tényleges pénzügyi eredmény az idő felhasználásától, a fejlesztés és az üzemeltetés költségétől függ.')}</p></section></main>
<footer id="contact"><h2>${t('Bring us one bottleneck','Mi lassítja a csapatot?')}</h2>
<p>${t('Our approach is designed for companies of more than 10 people and over HUF 500 million in annual revenue. Smaller teams with high-volume work are welcome too.','Elsősorban 10 főnél nagyobb, évi 500 millió Ft feletti árbevételű cégeknek ajánljuk a szolgáltatást. Sok ismétlődő feladattal kisebb csapatok is kereshetnek.')}</p>
<p>${t('Tell us what repeats, how often and which tools you use. We’ll suggest what to measure first.','Írjátok meg, mi ismétlődik, milyen gyakran és milyen eszközökkel dolgoztok. Javaslunk egy első mérési pontot.')}</p>
<a href="mailto:hello@misisimi.com">hello@misisimi.com <em>↗</em></a><p>Gohér Mihály & Moldován Csaba · MisiSimi</p></footer>
<dialog aria-labelledby="title"><button aria-label="${t('Close','Bezárás')}">×</button><h3 id="title"></h3><p></p><strong></strong></dialog>`
const modal=document.querySelector('dialog')
document.querySelectorAll('.case').forEach((el,i)=>el.onclick=()=>{
 const [title,body,metric]=cases[i]
 modal.querySelector('h3').textContent=title
 modal.querySelector('p').textContent=body
 modal.querySelector('strong').textContent=t('What to measure — ','Javasolt mérőszám — ')+metric
 modal.showModal()
})
modal.querySelector('button').onclick=()=>modal.close()
const inputs=[...document.querySelectorAll('input')]
function update(){
 const [hours,cost,share]=inputs.map(i=>i.valueAsNumber)
 inputs.forEach((input,i)=>{
   const value=input.valueAsNumber.toLocaleString(hu?'hu-HU':'en-GB')+[t(' hours',' óra'),t(' HUF',' Ft'),'%'][i]
   input.previousElementSibling.textContent=value
   input.setAttribute('aria-valuetext',value)
 })
 const saved=hours*52*share/100
 const fmt=n=>n.toLocaleString(hu?'hu-HU':'en-GB',{maximumFractionDigits:1})
 document.querySelector('output').textContent=inputs.every(i=>i.value&&i.validity.valid)?fmt(saved)+t(' hours/year · HUF ',' óra/év · ')+fmt(saved*cost)+t(' per year',' Ft/év'):t('Check your figures','Ellenőrizd az adatokat')
}
document.oninput=update
update()

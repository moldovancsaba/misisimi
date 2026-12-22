const hu=document.documentElement.lang==='hu'
const t=(en,magyar)=>hu?magyar:en
const cases=[
 [
  t('Sovereign coding & content delivery systems','Szuverén fejlesztés és tartalomátadás'),
  t('Your team decides where its code and creative work run. We built a coding assistant and media studio that run on a Mac. Sensitive work stays on your machine, and you choose which jobs to send to external services. That puts you in control of how you build software and deliver content.',
    'A csapatotok dönti el, hol futnak a fejlesztési és tartalomkészítési feladatok. Macen működő AI fejlesztőasszisztenst és médiastúdiót építettünk. Az érzékeny anyagok a saját gépen maradnak, és ti választjátok ki, mely munkákat bízzátok külső szolgáltatóra.'),
  t('Share of work completed on your own infrastructure','A saját infrastruktúrán elvégzett munka aránya')
 ],
 [
  t('From “we should” to “we did”','„Jó lenne” helyett „kész”'),
  t('A meeting ends with a good decision. A week later, everyone thinks someone else took care of it. We built a shared workspace where the team can ask an AI assistant for help, agree on the next step, name an owner and follow the work through to completion.',
    'A megbeszélésen megszületik a döntés. Egy hét múlva kiderül, hogy mindenki másra várt. Olyan közös felületet építettünk, ahol a csapat az AI-asszisztens segítségével tisztázhatja a következő lépést, kijelölheti a felelőst, és a befejezésig követheti a munkát.'),
  t('Time from decision to delivery','A döntéstől a megvalósításig eltelt idő')
 ],
 [
  t('Turn data into business value','Üzleti érték az adatokból'),
  t('Which sponsorships deserve another year of investment? We brought event data, link clicks and AI analysis of photos together in one view. Teams can compare what each campaign delivered, show partners the evidence and decide where to spend next.',
    'Melyik szponzorációt érdemes jövőre is finanszírozni? Egy felületen kapcsoltuk össze a rendezvények adatait, az átkattintásokat és a fotók AI-elemzését. A csapat összevetheti a kampányok eredményeit, bemutathatja azokat a partnereknek, és eldöntheti, mire költsön legközelebb.'),
  t('Cost per audience interaction across campaigns','Egy közönséginterakció költsége kampányonként')
 ],
 [
  t('Turn lost into found','Ami elveszett, megkerül'),
  t('A useful discovery gets buried in a research file. The next person starts from scratch. We built a system that collects findings from research tools and organizes them by subject in separate collections. Teams can find and reuse what they already know.',
    'Egy értékes találat elvész a kutatási anyagok között, a következő kolléga pedig elölről kezdi a keresést. Rendszerünk összegyűjti a kutatóeszközök találatait, és témák szerint külön gyűjteményekbe rendezi őket. Így a csapat újra felhasználhatja a már megszerzett tudást.'),
  t('Time to find a previously researched item','Egy korábbi találat visszakereséséhez szükséges idő')
 ],
 [
  t('Systematic semantic analysis','Szisztematikus szemantikai elemzés'),
  t('Is a post endorsing a hateful statement or quoting it to challenge it? We built a system that assesses each post in context before seeing an earlier classification. It compares the two judgments and shows reviewers the exact passages behind its assessment, so they can investigate disagreements.',
    'Egy bejegyzés egyetért egy gyűlöletkeltő állítással, vagy éppen azért idézi, hogy vitassa? Rendszerünk a korábbi besorolás ismerete nélkül, a szövegkörnyezet alapján értékeli a bejegyzést. Ezután összeveti a két eredményt, és pontos idézetekkel segíti az eltérések kivizsgálását.'),
  t('Agreement with expert judgments by category','Egyezés a szakértői értékeléssel kategóriánként')
 ]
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

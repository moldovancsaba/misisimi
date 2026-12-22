const hu=document.documentElement.lang==='hu'
const t=(en,magyar)=>hu?magyar:en
const cases=[
 [
  t('Csaba pulls the plug!','Csaba kihúzza a dugót!'),
  t('We built an AI coding assistant and media studio that run on your own Mac. Your team controls the source code, the creative files and which services get access when it’s time to deliver.',
    'A saját Maceteken futó AI fejlesztőasszisztenst és médiastúdiót építettünk. A forráskód és a kreatív anyagok nálatok maradnak. Ti döntitek el, melyik külső szolgáltatás mihez férhet hozzá a közzétételkor.'),
  t('Share of work completed on your own infrastructure','A saját gépeken elvégzett munka aránya')
 ],
 [
  t('The curse of “next week”','A „majd jövő héten” átka'),
  t('We put an AI assistant and a shared project board right where the team makes decisions. Pick the next move, give it an owner and follow it through without digging back through a week of messages.',
    'A közös beszélgetés mellé AI-asszisztenst és projekttáblát építettünk. A döntés pillanatában rögzíthetitek a következő lépést, a felelőst és a határidőt. Egy hét múlva is látjátok, hol tart az ügy.'),
  t('Time from decision to delivery','A döntéstől a megvalósításig eltelt idő')
 ],
 [
  t('Visual intelligence that informs decisions','Vizuális elemzés a jobb döntésekért'),
  t('We build visual detection and content intelligence systems that identify what appears in images and interpret it in context. Our advanced KYC systems combine these findings with industry expertise to explain why they matter and recommend the next action with the greatest business value. We have a proven track record of delivering these capabilities in real projects.',
    'Vizuális felismerő és tartalomelemző rendszereink azonosítják, mi látható a képeken, és a kapcsolódó tartalom alapján értelmezik a látottakat. Fejlett KYC-rendszereink iparági szakértelemmel egészítik ki a felismerést, megmagyarázzák, miért fontos egy-egy megállapítás, és javaslatot tesznek a következő, legnagyobb üzleti értéket ígérő lépésre. Ezeket a képességeket már megvalósított projektekben alkalmaztuk.'),
  t('Detection accuracy, expert agreement and the outcomes of recommended actions','Felismerési pontosság, egyezés a szakértői értékeléssel és a javasolt intézkedések eredménye')
 ],
 [
  t('The lost blueprint','Az elveszett tervrajz'),
  t('We built a system that collects findings from research tools and sorts them into dedicated collections. The next person looking for a lead can pick up where the last one stopped.',
    'Rendszerünk összegyűjti a kutatóeszközök találatait, és külön gyűjteményekbe rendezi őket. Aki legközelebb egy ígéretes nyomot keres, ott folytathatja, ahol a kollégája abbahagyta.'),
  t('Time to find a previous discovery','Egy korábbi találat visszakereséséhez szükséges idő')
 ],
 [
  t('The case of the missing context','Az eltűnt szövegkörnyezet esete'),
  t('We built a system that applies the same set of questions to every post, looking at meaning and context before it sees an earlier verdict. It compares both readings and shows investigators the passages that explain each disagreement.',
    'Rendszerünk minden bejegyzést azonos szempontok szerint, a jelentés és a szövegkörnyezet alapján elemez. Csak ezután látja a korábbi besorolást. Összeveti a két értelmezést, és idézetekkel segít kivizsgálni az eltéréseket.'),
  t('Agreement with expert judgments by category','Egyezés a szakértői értékeléssel kategóriánként')
 ],
]
const topics = t(
 ['Sovereign coding & content delivery','Workflow design','Visual intelligence & KYC','Knowledge discovery','Systematic semantic analysis'],
 ['Szuverén fejlesztés és tartalomátadás','Munkafolyamatok tervezése','Vizuális elemzés és KYC','Tudásfeltárás','Szisztematikus szemantikai elemzés']
)
// Artwork, speaker, dialogue or caption, accessible scene description, sound effect.
const pages = [
 [t('The great unplugging','A nagy lekapcsolás'),[
 ['shop','',t('Budapest, 8:45 a.m.','Budapest, 8:45'),t('A yellow tram passes a little toy shop on the Danube.','Sárga villamos halad el egy Duna-parti játékbolt előtt.')],
 ['anna','Anna',t('We open in fifteen minutes. Which toy gets the window?','Negyedóra múlva nyitunk. Melyik játéké a kirakat?'),t('The toy maker checks her watch.','A játékkészítő az órájára néz.')],
 ['unplug','Csaba',t('No internet, no rocket ad. My car wins!','Se net, se rakétareklám. A kisautóm nyert!'),t('Csaba pulls the network cable.','Csaba kihúzza a hálózati kábelt.'),t('SNAP!','KATT!')],
 ['studio','Misi',t('Nice try. The code and the whole ad are right here on my laptop.','Szép próbálkozás. A kód és a kész reklám is itt van a gépemen.'),t('Misi keeps working offline.','Misi net nélkül is dolgozik tovább.')],
 ['later','Csaba',t('Fine. I’ll plug it back in… next week.','Jó, majd visszadugom… jövő héten.'),t('Calendar pages fly.','Naptárlapok röpködnek.')],
 ['board','Misi',t('Our assistant remembers what you promised. “Csaba. Publish both ads. 8:47.”','Az asszisztensünk felírta, mit vállaltál. „Csaba. Mindkét reklám élesítése. 8:47.”'),t('Misi hands the cable back to Csaba.','Misi visszaadja a kábelt Csabának.')]
 ],[0,1]],
 [t('The race for the window','Verseny a kirakatért'),[
 ['toys','',t('8:50. Both ads are running.','8:50. Mindkét reklám fut.'),t('The purple car and the red rocket sit side by side.','A lila autó és a piros rakéta a munkapadon.')],
 ['car','Csaba',t('Twice as many clicks for my car!','Kétszer annyian kattintottak az autómra!'),t('Csaba presents the wind-up car.','Csaba bemutatja a felhúzható autót.')],
 ['chart','Anna',t('And three times as many orders for the rocket. I know which pays the rent.','A rakétára meg háromszor annyi rendelés jött. Ebből lesz meg a lakbér!'),t('Anna shows Misi the order chart.','Anna megmutatja Misinek a rendelési adatokat.')],
 ['boy',t('Boy','Kisfiú'),t('Dad! Can we see it fly?','Apa! Megnézhetjük, hogy repül?'),t('A boy and his father peer through the window.','Egy kisfiú és az apukája benéznek a kirakaton.')],
 ['archive','Misi',t('The launch stand needs a spring. Where’s the drawing?','A kilövőállványhoz kell egy rugó. Hol a tervrajz?'),t('Misi faces rows of old files.','Misi a régi iratok között áll.')],
 ['found','Csaba',t('Search Anna’s notes for “moon trip”. She filed it under her childhood dream.','Keress rá Anna jegyzeteiben a „holdutazásra”! A gyerekkori álmai közé tette.'),t('Csaba retrieves the blueprint.','Csaba előkeríti a tervrajzot.'),t('AHA!','AHÁ!')]
 ],[2,3]],
 [t('Five minutes to lift-off','Öt perc a kilövésig'),[
 ['alert','Csaba',t('Stop! The supplier says “DO NOT LAUNCH!”','Állj! A beszállító azt írta, „TILOS A KILÖVÉS!”'),t('Csaba sees an alert on his phone.','Csaba riasztást kap a telefonján.'),t('BZZT!','BRR!')],
 ['reply','Misi',t('That’s the old warning they quoted. Look below. “New spring approved.”','A régi figyelmeztetést idézik. Olvasd tovább! „Az új rugót jóváhagytuk.”'),t('Misi points to the full message.','Misi a teljes üzenetre mutat.')],
 ['repair','Csaba',t('My racing car has that spring. Pass me the screwdriver.','A versenyautómban pont ilyen rugó van. Add a csavarhúzót!'),t('The rivals work together at the bench.','A két rivális együtt szerel.')],
 ['key','',t('One last turn…','Még egy fordulat…'),t('A hand turns the brass key.','Egy kéz elfordítja a rézkulcsot.'),t('CLICK!','KATT!')],
 ['lift','',t('9:00 sharp.','Pontban kilenckor.'),t('The little rocket takes off.','A kis rakéta felszáll.'),'BOUM!'],
 ['cheer','', '',t('Misi and Csaba high-five.','Misi és Csaba összepacsizik.'),'POW!'],
 ['shopper','Anna',t('One rocket sold. And he wants the car that made it fly.','Egy rakéta elkelt. És kéri az autót is, amitől repülni tudott.'),t('Anna welcomes the family inside.','Anna fogadja a családot az üzletben.')]
 ],[4]]
]
function drawPanel([art,who,line,description,sound]) {
 return `<figure class="frame ${art} ${who?'spoken':'silent'}">
  <div class="picture"><img src="/comic/issue/${art}.webp" alt="${description}" loading="lazy"></div>
  ${line?`<figcaption>${who?`<b>${who}</b> `:''}${line}</figcaption>`:''}
  ${sound?`<span aria-hidden="true" class="sfx">${sound}</span>`:''}
 </figure>`
}
function caseNote(i){
 const [title,body,metric]=cases[i]
 return `<details><summary>${topics[i]}</summary><div><h4>${title}</h4><p>${body}</p><strong>${t('What to measure — ','Javasolt mérőszám — ')}${metric}</strong></div></details>`
}
const chapters=pages.map(([heading,panels,notes],i)=>`
<article class="chapter page${i+1}">
 <h3><span>0${i+1}</span> ${heading}</h3>
 <div class="frames">${panels.map(drawPanel).join('')}</div>
 <aside><h4>${t('Behind the panels','A képregény mögött')}</h4>${notes.map(caseNote).join('')}</aside>
</article>`).join('')
const work=t('Case studies','Esettanulmányok'), services=t('How it works','Hogyan dolgozunk'), value=t('Value calculator','Kalkulátor'), talk=t('Let’s talk','Beszéljünk')
const steps=hu?[
['01. Felmérés','Fix díjért feltérképezünk egy folyamatot, felmérjük a ráfordítást, és kiszámoljuk a várható megtérülést. Ha egy egyszerűbb digitális megoldás elég, azt javasoljuk.'],
['02. Megvalósítás','Előre rögzítjük az árat és az elfogadási feltételeket. Összekötjük a meglévő rendszereket, valós példákon tesztelünk, és betanítjuk a csapatot.'],
['03. Támogatás','Átadjuk a dokumentációt. Opcionális havidíjért figyeljük a működést, javítjuk a hibákat és összevetjük az eredményt a kiinduló adatokkal.']]:[
['01. Map the work','For a fixed fee, we trace one workflow, measure its cost and give you a business case. If a simpler digital process will do the job, we’ll recommend it.'],
['02. Build & launch','We agree on a project price and what success looks like. We connect your tools, test real examples with your team and train the people who will use the system.'],
['03. Keep it running','You get the operating guide at handover. Optional monthly support covers monitoring, fixes and a review of actual results against your starting numbers.']]
const isPreview = location.pathname.startsWith('/preview')
const otherLanguage = isPreview ? t('/preview/hu', '/preview') : t('/hu', '/en')
document.body.innerHTML=`
<header><a class="logo" href="#"><img src="/comic/misisimi.svg?v=7" alt="misisimi"></a>
<nav><a href="#work">${work}</a><a href="#services">${services}</a><a href="#value">${value}</a></nav>
<div class="row"><a href="${otherLanguage}">${t('HU','EN')}</a><a class="btn" href="#contact">${talk} <em aria-hidden="true">→</em></a></div></header>
<main><div class="hero"><small>${t('AI consulting & automation','AI-tanácsadás és automatizálás')}</small>
<h1>${t('Less busywork.','Kevesebb admin.')}<span>${t('More business.','Több üzlet.')}</span></h1>
<p>${t('We find the repetitive work slowing your team down, calculate what it costs, then build AI systems to take it off their hands.','Felmérjük, mely ismétlődő feladatok lassítják a csapatot, kiszámoljuk a költségüket, majd AI-rendszert építünk az automatizálásukra.')}</p>
<div class="actions"><a class="btn" href="#contact">${t('Talk to us','Beszéljünk')} <em>→</em></a><a class="link" href="#work">${t('See our work','Munkáink')} ↓</a></div><div class="art"><small>Misi · ${t('The Hero','A hős')}</small><small>Csaba · ${t('The Villain','A főgonosz')}</small></div></div>
<section id="work">
<div class="mast"><h2>${t('Misi vs. Csaba','Misi kontra Csaba')}</h2><p>${t('Five real projects inspired this fictional race to open a Budapest toy shop on time.','Öt valódi projekt ihlette ezt a kitalált történetet. Vajon időben kinyit a budapesti játékbolt?')}</p></div>
${chapters}</section>
<section id="services"><h2>${services}</h2><div class="steps">${steps.map(([name,body])=>`<article><h3>${name}</h3>${body}</article>`).join('')}</div></section>
<section id="value"><h2>${t('What’s your time worth?','Mennyit ér az időtök?')}</h2>
<p>${t('Try one weekly task, like compiling sales reports. Change the example figures to match your team.','Válasszatok egy heti feladatot, például az értékesítési riport összeállítását. Írjátok át a példa számait a saját adataitokra.')}</p>
<div class="steps">${t(['Team hours per week','Cost per hour (HUF)','Time you expect to save (%)'],['Heti munkaórák összesen','Óránkénti költség (Ft)','Várt időmegtakarítás (%)']).map((s,i)=>`<label>${s}<strong aria-hidden="true"></strong><input type=range min=0 step=${[1,100,1][i]} max=${[400,50000,100][i]} value=${[20,6000,40][i]}></label>`).join('')}</div>
<output class="estimate"><span class="estimate-metric">
<strong data-estimate="hours"></strong><span>${t('Hours freed per year','Felszabaduló munkaóra évente')}</span></span>
<span class="estimate-metric"><strong data-estimate="value"></strong><span>${t('Value of that time per year','A felszabaduló idő éves értéke')}</span></span></output><p>${t('This estimates the value of time freed over 52 weeks. Cash savings depend on how you use that time and what the system costs to build and run.','A becslés 52 hét felszabaduló munkaidejének értékét mutatja. A tényleges pénzügyi eredmény az idő felhasználásától, a fejlesztés és az üzemeltetés költségétől függ.')}</p></section></main>
<footer id="contact"><h2>${t('Bring us one bottleneck','Mi lassítja a csapatot?')}</h2>
<p>${t('Our approach is designed for companies of more than 10 people and over HUF 500 million in annual revenue. Smaller teams with high-volume work are welcome too.','Elsősorban 10 főnél nagyobb, évi 500 millió Ft feletti árbevételű cégeknek ajánljuk a szolgáltatást. Sok ismétlődő feladattal kisebb csapatok is kereshetnek.')}</p>
<p>${t('Tell us what repeats, how often and which tools you use. We’ll suggest what to measure first.','Írjátok meg, mi ismétlődik, milyen gyakran és milyen eszközökkel dolgoztok. Javaslunk egy első mérési pontot.')}</p>
<a href="mailto:hello@misisimi.com">hello@misisimi.com <em aria-hidden="true">→</em></a><p>Gohér Mihály & Moldován Csaba · misisimi</p></footer>
`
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
 document.querySelector('[data-estimate="hours"]').textContent = fmt(saved)
 const value = fmt(saved * cost)
 document.querySelector('[data-estimate="value"]').textContent = hu ? value + '\u00a0Ft' : 'HUF\u00a0' + value
}
document.oninput=update
update()

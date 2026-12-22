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
  t('Who stole the spotlight?','Ki vitte el a show-t?'),
  t('We combined AI analysis of event photos with audience and click data. A sponsorship team can see which placements got exposure, which campaigns drew a response and where to put the next million forints.',
    'A rendezvényfotók AI-elemzését összekötöttük a közönségadatokkal és az átkattintásokkal. A csapat így látja, melyik szponzor hol látszott, mire reagált a közönség, és hová érdemes tenni a következő egymillió forintot.'),
  t('Cost per audience interaction across campaigns','Egy közönségreakcióra jutó költség kampányonként')
 ],
 [
  t('Raiders of the lost file','Az elveszett fájl nyomában'),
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
 [t('Ignition!','Gyújtás!')]
]
const lines=[
 ['Csaba',t('No internet. No rocket. My lightning bolt gets the big screen tonight!','Nincs net, nincs rakéta. Ma este az én villámomé az óriáskivetítő!')],
 ['Misi',t('You unplugged the router, Csaba. The code and the animation are both running on my laptop.','Csaba, a routert húztad ki. A kód is, az animáció is a gépemen fut.')],
 ['Csaba',t('Fine. I’ll reconnect it. Let’s put that down for… next week.','Jó, majd visszadugom. Írjuk be… jövő hétre.')],
 ['Misi',t('Check the team board. You volunteered to run the live test. In two minutes. Here’s your cable.','Nézd meg a közös táblát. Te vállaltad az élő tesztet. Két perc múlva. Tessék, itt a kábeled.')],
 ['Csaba',t('Behold! My bolt, sixty feet tall. Everyone saw it. Why even test the rocket?','Íme! Húsz méter magas villám. Mindenki látta. Minek még a rakétát is tesztelni?')],
 ['Misi',t('Because look what happens when the rocket goes up. They’re signing up for the junior league!','Mert nézd, mi történik, amikor felszáll a rakéta! Sorra jelentkeznek az utánpótlásbajnokságra!')],
 ['Misi',t('We need the full animation for half-time. Please tell me the original isn’t somewhere in here.','A szünetre kell a teljes animáció. Csak azt ne mondd, hogy itt van valahol az eredeti!')],
 ['Csaba',t('Red. Rocket. Cleared for stadium use. Found it! Nobody buries my competition but me.','Piros. Rakéta. Stadionban vetíthető. Megvan! A riválisomat csak én tüntethetem el.')],
 ['Csaba',t('Wait! The sponsor’s message says “DO NOT SHOW THE ROCKET.” Stop the launch!','Várj! A szponzor azt írta, hogy „NE VETÍTSÉTEK LE A RAKÉTÁT”. Kilövést leállítani!')],
 ['Misi',t('That’s the old instruction they quoted. Read the reply below it. “New cut approved. Go ahead.”','Ez a régi utasítás, amit idéztek. Alatta a válasz. „Az új változatot jóváhagytuk. Mehet.”')],
 ['Misi',t('Ten seconds. You know, the rocket still needs a spark.','Tíz másodperc. Tudod, a rakétának még kellene egy szikra.')],
 ['Csaba',t('Good thing you know a guy with a sixty-foot lightning bolt.','Még szerencse, hogy ismersz valakit, akinek van egy húszméteres villáma.')]
]
const chapters=cases.map(([title,body,metric],i)=>`
<article class="chapter">
<h3>0${i+1} / ${title}</h3>
<div class="frames">${lines.slice(i*2,i*2+2).map(([who,line],j)=>`
<figure><div class="scene" style="background-image:url(/comic/${i<3?'first':'second'}.webp);background-position:${j*100}% ${i%3*50}%"></div>
<figcaption class="${who.toLowerCase()}"><b>${who}</b> ${line}</figcaption></figure>`).join('')}</div>
${body?`<details><summary>${t('Behind the panels','A képregény mögött')} · ${t(['Sovereign coding & content delivery','Workflow design','Data analysis','Knowledge discovery','Systematic semantic analysis'][i],['Szuverén fejlesztés és tartalomátadás','Munkafolyamatok tervezése','Adatelemzés','Tudásfeltárás','Szisztematikus szemantikai elemzés'][i])}</summary><p>${body}</p><strong>${t('What to measure — ','Javasolt mérőszám — ')}${metric}</strong></details>`:`<a class="btn" href="#services">${t('Your turn','Most ti jöttök')} ↓</a>`}
</article>`).join('')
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
<header><a class="logo" href="#"><img src="/comic/misisimi.svg?v=7" alt="misisimi"></a>
<nav><a href="#work">${work}</a><a href="#services">${services}</a><a href="#value">${value}</a></nav>
<div class="row"><a href="${live?t('/preview/hu','/preview'):t('hu.html','index.html')}">${t('HU','EN')}</a><a class="btn" href="#contact">${talk} <em>↗</em></a></div></header>
<main><div class="hero"><small>${t('AI consulting & automation','AI-tanácsadás és automatizálás')}</small>
<h1>${t('Less busywork.','Kevesebb admin.')}<span>${t('More business.','Több üzlet.')}</span></h1>
<p>${t('We find the repetitive work slowing your team down, calculate what it costs, then build AI systems to take it off their hands.','Felmérjük, mely ismétlődő feladatok lassítják a csapatot, kiszámoljuk a költségüket, majd AI-rendszert építünk az automatizálásukra.')}</p>
<div class="actions"><a class="btn" href="#contact">${t('Talk to us','Beszéljünk')} <em>→</em></a><a class="link" href="#work">${t('See our work','Munkáink')} ↓</a></div><div class="art"><small>Misi · ${t('The Hero','A hős')}</small><small>Csaba · ${t('The Villain','A főgonosz')}</small></div></div>
<section id="work"><h2>${t('Misi vs. Csaba','Misi kontra Csaba')}</h2>
<p class="intro">${t('Five real projects. One fictional showdown. Half-time is minutes away, and two rivals want the same stadium screen. Which ad will get kids to join the league?','Öt valódi projekt, egy kitalált párbaj. Percek múlva félidő. Két rivális, egyetlen óriáskivetítő. Melyik reklám hoz több jelentkezőt az utánpótlásbajnokságra?')}</p>${chapters}</section>
<section id="services"><h2>${services}</h2><div class="steps">${steps.map(([name,body])=>`<article><h3>${name}</h3>${body}</article>`).join('')}</div></section>
<section id="value"><h2>${t('What’s your time worth?','Mennyit ér az időtök?')}</h2>
<p>${t('Try one weekly task, like compiling sales reports. Change the example figures to match your team.','Válasszatok egy heti feladatot, például az értékesítési riport összeállítását. Írjátok át a példa számait a saját adataitokra.')}</p>
<div class="steps">${t(['Team hours per week','Cost per hour (HUF)','Time you expect to save (%)'],['Heti munkaórák összesen','Óránkénti költség (Ft)','Várt időmegtakarítás (%)']).map((s,i)=>`<label>${s}<strong aria-hidden="true"></strong><input type=range min=0 step=${[1,100,1][i]} max=${[400,50000,100][i]} value=${[20,6000,40][i]}></label>`).join('')}</div>
<output></output><p>${t('This estimates the value of time freed over 52 weeks. Cash savings depend on how you use that time and what the system costs to build and run.','A becslés 52 hét felszabaduló munkaidejének értékét mutatja. A tényleges pénzügyi eredmény az idő felhasználásától, a fejlesztés és az üzemeltetés költségétől függ.')}</p></section></main>
<footer id="contact"><h2>${t('Bring us one bottleneck','Mi lassítja a csapatot?')}</h2>
<p>${t('Our approach is designed for companies of more than 10 people and over HUF 500 million in annual revenue. Smaller teams with high-volume work are welcome too.','Elsősorban 10 főnél nagyobb, évi 500 millió Ft feletti árbevételű cégeknek ajánljuk a szolgáltatást. Sok ismétlődő feladattal kisebb csapatok is kereshetnek.')}</p>
<p>${t('Tell us what repeats, how often and which tools you use. We’ll suggest what to measure first.','Írjátok meg, mi ismétlődik, milyen gyakran és milyen eszközökkel dolgoztok. Javaslunk egy első mérési pontot.')}</p>
<a href="mailto:hello@misisimi.com">hello@misisimi.com <em>↗</em></a><p>Gohér Mihály & Moldován Csaba · misisimi</p></footer>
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
 document.querySelector('output').textContent=inputs.every(i=>i.value&&i.validity.valid)?fmt(saved)+t(' hours/year · HUF ',' óra/év · ')+fmt(saved*cost)+t(' per year',' Ft/év'):t('Check your figures','Ellenőrizd az adatokat')
}
document.oninput=update
update()

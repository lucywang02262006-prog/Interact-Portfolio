const paperStyles=document.createElement('style');paperStyles.textContent="dialog .caseNote .caseSample{display:flex;align-items:center;gap:15px;border:1px solid #aa956e77;background:#fffaf499;width:100%;margin:12px 0;color:#343321;text-align:left;border-radius:10px;padding:10px}\n.caseNote .caseSample img{width:32%;height:auto;max-height:125px;object-fit:contain;border-radius:4px;margin:0}\n.caseSample b{font:600 24px var(--serif)}\n.caseSample small,.basisBox small{display:block;font:14px var(--sans);margin-top:4px}\n.basisBox{padding:15px;background:#f1ecd6;border-radius:10px}\n.basisBox label{display:block;margin:14px 0 5px}\n.basisBox input{display:block;width:100%;accent-color:#687134;cursor:pointer;margin:10px 0}\n.basisBox span{font:italic 18px var(--serif)}\ndialog:has(.caseGallery){width:min(1100px,96vw);max-width:96vw;max-height:95dvh;padding:16px;text-align:left}\ndialog .caseGallery .returnCase{margin:0 0 10px}\n.caseFrame{height:65dvh;overflow:auto;background:#fff}\ndialog .caseGallery .caseFrame button{display:block;width:100%;height:100%;border:0;border-radius:0;margin:0;padding:0;background:white;cursor:zoom-in}\ndialog .caseGallery .caseFrame img{display:block;object-fit:contain;width:100%;height:100%;max-width:none;max-height:none;border:0;border-radius:0;margin:0}\ndialog .caseGallery .magnified button{width:max(150%,1600px);height:auto;cursor:zoom-out}\n.caseNav{display:flex;align-items:center;justify-content:space-between;text-align:center;font:600 20px var(--serif);gap:7px}\n@media(max-width:700px){.caseSample b{font-size:20px}.caseNav{font-size:16px}.caseFrame{height:55dvh}.caseNote .caseSample img{width:28%}.caseNote h2{max-width:96%}}\n\n";document.head.appendChild(paperStyles)
const artGroups = [['Portraits & Memory',0,3],['Posters & Graphic Design',3,4],['Surreal Worlds',7,3]]
const works = [
[176,'A Photo Diary','I used white borders to bring the city lights, a sunset and a cart full of hydrangeas into the same frame.'],
[166,'Inside My Head','I split my portrait open to make room for a guitar, a controller and a small flock of butterflies.'],
[174,'Reassembled','Offset strips of a black-and-white face put the eyes slightly out of step.'],
[167,'The Curse','Two hands frame a school hallway. I repeated the cold blue of the fluorescent lights in the lettering.'],
[168,'Fan Ho','A study of photographer Fan Ho. Torn edges connect the street scenes, with an umbrella bridging two photographs.'],
[169,'Love','A glossy heart fills the sky above two silhouettes. Around them, scraps of type read like pieces of a letter.'],
[173,'Ace of Spades','I mirrored a crowned cat so the card has a royal portrait whichever way you hold it.'],
[170,'Melting Point','I gave the iceberg a wooden stick. The polar bears are sitting on an ice pop above a row of flames.'],
[171,'High Water','The same bears return in a quieter scene. The tops of buildings break the surface around their patch of ice.'],
[172,'Beach Invasion','A giant kitten joins a fleet of flying saucers. I set the chase against a soft pink sunset.']
]
function artSpread(){
return book()+'<div class="techPages volumes artSpread"><section><div class="folio">Volume 05 &nbsp; / &nbsp; Overview</div><h2>Artwork</h2><p>I like to see what happens when I take a photograph apart. In my collages, a face becomes a map of my interests and an iceberg melts like an ice pop.</p><button class="artPrint" onclick="showArt(9)"><img src="'+src('art172')+'" alt="">Beach Invasion &nbsp; ↗</button></section><section><a class="backShelf" href="#shelf">← Back to Shelf</a><h3>Selected Works</h3>'+artGroups.map(([name,start,count],i)=>'<button class="entryCard artCard" onclick="showArt('+start+')"><img alt="" src="'+src('art'+[166,169,170][i])+'"><span><b>'+name+'</b><small>'+count+' works</small></span><i>↗</i></button>').join('')+'</section></div>'
}
let artIndex=0
function showArt(n){
artIndex=(n+works.length)%works.length
const [id,title,caption]=works[artIndex]
const group=artGroups.find(([,start,count])=>artIndex>=start&&artIndex<start+count)
if(!detail.open || !inside.querySelector('.artViewer'))show('<div class="artViewer"><div class="artMeta"></div><div class="artCanvas"><button class="zoomArt" aria-label="Zoom in" onclick="toggleArt()"><img></button></div><div class="artControls"><button aria-label="Previous artwork" onclick="showArt(artIndex-1)">←</button><strong aria-live="polite"></strong><button aria-label="Next artwork" onclick="showArt(artIndex+1)">→</button></div><div class="artCaption"></div></div>')
const q=s=>inside.querySelector('.artViewer '+s)
q('.artMeta').textContent=group[0]+'   /   '+String(artIndex+1).padStart(2,'0')+' of '+works.length
q('strong').textContent=title
q('img').src=src('art'+id)
q('img').alt=title
q('.artCaption').textContent=caption
toggleArt(false)
}
function toggleArt(on){
const c=inside.querySelector('.artCanvas')
const zoom=c.classList.toggle('expanded',on??!c.classList.contains('expanded'))
c.firstChild.setAttribute('aria-label',zoom?'Zoom out':'Zoom in')
c.scrollTo((c.scrollWidth-c.clientWidth)/2,(c.scrollHeight-c.clientHeight)/2)
}
document.addEventListener('keydown',e=>{
if(detail.open&&inside.querySelector('.artViewer')&&['ArrowLeft','ArrowRight'].includes(e.key)){
e.preventDefault()
showArt(artIndex+(e.key==='ArrowRight'?1:-1))
}
})

function artworkBinding(surface,side){
if(side==='back')return surface
const cv=document.createElement('canvas'),ctx=cv.getContext('2d')
cv.width=surface.width;cv.height=surface.height
ctx.drawImage(surface,0,0)
const spine=side==='spine'
ctx.scale(cv.width/(spine?71:200),cv.height/285)
ctx.translate(spine?35.5:100,spine?112:64)
if(spine)ctx.rotate(Math.PI/2)
const w=spine?155:166,h=spine?42:48
ctx.fillStyle='#f2e5d2';ctx.strokeStyle='#936e57';ctx.lineWidth=.65
ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,3);ctx.fill();ctx.stroke()
ctx.strokeRect(-w/2+3,-h/2+3,w-6,h-6)
ctx.font='italic '+(spine?31:35)+'px Georgia,serif'
ctx.fillStyle='#50392d';ctx.textAlign='center';ctx.textBaseline='middle'
ctx.fillText('Artwork',0,2,w-12)
return cv
}

const skillGroups=[
['Software Development','Building functional and user-oriented applications.','Godot 4 · GDScript · Java · Python · TypeScript · HTML & CSS · REST APIs · Git & GitHub'],
['Data Analytics','Turning complex data into meaningful business insights.','Python (Pandas) · Microsoft Excel · Tableau · Data Cleaning · Data Transformation · Data Visualization'],
['Digital Design','Creating intuitive and visually engaging digital experiences.','Figma · UI/UX Design · Interactive Prototyping · Web Design · Digital Content Creation'],
['Business & Technology','Bridging technical capabilities and business objectives.','Business Analytics · Dashboard Development · Financial Market Analysis · Product Development · Business Process Improvement']]
const trackerURL='https://github.com/lucywang02262006-prog/Event-Budget-Tracker'
const prototypeURL='https://www.figma.com/make/wyY12lRancnFVLUHVfmMxM/VC-Research-Dashboard?t=YLUi0QCH29flK1Aw-20&fullscreen=1'
function external(url,text){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+' ↗</a>'}
const cases={
 tracker:['Technology','Club Event Budget Tracker','Software development','TypeScript · REST API',
 [['The problem','A club treasurer needs to check a single purchase without losing sight of the full event budget. I built a dashboard that keeps the budget, total spending and remaining balance visible together.'],
 ['Expense records','Organizers can add, edit and delete expenses across five categories. Filtering the list by category leaves the event totals unchanged.'],
 ['Reporting','The CSV export includes every expense, even when a filter is active. This gives the team a complete record to review after an event.']]],
 operations:['Business','Xianfeng Futures Co., Ltd.','Project Department Intern · Shanghai','Jun – Aug 2026',
 [['Event operations','I coordinated two investor education and promotional events. I managed poster design, promotional videos, scheduling, venue setup and on-site logistics. The events drew <b>100+ participants</b> and generated <b>25+ inquiries</b> from prospective clients.'],
 ['WeChat operations','I managed the company’s WeChat Channels and Official Account, from topic research and scriptwriting to production and publishing. I delivered <b>10+ videos and 25+ articles</b>. Our follower count grew by <b>8%</b>.']]],
 disney:['Business · Case Competition','Imprint – Disney Marketing Innovation Challenge','Team Leader','Feb 2026',
 [['The challenge','Why might Canadian families subscribe to Disney+ yet rarely use Perks? Our team identified three barriers. Subscribers could miss the program, find redemption difficult or see little local value in the rewards.'],
 ['My role','I set the timeline, divided the work and led our analysis of subscriber behaviour and the appeal of the Disney brand. I brought the findings together in our final pitch.'],
 ['Our proposal','We proposed a tiered rewards program with an easy first step. In-app prompts would introduce Perks, while seasonal activities and Canadian family experiences would give subscribers reasons to return.']]],
 heist:['Business · Case Competition','PM Club – Heist Product Design Challenge','Team Leader','Nov 2025',
 [['The challenge','Our team designed VC Radar for investors who sift through pitch decks, emails and meeting notes to find promising founders. We mapped where an investor loses time between discovering a company and starting a conversation.'],
 ['My role','I coordinated our cross-functional team under a tight deadline. I used our research to build an investor persona and map the user journey, then guided our UI and interaction design.'],
 ['Product decisions','We compared impact and effort to prioritize people discovery, a networking graph and conversation tools. In the final pitch, I walked through the journey and explained which pain point each feature addressed.']]],
 analysis:['Analytics','Xianfeng Futures Co., Ltd.','Project Department Intern · Shanghai','Jun – Aug 2026',
 [['Market research','I used the Mysteel database and Excel to compare futures prices, trading volume, open interest and industry trends. Each week, I prepared <b>5 market updates and 1 futures report</b> for WeChat.'],
 ['Reading the pulp market','I compared spot and futures prices on matching dates and calculated the difference, known as the basis. I then checked changes in open interest and inventories for context.'],
 ['Audience analytics','I built Tableau and Excel dashboards to track <b>6+ metrics</b>, including views, engagement, traffic sources, follower growth and audience retention. I used those patterns to guide topic selection and publishing decisions.']]]
}
function caseNote(key){
 const [area,title,role,date,items]=cases[key]
 let more=''
 if(key==='tracker')more=external(trackerURL,'View on GitHub')
 if(key==='disney'||key==='heist'){
 const disney=key==='disney'
 more='<button class="caseSample" onclick="caseGallery(\''+key+'\')"><img alt="" src="'+caseImages[disney?'ds0':'pm1']+'"><span><b>'+(disney?'Disney+ Perks':'VC Radar')+'</b><small>'+(disney?'View the pitch deck · 7 slides':'Explore the FigJam board')+' ↗</small></span></button>'+(disney?'':external(prototypeURL,'Open Figma prototype'))
 }
 if(key==='analysis')more='<div class="basisBox"><b>Pulp market weekly · Method example</b><small>Illustrative values only · CNY per tonne</small><label>Spot 5,000 − Futures <output id="futureVal">4,900</output> = Basis <strong id="basisVal">+100</strong><input type="range" min="4700" max="5300" step="10" value="4900" aria-label="Illustrative futures price" oninput="updateBasis(this)"></label><span id="basisText" aria-live="polite">The spot price is 100 above the futures price.</span></div>'+privateSample()
 show('<section class="internship caseNote"><div class="kicker">'+area+'</div><h2>'+title+'</h2><div class="line role"><strong>'+role+'</strong><span>'+date+'</span></div><ul>'+items.map(([label,desc])=>'<li><b>'+label+'.</b> '+desc+'</li>').join('')+'</ul>'+more+'</section>')
 detail.scrollTop=0
}
function privateSample(){return ''}
function updateBasis(input){
 const v=Number(input.value),b=5000-v
 inside.querySelector('#futureVal').textContent=v.toLocaleString('en-US')
 inside.querySelector('#basisVal').textContent=(b>0?'+':'')+b
 inside.querySelector('#basisText').textContent=b?'The spot price is '+Math.abs(b)+(b>0?' above':' below')+' the futures price.':'The two prices are equal.'
}
function caseGallery(key){
 const disney=key==='disney',names=disney?['Disney+ Perks','Market analysis','Customer insights','Rewards strategy','Feasibility','Risks and mitigation','References']:['VC Radar · Full board','Investor persona','User journeys','Research notes','Impact and effort','Feature priorities','Design brief','Team planning']
 let i=0
 const prevScroll=detail.scrollTop
 show('<div class="caseGallery"><button class="returnCase">← Back to case</button><div class="caseFrame"><button aria-label="Zoom in"><img alt=""></button></div><div class="caseNav"><button aria-label="Previous page">←</button><span aria-live="polite"></span><button aria-label="Next page">→</button></div></div>')
 const view=inside.querySelector('.caseGallery'),frame=view.querySelector('.caseFrame'),pic=frame.querySelector('img'),zoom=frame.firstChild
 function change(d){
 i=(i+d+names.length)%names.length
 frame.classList.remove('magnified');zoom.setAttribute('aria-label','Zoom in')
 pic.src=caseImages[(disney?'ds':'pm')+i];pic.alt=names[i]
 view.querySelector('span').textContent=(i+1)+' / '+names.length+' · '+names[i]
 frame.scrollTo(0,0)
 }
 zoom.onclick=()=>{let on=frame.classList.toggle('magnified');zoom.setAttribute('aria-label',on?'Zoom out':'Zoom in');frame.scrollTo(0,0)}
 view.querySelector('.returnCase').onclick=()=>{caseNote(key);detail.scrollTop=prevScroll;inside.querySelector('.caseSample').focus({preventScroll:true})}
 view.querySelectorAll('.caseNav button').forEach((b,j)=>b.onclick=()=>change(j?1:-1))
 detail.onkeydown=e=>{if(view.isConnected&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}}
 change(0);detail.scrollTop=0
}


const work=[
['Event Budget Tracker','An expense tracker for club events.','I built a tool to help student clubs compare planned budgets with actual spending.',['Add, edit and delete expenses','Group expenses by category','Track the remaining balance','Export records as CSV'],'Separating calculations from the interface made it easier to test totals and overspending.','06-budget'],


['Home Bakery','Planning a student-run pastry sale.','A friend and I planned a small cream puff sale at UBC. We worked backwards from a target of 50 pastries.',['Scale recipes by batch','Estimate packaging costs','Plan three flavours'],'Counting boxes, bags and piping supplies helped us see the full cost of each batch.','09-baking'],
['Basketball Stats','Comparing player performance in pandas.','I used player and game records to compare points, rebounds and assists.',['Group player records','Calculate averages','Filter across several metrics'],'Checking the unit of each row first helped me distinguish a player average from a single game.','05-budget'],

]
const keys=['budget','campus','stats'],cats=titles.map(x=>x.toLowerCase())
// Each volume has an introduction, overview topics and a list of clickable cards.
// Append [title, caption, icon, action] to cards. Actions can be an existing function or a hash route.
const volumes=[
{intro:'I like building things that fit into everyday routines, from a little farm that grows while I study to a budget tracker for student events.',
topics:skillGroups.map(([name,desc,tools])=>[name,tools]),
cards:[['Tidebud Island','Cozy farming game · Godot 4','sprout','tidebud'],['Event Budget Tracker','TypeScript · REST API · CSV','code',()=>caseNote('tracker')]]},
{intro:'I’ve managed live events, a publishing calendar and two student teams. Each project started with a practical question about what the audience needed and what we could deliver on time.',
topics:[['Operations','At Xianfeng Futures, I coordinated investor events and ran the company’s WeChat channels.'],['Marketing strategy','For Imprint, I led a team exploring how Disney+ Perks could reach more Canadian families.'],['Product design','For the Heist challenge, I helped our team turn investor research into a dashboard prototype.']],
cards:[['Xianfeng Futures','Event & WeChat operations','calendar',()=>caseNote('operations')],['Imprint · Disney+ Perks','Marketing innovation challenge','bag',()=>caseNote('disney')],['PM Club · Heist','VC Radar · Product design challenge','report',()=>caseNote('heist')]]},
{intro:'At Xianfeng Futures, I worked with two kinds of data. Market data helped me decide what to explain in each update. Audience data showed how readers responded.',
topics:[['Market analysis','I used Mysteel and Excel to track futures prices, volume and open interest alongside industry trends.'],['Weekly reporting','I turned my research into five market updates and one futures report each week.'],['Audience analytics','I built Tableau and Excel dashboards to compare engagement, retention and traffic sources across WeChat posts.']],
cards:[['Xianfeng Futures','Market research & audience analytics','chart',()=>caseNote('analysis')]]},
{intro:'I co-founded a home bakery with a friend in my first year at UBC. We sold mantou, cream puffs and sandwich cookies to students on campus.',
topics:[['Batch planning & costs','For a sale of 50 cream puffs, I scaled recipes across three flavours and priced ingredients, boxes, bags and piping supplies.'],['Marketing','I designed bilingual menus and promoted seasonal flavours on Xiaohongshu.'],['Order fulfilment','I grouped orders by flavour, planned our batches and checked each box before pickup.']],
cards:[['Home Bakery','Co-founder · Products, posters & social media','cake',openBakery]]},


{intro:'',topics:[],cards:[]}]
const marks={
sprout:'M12 21V13C12 8 15 4 22 4C22 10 18 13 12 13 M12 16C12 11 8 8 2 8C2 14 6 16 12 16 M6 21H18',
code:'M8 7 3 12 8 17 M16 7 21 12 16 17 M14 4 10 20',
cake:'M4 11H20L18 21H6Z M5 11C0 7 6 4 9 6C10 1 16 2 16 6C21 5 23 9 19 11 M10 14 11 18 M15 14 14 18',
calendar:'M3 5H21V21H3Z M3 10H21 M8 3V7 M16 3V7 M8 15L11 18L16 13',
bag:'M4 8H20L21 21H3Z M8 10V6A4 4 0 0 1 16 6V10',
chart:'M3 3V21H22 M6 15L11 10L14 13L21 5 M16 5H21V10',
report:'M5 2H15L20 7V22H5Z M14 2V8H20 M9 12H16 M9 16H16',
case:'M2 7H22V20H2Z M8 7V4H16V7 M2 12Q12 16 22 12 M12 12V16',
art:'M3 21L5 15L17 3Q22 1 21 7L9 19Z M5 15L9 19 M14 6L18 10',
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'}
function volumeSpread(i){
if(i===4)return artSpread()
const v=volumes[i]
return book()+`<div class="techPages volumes"><section>
<div class="folio">Volume 0${i+1} &nbsp; / &nbsp; Overview</div>
<h2>${titles[i]}</h2><p>${v.intro}</p>
${v.topics.map(([name,copy])=>`<div class="topic"><h3>${name}</h3><p>${copy}</p></div>`).join('')}
</section><section><a class="backShelf" href="#shelf">← Back to Shelf</a><h3>Selected Work</h3>
${v.cards.map(([title,caption,icon],index)=>`<button class="entryCard" onclick="openEntry(${i},${index})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${marks[icon]}"/></svg><span><b>${title}</b><small>${caption}</small></span><i aria-hidden="true">↗</i></button>`).join('')}
</section></div>`
}
function openEntry(i,j){
const action=volumes[i].cards[j][3]
if(typeof action==='string')location.hash=action
else action()
}
function project(h){
const i=cats.indexOf(h);if(i>=0)return volumeSpread(i)
let id=keys.indexOf(h);if(id<0)return page('home')
let [name,desc,summary,features,reflection,art]=work[id]
return book()+img('06-clip',87,10,4,12)+box(8,19,44,'<h2 style="font-size:3.85cqw">'+name+'</h2>')+(id===0?['typescript','rest','testing','csv'].map((n,i)=>img('06-'+n,8+i*10,30,10,5)).join(''):box(8,30,41,desc,'font-style:italic'))+(id===2?'<div class="excerpt"><img src="'+src(art)+'"></div>':img(art,7,38,43,49,'object-fit:contain'))+box(56,18,36,'<div class="copy"><h3>Overview</h3>'+summary+'<hr><h3>Key Features</h3>'+features.map(f=>'<li><img src="'+src('06-check')+'">'+f+'</li>').join('')+'<hr><h3>Reflection</h3>'+reflection+'</div>')+btn('Project list','Shared-prev',6,87,3,5,"go('"+cats[id]+"')")+btn('Next project','Shared-next',91,87,3,5,"go('"+(id===0?"campus":"technology")+"')")
}
const ready=Promise.all([...titles.flatMap(t=>['front','back','spine'].map(k=>'04-'+t+'-'+k)),'04-page-edges'].map(async n=>{let im=new Image();const art=n.startsWith('04-Artwork-');im.src=src(art?n.replace('Artwork','Creative'):n);await im.decode();textures[n]=art?artworkBinding(im,n.split('-').pop()):im}))
function inspectBook(i){
 const slot=stage.querySelectorAll('.book')[i],spine=slot.querySelector('canvas')
 if(detail.open)return
 const origin=spine.getBoundingClientRect()
 show('<div class="picked"><canvas width="960" height="1080" aria-label="'+titles[i]+'"></canvas><a href="#'+cats[i]+'">Open '+titles[i]+' →</a></div>')
 const c=inside.querySelector('canvas'),link=inside.querySelector('a')
 const closeBtn=detail.querySelector('#close')
 const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const ctrl=new AbortController(),opts={signal:ctrl.signal}
 let progress=0,dir=1,frame=0,last=0
 const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
 function draw(){
   const p=progress, lift=ease(p/.39), travel=ease((p-.22)/.78),turn=ease((p-.29)/.71)
   const end=c.getBoundingClientRect(),dx=origin.left+origin.width/2-end.left-end.width/2,dy=origin.top+origin.height/2-end.top-end.height/2
   const sx=origin.width*1095/422*c.width/950/end.width,sy=origin.height*1095/1200*c.height/950/end.height
   const grow=(1+.14*lift)*(1-travel)
   const x=dx*(1-travel),y=(dy-origin.height*.12*lift)*(1-travel)-Math.sin(Math.PI*travel)*22
   const art=c.parentElement
   art.style.setProperty('--flight','translate('+x+'px,'+y+'px) rotate('+(-3.5*lift*(1-travel))+'deg) scale('+(sx*grow+travel)+','+(sy*grow+travel)+')')
   detail.style.setProperty('--dim',ease((p-.13)/.87))
   link.style.opacity=closeBtn.style.opacity=ease((p-.72)/.28)
   link.style.pointerEvents=p<.8?'none':'auto'
   renderBook(c,titles[i],-1.25*turn,950)
 }
 function tick(now){
   if(!detail.open||!c.isConnected)return
   progress=motion?Math.max(0,Math.min(1,progress+dir*(last?now-last:0)/(dir>0?780:490))):dir>0?1:0
   last=now
   c.style.transform='none'
   draw()
   c.style.transform='var(--flight)'
   if(dir<0&&progress===0){detail.close();return}
   if(progress<1||dir<0)frame=requestAnimationFrame(tick)
   else c.parentElement.classList.add('landed')
 }
 function putBack(e){
   if(e.type==='click'&&e.target!==detail&&e.target!==closeBtn)return
   e.preventDefault();e.stopImmediatePropagation()
   if(dir<0)return
   dir=-1;last=0;cancelAnimationFrame(frame);tick(performance.now())
 }
 detail.addEventListener('click',putBack,{...opts,capture:true})
 detail.addEventListener('cancel',putBack,opts)
 detail.addEventListener('close',()=>{
   ctrl.abort();cancelAnimationFrame(frame);spine.style.opacity=''
   closeBtn.style.opacity='';detail.style.removeProperty('--dim')
   if(c.isConnected)inside.replaceChildren()
 },{once:true})
 c.onclick=()=>{if(progress===1)link.click()}
 spine.style.opacity='0'
 tick(performance.now())
 ready.then(()=>{if(c.isConnected&&progress===1)renderBook(c,titles[i],-1.25,950)})
}


let cvURL
function route(){
detail.close();window.scrollTo(0,0);let h=location.hash.slice(1)||'home';if(h==='creative'||h==='journal')h='artwork';if(h==='bakery')h='entrepreneurship';let modal=h==='contact';if(modal||h==='contents')h='home'
const gamePage=h==='tidebud';if(gamePage)h='technology'
const campus=h==='campus';if(campus)h='entrepreneurship'
document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+(cats.includes(h)||keys.includes(h)?'shelf':h))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
if(modal)contact()
stage.dataset.page=h;stage.className=cats.includes(h)?"tech":keys.includes(h)?'project':h;stage.innerHTML=(['home','shelf'].includes(h)?'':pic('Shared-paper'))+page(h)
if(gamePage)openTidebud()
if(campus){
history.replaceState(null,'','#entrepreneurship')
openBakery()
}
if(h==='resume'){
const a=stage.querySelector('.cvBar a')
if(a.href.startsWith('data:')){
if(!cvURL) cvURL=URL.createObjectURL(new Blob([Uint8Array.from(atob(a.href.split(',')[1]),c=>c.charCodeAt(0))],{type:'application/pdf'}))
a.href=cvURL
}
}
document.title=(gamePage?'Tidebud Island':h[0].toUpperCase()+h.slice(1))+' · Lucy Wang'
if(h==='shelf')ready.then(()=>document.querySelectorAll('.book canvas').forEach((c,i)=>renderBook(c,titles[i],0,1095)))
}
onhashchange=route;route()
function step(d){if(detail.open)return;let i=pages.indexOf(location.hash.slice(1)||'home');if(pages[i+d])go(pages[i+d])}
onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
let startX;ontouchstart=e=>startX=e.touches[0].clientX;ontouchend=e=>{if(detail.open||stage.dataset.page==="resume")return;let d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>65)step(d>0?-1:1)}
detail.onclick=e=>{if(e.target===detail)detail.close()}

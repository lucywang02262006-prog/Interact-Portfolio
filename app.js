const titles=['Technology','Business','Analytics','Entrepreneurship','Artwork'],colors=['#9b9f64','#e3b873','#96afbf','#e0ab95','#ba9db4'],textures={}
const src=n=>window.images[n],go=h=>location.hash=h
const pages=['home','about','shelf','technology','budget','experience','resume','beyond']
const labels=['About Me','Projects','Experience','Resume','Beyond Work','Contact']
const pos=(x,y,w,h,css='')=>'left:'+x+'%;top:'+y+'%;width:'+w+'%;'+(h?'height:'+h+'%;':'')+css
const box=(x,y,w,html,css='',h)=>'<div class="abs" style="'+pos(x,y,w,h,css)+'">'+html+'</div>'
const img=(n,x,y,w,h,css='',alt='')=>'<img alt="'+alt+'" class="abs" style="'+pos(x,y,w,h,css)+'" src="'+src(n)+'">'
const button=(name,x,y,w,h,content,fn,cl='',css='')=>'<button aria-label="'+name+'" class="abs '+cl+'" style="'+pos(x,y,w,h,css)+'" onclick="'+fn+'">'+content+'</button>'
const pic=n=>'<img alt="" class="fill" src="'+src(n)+'">'
const btn=(name,n,x,y,w,h,fn,css='')=>button(name,x,y,w,h,pic(n),fn,'card',css)
const link=(h,s)=>'<a href="#'+h+'">'+s+'</a>'
const book=()=>img('Shared-book',.35,9.2,99.3,90.6)
const ivy=()=>img('09-ivy',-13,21,37,null,'transform:rotate(104deg);opacity:.78')+img('09-ivy',75,7,33,null,'transform:rotate(32deg);opacity:.7')+img('09-ivy',-1,85,36,null,'opacity:.78')
const heading=(n,t,x,y)=>img('0'+(n+4)+'-0'+n,x,y,8)+box(x+10,y+.45,50,'<h2>'+t+'</h2>')
const headingText='<h3>Lucy Wang</h3>Business + Computer Science<br>UBC Sauder &nbsp; · &nbsp; Class of 2029'

function show(html){inside.innerHTML=html;if(!detail.open)detail.showModal()}

function contact(){show("<div class=\"contactCard\"><h2>Contact</h2><div>Lucy Wang · Vancouver, Canada</div><address><a href=\"mailto:lucywang02262006@gmail.com\" ><span>Email</span><b>lucywang02262006@gmail.com</b></a><a href=\"tel:+16728333226\" ><span>Canada</span><b>+1 672 833 3226</b></a><a href=\"tel:+8618622372006\" ><span>China</span><b>+86 186 2237 2006</b></a><a href=\"https://linkedin.com/in/lucy-wang-99934a384\" target=\"_blank\" rel=\"noopener noreferrer\"><span>LinkedIn</span><b>Lucy Wang ↗</b></a></address></div>")}
function cv(print=false){show('<h2 style="font-size:32px">Lucy Wang</h2><small>Vancouver, Canada · UBC Sauder · Class of 2029</small><section style="text-align:left;max-width:510px"><p><b>Education</b><br>BCom · Combined Major in Business and Computer Science</p><p><b>Experience</b><br>Xianfeng Futures Co., Ltd. · Project Department Intern<br>Homemade Bakery · Co-founder<br>Developed handmade desserts and managed content for our Xiaohongshu account.</p><p><b>Selected projects</b><br>Event Budget Manager · Built an expense tracker with category totals, budget summaries and CSV export.<br>Weather Service · Used TypeScript to validate readings and test error handling.</p><p><b>Tools</b><br>TypeScript, Python, pandas, Excel, Vitest</p></section><button onclick="window.print()">Print / Save PDF</button>');if(print)window.print()}
function page(h){
switch(h){
case 'home':return '<section class="cover">'+pic('rev1')+'<div class="veil"></div><img class="girl" alt="Lucy at her desk" src="'+src('rev0')+'"><article><h1>Lucy <em>Wang</em></h1><div class="subtitle">A work in progress.</div><p>A Business + Computer Science student exploring the intersection of business, technology, and creativity.</p><a class="pill" href="#about">Open Journal <span>⟶</span></a></article><aside>VOL. 01</aside></section>'
case 'about':return ivy()+`<section class="bio">
<div class="portrait"><img src="${src('new2')}" alt="Lucy reading"><div>Hi, I’m Lucy!</div></div>
<h2><small>01</small> About Me</h2>
<section class="note paper"><h3 class="tape">At a Glance</h3>
<p>I’m a second-year Business and Computer Science student at the University of British Columbia’s Sauder School of Business. I expect to graduate in 2029.</p>
<p>My experience spans financial markets, marketing, project management, and software development. I’m especially interested in combining business analytics, programming, and creative design to solve real-world business problems.</p></section>
<section class="note paper hobbies"><h3 class="tape">I enjoy…</h3>
<p>I love experimenting with cream puff fillings and photographing each batch for our bakery’s Xiaohongshu page. Away from the kitchen, I play guitar, paint, and take my camera along when I travel.</p>
<a href="#beyond">Beyond Work &nbsp; →</a></section></section>`
case 'shelf':return pic('04-shelf')+box(13,14,64,'<h2><small>02</small> &nbsp; My Shelf</h2><p style="margin:.8cqw 0 0 10.4cqw;font-size:1.94cqw">A collection of projects, from code<br>to business ideas, and a few creative experiments.</p>')+titles.map((t,i)=>'<button class="book" aria-label="'+t+'" style="left:'+(17.6+i*12.15)+'%" onclick="inspectBook('+i+')"><canvas width="422" height="1200"></canvas></button>').join('')+img('04-cat',0,79,22,15,'pointer-events:none')+img('04-globe',80,56,20,36)+box(83,52,16,'Pick a book ↶','font:italic 1.95cqw var(--serif);transform:rotate(-9deg)')
case 'experience':return experiencePage()
case 'resume':return `<section class="cvPanel" tabindex="0" aria-label="Resume"><div class="cvBar">04 &nbsp; Resume <a href="Lucy_Wang_Resume.pdf" download="Lucy_Wang_Resume.pdf">Download PDF ↓</a></div><div class="cvPaper"><h1>Lucy Wang</h1><div class="cvContact">Vancouver, BC | 6728333226 | <a href="mailto:lucywang02262006@gmail.com">lucywang02262006@gmail.com</a> | <a href="https://linkedin.com/in/lucy-wang-99934a384" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">LinkedIn</a></div><h2>EDUCATION</h2><div class="cvRow cvPlace"><span>University of British Columbia</span><span>Vancouver, BC</span></div><div class="cvRow cvRole"><span>Sauder School of Business - Combined Major in Business and Computer Science</span><span>Expected Graduation: Jun 2029</span></div><div class="cvBullet">Relevant Coursework: Business Communication; Principles of Economic; Computation, Programs, and Programming; Financial Accounting.</div><div class="cvBullet">Cumulative GPA: 3.5 / 4.33</div><h2>WORK EXPERIENCE</h2><div class="cvRow cvPlace"><span>Xianfeng Futures Co., Ltd.</span><span>Shanghai, China</span></div><div class="cvRow cvRole"><span>Project Department Intern</span><span>Jun 2026 - Aug 2026</span></div><div class="cvBullet">Coordinated 2 investor education and promotional events, managing poster design, promotional videos, venue setup, scheduling, and on-site logistics; attracted 100+ participants and generated 25+ potential client inquiries.</div><div class="cvBullet">Managed the company’s WeChat Channels and Official Account, handling research, scriptwriting, production, and publishing; delivered 10+ videos and 25+ articles, increasing followers by 8%.</div><div class="cvBullet">Used Mysteel Database and Excel to analyze futures prices, trading volume, open interest, and industry trends; produced 5 market updates and 1 futures report per week for WeChat content.</div><div class="cvBullet">Built Tableau and Excel dashboards to track 6+ metrics, including views, engagement, traffic sources, follower growth, and audience retention, supporting data-driven content optimization.</div><h2>LEADERSHIP EXPERIENCE</h2><div class="cvRow cvPlace"><span>Imprint - Disney Marketing Innovation Challenge</span><span>Case Competition</span></div><div class="cvRow cvRole"><span>Team Leader</span><span>Feb 2026</span></div><div class="cvBullet">Led a team to develop creative business and marketing innovation solutions centered on the Disney brand, overseeing project timelines, task distribution, and team collaboration to ensure high-quality, on-time delivery.</div><div class="cvBullet">Conducted market and consumer insights analysis by evaluating target audience behavior and brand equity, identifying key business challenges and formulating feasible marketing innovation strategies.</div><div class="cvBullet">Took ownership of the final presentation and pitch, clearly articulating market rationale, creative highlights, and business value, strengthening overall persuasiveness.</div><div class="cvRow cvPlace"><span>PM Club – Heist Product Design Challenge</span><span>Case Competition</span></div><div class="cvRow cvRole"><span>Team Leader</span><span>Nov 2025</span></div><div class="cvBullet">Led a cross-functional student team in a high-intensity product manager design challenge, coordinating task allocation, timelines, and team communication to ensure efficient project delivery under tight deadlines.</div><div class="cvBullet">Identified core user needs through structured problem decomposition and user research, and applied product frameworks to prioritize features, improving the focus and rationality of decision-making.</div><div class="cvBullet">Synthesized research insights and design outcomes to conduct user persona analysis and UI/UX design, and delivered a well-structured final pitch clearly illustrating the user journey and key pain points.</div><h2>SKILLS & INTERESTS</h2><div><b>Technical Skills:</b></div><div class="cvBullet">Product & UX: Figma; Pixso UI/UX design; Canvas Poster design</div><div class="cvBullet">Video Edit: Adobe Premiere; Capcut</div><div class="cvBullet">Data: Python (data analysis, automation); SQL Basic; Tableau; Mysteel Database</div><div class="cvBullet">Tool: Microsoft Office Suite: advanced proficiency in PowerPoint and Excel (data visualization, pivot tables, formulas).</div><div><b>Language:</b> English, Mandarin.</div><div><b>Strengths:</b></div><div class="cvBullet">Strong project management skills; able to plan and execute tasks efficiently.</div><div class="cvBullet">Highly organized, able to prioritize and work independently in fast-paced environments.</div><div class="cvBullet">Excellent communication and interpersonal skills, both written and oral.</div><div class="cvBullet">Detail-oriented with a strong work ethic and problem-solving ability.</div><div><b>Interest:</b> Guitar, Badminton, Photography.</div>
</div></section>`
case 'beyond':return lifePage()
default:return project(h)
}}

function openIntern(){show(`<section class="internship" aria-label="Internship details">
<div class="kicker">Experience &nbsp; / &nbsp; 01</div>
<div class="line"><h2>Xianfeng Futures Co., Ltd.</h2><span>Shanghai, China</span></div>
<div class="line role"><strong>Project Department Intern</strong><span>Jun 2026 – Aug 2026</span></div>
<ul>
<li><b>Investor events.</b> I coordinated <b>2 investor education and promotional events</b>, from designing posters and producing videos to scheduling, setting up the venue and managing on-site logistics. The events drew <b>100+ participants</b> and generated <b>25+ inquiries</b> from prospective clients.</li>
<li><b>WeChat publishing.</b> I managed the company’s WeChat Channels and Official Account. I researched topics, wrote scripts and published <b>10+ videos and 25+ articles</b>. Our follower count grew by <b>8%</b> during my internship.</li>
<li><b>Futures research.</b> I used Mysteel and Excel to compare futures prices, trading volume and open interest with broader industry trends. Each week, I turned that research into <b>5 market updates and 1 futures report</b> for WeChat.</li>
<li><b>Audience analytics.</b> I built Tableau and Excel dashboards to track <b>6+ metrics</b>, including views, engagement, traffic sources, follower growth and audience retention. I used those trends to guide what we published next.</li>
</ul>
</section>`);detail.scrollTop=0}

const bakeryWork=[
[3,'Cream puffs','Puff U menu featuring raspberry, chocolate Oreo and matcha cranberry cream puffs'],
[4,'Cookie offer','Butter sandwich cookies sold by the box or as an add-on to a cream puff order'],


[2,'Xiaohongshu','Xiaohongshu post showing rows of cookies with freshly piped fillings and a caption for UBC students']
]
function openBakery(){
show(`<section class="internship bakery" aria-label="Homemade Bakery">
<div class="kicker">${stage.dataset.page==="entrepreneurship"?"Entrepreneurship &nbsp; / &nbsp; 01":"Experience &nbsp; / &nbsp; 02"}</div>
<div class="line"><h2>Homemade Bakery</h2><span>Vancouver, BC</span></div>
<div class="line role"><strong>Co-founder · Marketing &amp; Operations</strong><span>2025 – Present</span></div>
<p>I co-founded a home bakery with a friend during my first year at UBC. We sold mantou, cream puffs and sandwich cookies on campus. I managed our marketing and coordinated orders from the first post to pickup.</p>
<p><b>Social media.</b> I ran our Xiaohongshu account, pairing behind-the-scenes photos with captions and UBC hashtags to introduce new flavours to students on campus.</p>
<p><b>Design &amp; promotions.</b> I designed bilingual menus and posters for our monthly specials. For Puff U, I showed how customers could add a single sandwich cookie to a cream puff order without buying a full box.</p>
<p><b>Order fulfilment.</b> I tallied orders by flavour to plan each batch, then sorted and packed the boxes, checking each one against the customer’s order before pickup.</p>
<div class="line"><h3>Posters &amp; social media</h3><small>Select to enlarge ↗</small></div>
<div class="bworks">${bakeryWork.map(([n,title,alt],i)=>`<button onclick="viewBakery(${i})"><img src="${src('bakery'+n)}" alt="${alt}">${title}</button>`).join('')}</div>
<div class="mantou"><strong>MeowTou</strong><a href="https://chatgpt.com/library?file_id=libfile_fbf686c15588819194e6447bdc50e872&account_id=personal" target="_blank" rel="noopener noreferrer">Monthly special ↗</a><a href="https://chatgpt.com/library?file_id=libfile_22416618cb7481919e44f18498f0e148&account_id=personal" target="_blank" rel="noopener noreferrer">Mantou menu ↗</a><small>ChatGPT Library</small></div></section>`)
detail.scrollTop=0
}
let bakeryIndex=0,bakeryScroll=0
function viewBakery(i){
if(detail.querySelector('.bworks'))bakeryScroll=detail.scrollTop
bakeryIndex=(i+bakeryWork.length)%bakeryWork.length
const [n,title,alt]=bakeryWork[bakeryIndex]
show(`<section class="internship bviewer"><button onclick="backBakery()">← Homemade Bakery</button>
<div class="line"><button aria-label="Previous image" onclick="viewBakery(bakeryIndex-1)">←</button><strong>${bakeryIndex+1} / 3 · ${title}</strong><button aria-label="Next image" onclick="viewBakery(bakeryIndex+1)">→</button></div>
<button class="bzoom" aria-label="Toggle zoom" onclick="this.classList.toggle('zoomed')"><img alt="${alt}" src="${src('bakery'+n)}"></button></section>`)
detail.scrollTop=0
detail.querySelector('.bviewer button').focus()
}
function backBakery(){openBakery();detail.scrollTop=bakeryScroll;detail.querySelectorAll('.bworks button')[bakeryIndex].focus({preventScroll:true})}
detail.addEventListener('keydown',e=>{if(detail.querySelector('.bviewer')&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();e.stopPropagation();viewBakery(bakeryIndex+(e.key==='ArrowRight'?1:-1))}})

function openUniversity(){
show(`<section class="internship university" aria-labelledby="ubcTitle">
<div class="kicker">Experience &nbsp; / &nbsp; 03</div>
<div class="line"><h2 id="ubcTitle">University of British Columbia</h2><span>Vancouver, BC</span></div>
<div class="line school"><strong>Sauder School of Business</strong><span>Expected graduation · Jun 2029</span></div>
<p>Combined Major in Business and Computer Science</p>
<div class="courses"><b>Relevant coursework</b>
<ul><li>Business Communication</li><li>Principles of Economics</li><li>Computation, Programs, and Programming</li><li>Financial Accounting</li></ul></div>
<h3>Leadership Experience</h3>
<article>
<h4>Imprint – Disney Marketing Innovation Challenge</h4>
<div class="line assignment"><span>Team Leader &nbsp; · &nbsp; Case Competition</span><time datetime="2026-02">Feb 2026</time></div>
<ul>
<li>Led a team in developing a marketing proposal for Disney. I set milestones, assigned tasks and coordinated the team’s work to deliver the pitch on time.</li>
<li>Analysed audience behaviour and Disney’s brand equity to identify marketing challenges and assess which ideas would resonate with our target audience.</li>
<li>Led the final pitch, connecting our consumer research to the creative concept and explaining its business value for Disney.</li>
</ul></article>
<article>
<h4>PM Club – Heist Product Design Challenge</h4>
<div class="line assignment"><span>Team Leader &nbsp; · &nbsp; Case Competition</span><time datetime="2025-11">Nov 2025</time></div>
<ul>
<li>Led a cross-functional student team under a tight deadline, dividing responsibilities and coordinating research, design and pitch preparation.</li>
<li>Broke down the design problem into user needs, then used research findings and product prioritization frameworks to decide which features to build first.</li>
<li>Developed user personas and UI/UX designs from our research. In the final pitch, I walked through the user journey and showed how the design addressed key pain points.</li>
</ul></article></section>`)
detail.scrollTop=0
}

const moments=[
['Baking & Cooking',[[184,'Chocolate and raspberry cream puffs'],[186,'Golden choux shells, fresh from the oven'],[185,'A peek inside two cream puffs'],[180,'Chocolate and berry cream, freshly piped'],[181,'Trying different piping patterns'],[182,'Sandwich cookies, boxed and ready to share'],[183,'From my kitchen • egg tarts, soups and home-cooked dinners']]],
['Music',[]],
["Travel",[[192,"A window to the sea"],[193,"Maple leaves on the water"],[194,"Geese in the afternoon sun"],[191,"A bridge at golden hour"],[187,"Sunset through the branches"],[189,"Clouds above the skyline"],[188,"A façade lit up after dark"],[190,"Streetlights and a glowing dome"]]]
]
function lifePage(){
return heading(5,'Beyond Work',6,14)+img('09-olive',25,29,16,null,'transform:rotate(-73deg)')+img('09-ivy',-3,79,31,null,'transform:rotate(18deg)')+img('09-photographer',59,12,43,89,'pointer-events:none','Lucy holding a camera')+
moments.map(([name,list],i)=>'<button class="snap snap'+i+'" onclick="openMoment('+i+')" aria-label="'+name+'"><img alt="" src="'+src(i===1?'09-music':'moment'+list[0][0])+'"><span>'+name+'</span><small>'+(i===1?'▶ &nbsp; Guitar · 0:54':list.length+' photos &nbsp; ↗')+'</small></button>').join('')+img('09-arrow',17,88,9,null,'pointer-events:none')
}
let clipURL
function openMoment(i,n=0){
const [name,list]=moments[i]
if(i===1){
if(!clipURL){
const videoSrc='moment.mp4'
clipURL=videoSrc.startsWith('data:')?URL.createObjectURL(new Blob([Uint8Array.from(atob(videoSrc.split(',')[1]),c=>c.charCodeAt(0))],{type:'video/mp4'})):videoSrc
}
show('<div class="momentView"><h2>Music</h2><video controls playsinline preload="metadata" aria-label="Guitar practice"></video><p>Guitar practice</p></div>')
const v=inside.querySelector('video')
v.src=clipURL
detail.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load()},{once:true})
v.play().catch(()=>{})
return
}
let index=n
show('<div class="momentView"><h2>'+name+'</h2><img alt=""><div class="lifeNav"><button aria-label="Previous photo">←</button><span aria-live="polite"></span><button aria-label="Next photo">→</button></div><p></p></div>')
const panel=inside.querySelector('.momentView'),photo=panel.querySelector('img')
function move(d){
index=(index+d+list.length)%list.length
const [id,label]=list[index]
photo.src=src('moment'+id)
photo.alt=label
panel.querySelector('span').textContent=(index+1)+' / '+list.length
panel.querySelector('p').textContent=label
}
move(0)
panel.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>move(j?1:-1))
const keys=e=>{if(detail.open&&panel.isConnected&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}
document.addEventListener('keydown',keys)
detail.addEventListener('close',()=>document.removeEventListener('keydown',keys),{once:true})
let x
photo.ontouchstart=e=>x=e.touches[0].clientX
photo.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)move(d<0?1:-1)}
}

const experiences=[
 ['Internship','Xianfeng Futures Co., Ltd.','Project Department Intern','Jun – Aug 2026','futures','View details','openIntern'],
 ['Personal','Homemade Bakery','Co-founder · Marketing &amp; Operations','2025 – Present','bakery','View work','openBakery'],
 ['Education','UBC Sauder','Business + Computer Science (BUCS)','2025 – 2029','ubc','View details','openUniversity']
]
function personalEntries(){
 const entries=[
  ['Homemade Bakery','Co-founder · Marketing &amp; Operations','2025 – Present','View work','openBakery()'],
  ['Imprint – Disney Marketing Innovation Challenge','Team Leader · Case Competition','Feb 2026','View project',"caseNote('disney')"],
  ['PM Club – Heist Product Design Challenge','Team Leader · Case Competition','Nov 2025','View project',"caseNote('heist')"]
 ]
 return entries.map(([title,role,date,cta,action])=>'<button class="personalEntry" onclick="'+action+'"><strong>'+title+'</strong><time>'+date+'</time><small>'+role+'</small><em>'+cta+' ↗</em></button>').join('')
}
function experiencePage(){
 return img('07-baker',-.7,11,34,90,'','Lucy with a tray of cream puffs')+heading(3,'Experience',31,14)+img('Shared-line',70,18,19)+
 '<section class="expFolder"><div role="tablist" aria-label="Experience categories" onkeydown="experienceKeys(event)">'+
 experiences.map(([name],i)=>'<button role="tab" id="xpTab'+i+'" aria-selected="'+(!i)+'" aria-controls="xpPanel'+i+'" tabindex="'+(i?-1:0)+'" onclick="selectExperience('+i+')">'+name+' <span>Experience</span></button>').join('')+'</div>'+
 experiences.map(([,title,role,date,art,cta,action],i)=>'<div role="tabpanel" id="xpPanel'+i+'" aria-labelledby="xpTab'+i+'" '+(i?'hidden':'')+'>'+(i===1?personalEntries():'<button class="xpEntry" onclick="'+action+'()"><span class="xpArt">'+pic('07-'+art)+'</span><span><time>'+date+'</time><strong>'+title+'</strong><small>'+role+'</small><em>'+cta+' ↗</em></span></button>')+'</div>').join('')+'</section>'
}
function selectExperience(i){
 const tabs=stage.querySelectorAll('.expFolder [role=tab]')
 tabs.forEach((tab,j)=>{
  tab.setAttribute('aria-selected',j===i)
  tab.tabIndex=j===i?0:-1
  document.getElementById(tab.getAttribute('aria-controls')).hidden=j!==i
 })
 tabs[i].focus({preventScroll:true})
}
function experienceKeys(e){
 const i=Number(e.target.id.slice(-1)),n=experiences.length
 const next={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key]
 if(next!==undefined){e.stopPropagation();e.preventDefault();selectExperience(next)}
}

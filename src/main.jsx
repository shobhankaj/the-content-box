import React,{useState,useEffect}from'react';import{createRoot}from'react-dom/client';import{Menu,X,ArrowUpRight,ArrowRight,MessageCircle,ChevronDown}from'lucide-react';import gsap from'gsap';import{ScrollTrigger}from'gsap/ScrollTrigger';import'./styles.css';gsap.registerPlugin(ScrollTrigger);
const services=[['01','SOCIAL MEDIA MANAGEMENT','We run the account. You run the business.','📱'],['02','MEME MARKETING','Chronically online ideas. Strategically delivered.','🫠'],['03','REELS & SHORT-FORM VIDEO','Hooks, edits and stories people actually finish.','🎬'],['04','CONTENT STRATEGY','Less random posting. More main-character planning.','🧠'],['05','INFLUENCER COLLABS','The right creators. The right audience.','🤝'],['06','BRAND DESIGN & CREATIVES','A feed with a personality, not a template.','🎨']];
const concepts=[['MEME CAMPAIGN','MONDAY SURVIVAL MODE.','POV: your alarm has beef with you.','lime'],['REEL STRATEGY','NOT JUST COFFEE. A WHOLE PERSONALITY.','That one cafe you gatekeep.','pink'],['SOCIAL CAMPAIGN','TERMS & CONDITIONS APPLY TO YOUR EX.','This post is your sign to order.','blue']];
function App(){let[menu,setMenu]=useState(false),[workFilter,setWorkFilter]=useState('All'),[activeWork,setActiveWork]=useState(null);useEffect(()=>{let c=gsap.context(()=>{gsap.from('.hero-kicker,.hero h1,.hero-copy,.hero-actions',{y:28,opacity:0,duration:.8,stagger:.12});gsap.utils.toArray('.reveal').forEach(e=>gsap.from(e,{y:30,opacity:0,duration:.7,scrollTrigger:{trigger:e,start:'top 88%'}}));},document.body);return()=>c.revert()},[]);return <main><header><a className="logo" href="#home"><b>✳</b> <span>THE CONTENT<br/><strong>BOX.</strong></span></a><nav className={menu?'open':''}>{['Home','Work','Services','Meme lab','About','Contact'].map(x=><a href={'#'+x.toLowerCase().replace(' ','-')} onClick={()=>setMenu(false)}>{x}</a>)}</nav><a className="talk" href="#contact">LET'S TALK ↗</a><button className="hamb" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<section className="hero story-hero" id="home">
<div className="story-topline">YOUR BUSINESS HAS A STORY. LET'S MAKE EVERYONE WATCH.</div>
<div className="story-stage">
<div className="shop-scene">
<div className="shop-sign">SHARMA GENERAL STORE</div>
<div className="shop-awning"><i></i><i></i><i></i><i></i><i></i></div>
<div className="shop-window"><span>FRESH</span><span>DAILY</span><span>₹ BEST PRICE</span></div>
<div className="shop-owner" aria-label="Illustrated shop owner">
<svg viewBox="0 0 180 270" role="img" aria-hidden="true">
<ellipse cx="92" cy="258" rx="57" ry="8" fill="#171713" opacity=".18"/>
<path d="M38 143 Q42 116 89 114 Q139 115 145 151 L157 255 L26 255Z" fill="#f4f0e5" stroke="#171713" strokeWidth="6"/>
<path d="M53 151 L89 174 L128 151 L136 255 L43 255Z" fill="#ff8db5" stroke="#171713" strokeWidth="4"/>
<path d="M55 44 Q57 9 96 12 Q137 12 139 53 L133 94 Q127 127 95 130 Q61 123 52 91Z" fill="#bd8056" stroke="#171713" strokeWidth="6"/>
<path d="M50 58 Q40 11 90 6 Q138 4 145 45 L135 54 Q119 34 88 37 Q70 37 54 67Z" fill="#24201e" stroke="#171713" strokeWidth="5"/>
<path d="M72 76 L82 76 M111 76 L121 76" stroke="#171713" strokeWidth="7" strokeLinecap="round"/>
<path d="M83 101 Q97 91 111 101" stroke="#171713" strokeWidth="5" fill="none" strokeLinecap="round"/>
<path d="M70 96 Q92 111 120 95" stroke="#24201e" strokeWidth="7" fill="none" strokeLinecap="round"/>
<path d="M32 153 Q9 164 13 203 L37 215" fill="none" stroke="#bd8056" strokeWidth="17" strokeLinecap="round"/>
<path d="M142 154 Q164 165 159 200 L146 210" fill="none" stroke="#bd8056" strokeWidth="17" strokeLinecap="round"/>
<text x="91" y="207" textAnchor="middle" fontSize="15" fontWeight="900" fill="#171713">SHOP</text>
</svg></div>
<div className="shop-counter"></div>
<div className="shop-crate crate-one">🥫</div><div className="shop-crate crate-two">🥤</div>
</div>
<div className="story-dialogue">
<div className="dialogue dialogue-one"><small>SHOP OWNER</small><b>"Bhai, business toh achha chal raha hai... par bikri nahi badh rahi."</b></div>
<div className="dialogue dialogue-two"><small>FRIEND</small><b>"Bikna chahte ho toh dikhna padega!"</b></div>
<div className="dialogue dialogue-three"><small>SHOP OWNER</small><b>"Par kaise? 🤔"</b></div>
<div className="dialogue dialogue-four"><small>FRIEND</small><b>"Bhai, mere paas <strong>THE CONTENT BOX</strong> hai na! 😎"</b></div>
<div className="dialogue dialogue-five"><small>THE TRANSFORMATION</small><b>"Achha, ye kya karta hai bhai?"</b></div>
</div>
<div className="friend-character" aria-label="Illustrated Content Box creative">
<svg viewBox="0 0 180 270" role="img" aria-hidden="true">
<ellipse cx="90" cy="260" rx="58" ry="8" fill="#171713" opacity=".2"/>
<path d="M36 145 Q43 115 90 115 Q139 115 146 151 L157 255 L23 255Z" fill="#ff8db5" stroke="#171713" strokeWidth="6"/>
<path d="M50 154 L90 180 L130 154 L137 255 L42 255Z" fill="#d5f45b" stroke="#171713" strokeWidth="4"/>
<path d="M51 45 Q53 8 94 10 Q138 10 140 54 L133 97 Q125 127 93 130 Q59 124 51 92Z" fill="#bd8056" stroke="#171713" strokeWidth="6"/>
<path d="M49 57 Q38 5 94 5 Q145 4 146 51 L134 55 Q117 30 91 34 Q66 34 54 67Z" fill="#171713" stroke="#171713" strokeWidth="5"/>
<rect x="59" y="66" width="31" height="16" rx="5" fill="#171713"/><rect x="103" y="66" width="31" height="16" rx="5" fill="#171713"/><path d="M90 73 L103 73" stroke="#171713" strokeWidth="5"/>
<path d="M79 102 Q94 116 111 101" stroke="#171713" strokeWidth="5" fill="none" strokeLinecap="round"/>
<path d="M35 156 Q7 163 12 200 L37 212" fill="none" stroke="#bd8056" strokeWidth="17" strokeLinecap="round"/>
<path d="M145 153 Q163 137 159 111" fill="none" stroke="#bd8056" strokeWidth="17" strokeLinecap="round"/>
<path d="M151 111 L157 91 L166 106 L174 89 L175 119" fill="none" stroke="#bd8056" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
<text x="90" y="211" textAnchor="middle" fontSize="25" fontWeight="1000" fill="#171713">TCB</text>
</svg></div>
<div className="content-burst">
<div className="mini-card reel-card"><small>REEL EDIT</small><b>🎬</b><strong>STOP THE SCROLL</strong></div>
<div className="mini-card meme-card"><small>MEME DROP</small><b>😂</b><strong>RELATABLE = SHAREABLE</strong></div>
<div className="mini-card growth-card"><small>BRAND GROWTH</small><b>↗ 240%</b><strong>MORE EYES ON YOU</strong></div>
<div className="mini-card shoot-card"><small>ON SET</small><b>📸</b><strong>LIGHTS. CAMERA. SALES.</strong></div>
</div>
<div className="brand-reveal"><small>YOUR DIGITAL GROWTH PARTNER</small><h1>THE CONTENT<br/><em>BOX.</em></h1><p>LOCAL KO GLOBAL BANATA HAI. 🌍</p><a className="reveal-cta" href="#contact">LET'S GROW YOUR BRAND <ArrowUpRight/></a></div>
</div>
<div className="hero-bottom"><p className="hero-copy">Tum business sambhalo. Digital duniya hum sambhal lenge.</p><div className="hero-actions"><a className="button" href="#work">SEE THE CHAOS <ArrowUpRight/></a><a href="#services">WHAT WE DO ↓</a></div></div>
<small className="scroll">SCROLL TO GET THE LORE ↓</small>
</section>
<div className="ticker">MEMES THAT SELL ✳ REELS THAT SLAP ✳ STRATEGY THAT HITS ✳ MEMES THAT SELL ✳ REELS THAT SLAP ✳</div>
<section className="manifesto"><small className="label">01 / THE PLOT</small><div className="two"><h2>THE INTERNET<br/>IS LOUD.<br/><em>YOUR BRAND<br/>SHOULD BE TOO.</em></h2><div className="aside"><div className="speech">“Can we go viral?”<br/><b>Bestie, we can do better.</b></div><p>Posting for the sake of posting? That's so 2019. We mix internet culture, creative thinking and actual strategy to make people stop scrolling—and start caring about your brand.</p><a href="#about">GET TO KNOW US ↗</a></div></div><div className="manifesto-foot">GOOD CONTENT GETS ATTENTION. <span>GREAT CONTENT GETS REMEMBERED. ↗</span></div></section>
<section className="work" id="work"><small className="label">02 / RECEIPTS</small><div className="work-title"><h2>THE<br/><em>GOOD STUFF.</em></h2><p>Ideas with a pulse.<br/>Content with a purpose.</p></div><div className="cards">{concepts.map((c,i)=><article className="reveal"><small>{c[0]}　　0{i+1}/03</small><div className={'poster '+c[3]}><span>THE CONTENT BOX ✳</span><h3>{c[1]}</h3><b>{c[2]}</b><i>TCB™</i></div><h4>{['The Monday Survival Kit','Main Character Energy','Chronically Online'][i]}</h4><p>Original concept campaign · Creative direction</p></article>)}</div><p className="disclaimer">Demo concepts shown as creative direction examples. Replace with published client work as your portfolio grows.</p></section>
<section className="services" id="services"><small className="label">03 / THE SKILL SET</small><div className="work-title"><h2>WE DO<br/><em>THE MOST.</em></h2><p>Your online presence called.<br/>It wants a glow-up.</p></div><div className="service-list">{services.map(s=><div className="service reveal"><span>{s[0]}</span><b>{s[3]}</b><div><h3>{s[1]}</h3><p>{s[2]}</p></div><ArrowUpRight/></div>)}</div></section>
<section className="work-gallery" id="work">
<div className="gallery-head"><small className="label">01 / THE PORTFOLIO</small><div className="gallery-heading"><h2>THE <em>WORK.</em></h2><p>Tap any reel to watch it full-screen.<br/>Filter by the kind of magic you need.</p></div></div>
<div className="work-filters">{['All','Creative Reels','Drone Shoots','CGI Ads','Influencer Marketing','Brand Campaigns'].map(f=><button className={workFilter===f?'selected':''} onClick={()=>setWorkFilter(f)}>{f} <span>{f==='All'?'06':f==='Creative Reels'?'02':f==='Drone Shoots'?'01':f==='CGI Ads'?'01':f==='Influencer Marketing'?'01':'01'}</span></button>)}</div>
<div className="work-grid">
{[{cat:'Creative Reels',name:'The Local Favourite',desc:'A local business, main-character energy.',visual:'local',tag:'CREATIVE REELS',emoji:'🎬',url:'https://www.instagram.com/reel/'},{cat:'Drone Shoots',name:'A Different Point of View',desc:'Big views. Bigger brand energy.',visual:'drone',tag:'DRONE SHOOTS',emoji:'🚁',url:'https://www.youtube.com/'},{cat:'CGI Ads',name:'Make Them Look Twice',desc:'Scroll-stopping visual storytelling.',visual:'cgi',tag:'CGI ADS',emoji:'✨',url:'https://www.youtube.com/'},{cat:'Influencer Marketing',name:'The Creator Connect',desc:'The right face for the right story.',visual:'creator',tag:'INFLUENCER MARKETING',emoji:'🤳',url:'https://www.instagram.com/'},{cat:'Creative Reels',name:'POV: Your Brand Gets Noticed',desc:'Relatable content, made shareable.',visual:'meme',tag:'CREATIVE REELS',emoji:'😂',url:'https://www.instagram.com/reel/'},{cat:'Brand Campaigns',name:'Local Se Global',desc:'A campaign built to travel further.',visual:'campaign',tag:'BRAND CAMPAIGN',emoji:'🌍',url:'https://www.youtube.com/'}].filter(w=>workFilter==='All'||w.cat===workFilter).map((w,i)=><button className="work-card" onClick={()=>setActiveWork(w)}><div className={'work-thumb '+w.visual}><span className="thumb-tag">{w.tag}</span><b className="thumb-emoji">{w.emoji}</b><strong>{w.name}</strong><span className="thumb-play">▶</span><small>THE CONTENT BOX ✳</small></div><div className="work-card-info"><div><h3>{w.name}</h3><p>{w.desc}</p></div><span>↗</span></div></button>)}
</div>
<div className="gallery-bottom"><span>MORE GOOD STUFF COMING SOON.</span><a href="#contact">GOT A PROJECT? LET'S TALK ↗</a></div>
</section>
{activeWork&&<div className="work-modal" onClick={()=>setActiveWork(null)}><div className="modal-inner" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActiveWork(null)}>✕</button><div className={'modal-art '+activeWork.visual}><span>{activeWork.emoji}</span><h2>{activeWork.name}</h2><p>{activeWork.desc}</p><small>THE CONTENT BOX · {activeWork.tag}</small></div><p className="modal-note">Portfolio concept preview. Replace this creative mock-up with your published reel when ready.</p><a className="button" href="#contact" onClick={()=>setActiveWork(null)}>CREATE SOMETHING LIKE THIS <ArrowUpRight/></a></div></div>}<section className="lab" id="meme-lab"><small className="label">05 / THE MEME LAB</small><div className="work-title"><h2>VERY ONLINE.<br/><em>VERY ON BRAND.</em></h2><p>We speak fluent trend.<br/>But we don't chase every trend.</p></div><div className="memes"><div className="meme m1"><small>WHEN THE CLIENT SAYS</small><h3>"MAKE IT<br/>GO VIRAL."</h3><b>🫡</b><strong>NO PRESSURE THO.</strong></div><div className="meme m2"><small>CONTENT STRATEGY</small><b>🧠</b><h3>IT'S GIVING<br/>PLANNED.</h3><strong>NOT POST AND PRAY.</strong></div><div className="meme m3"><small>THE ALGORITHM</small><h3>WE HAVE A<br/>COMPLICATED<br/>RELATIONSHIP.</h3><b>💅</b><strong>IT'S NOT YOU. IT'S THE REACH.</strong></div></div><p className="disclaimer">Original demo meme concepts—not copied viral templates. We create brand-specific humour.</p></section>
<section className="about" id="about"><div><small className="label">05 / WHO'S BEHIND THIS</small><h2>A LITTLE<br/>UNHINGED.<br/><em>A LOT<br/>STRATEGIC.</em></h2></div><div className="about-copy"><div className="sticker">ONLINE BUT<br/>MAKE IT<br/>PROFESSIONAL.</div><p className="big">We're The Content Box—a social media creative studio for brands that refuse to blend in.</p><p>We believe the best marketing feels less like an ad and more like something your audience wants to send to the group chat. That's the sweet spot: culture-first creativity backed by a clear strategy.</p><b>✳ CULTURE FIRST　 ✳ IDEAS ALWAYS　 ✳ NO BORING</b></div></section>
<section className="contact" id="contact"><small className="label">06 / YOUR TURN</small><div className="contact-main"><p>GOT A BRAND THAT NEEDS A PERSONALITY?</p><h2>LET'S MAKE<br/><em>SOME NOISE.</em></h2><p className="contact-intro">Got an idea, a business, or a brand that deserves more attention? Let's talk.</p><div className="contact-details"><div className="contact-detail"><small>CALL US</small><a href="tel:+917480921108">+91 74809 21108</a><a href="tel:+918084469997">+91 80844 69997</a></div><div className="contact-detail"><small>WHATSAPP</small><a href="https://wa.me/917480921108" target="_blank" rel="noreferrer">+91 74809 21108 ↗</a><a href="https://wa.me/918084469997" target="_blank" rel="noreferrer">+91 80844 69997 ↗</a></div><div className="contact-detail"><small>EMAIL</small><a href="mailto:thecontentbox@gmail.com">thecontentbox@gmail.com ↗</a></div></div><a href="mailto:thecontentbox@gmail.com" className="button">SLIDE INTO OUR INBOX <ArrowUpRight/></a></div><div className="foot">THE CONTENT BOX © 2026 <span>LOCAL KO GLOBAL BANATA HAI.</span><span>INDIA · EVERYWHERE ONLINE</span></div></section><footer><a className="logo" href="#home">✳ THE CONTENT BOX.</a><div className="footer-contacts"><a href="tel:+917480921108">+91 74809 21108</a><a href="tel:+918084469997">+91 80844 69997</a><a href="mailto:thecontentbox@gmail.com">thecontentbox@gmail.com</a></div><span>MADE FOR THE SCROLL GENERATION.</span><a href="#home">BACK TO TOP ↑</a></footer><a className="whatsapp" href="https://wa.me/?text=Hi%20The%20Content%20Box%2C%20let%27s%20discuss%20a%20project"><MessageCircle/></a></main>}
createRoot(document.getElementById('root')).render(<App/>);

import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import {stages,workshops,email} from './content'
import {field} from './motion/field'
import './style.css'
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const style=(i:number)=>({'--i':i} as React.CSSProperties)
function Dots({n=5}){return <span className="dots">{range(n).map(i=><i key={i} style={style(i)}/>)}</span>}
function Title({text}:{text:string}){return <span aria-label={text} className="letters">{[...text].map((c,i)=><span aria-hidden key={i} style={style(i)}>{c===' '?'\u00a0':c}</span>)}</span>}
function Hero(){return <section id="home" data-ground="0"><h1><Title text="Creative"/><Title text="Flow"/></h1><div className="fan">{stages.map(([name,sub],i)=><div className="slot" style={style(i)} key={name}><div className="deal"><a href={'#'+name} className="glass card">
<span className="eye"><svg viewBox="0 0 32 32"><path d="M2 16Q16 -3 30 16Q16 35 2 16Z" fill="none" stroke="white" strokeWidth="1.7"/><circle cx="16" cy="16" r="4.5" fill="white"/></svg></span>
<strong>{name}</strong><small>{sub}</small>
<svg className="art" viewBox="0 0 300 168" fill="none" stroke="#ffb25b" strokeWidth=".85">{range(24).map(j=><ellipse key={j} cx={150+(i===0?j*4-46:0)} cy={104+(i===1?j*3-33:0)} rx={i===3?110-j*3:102} ry={i===2?22:54} transform={'rotate('+([-45,0,0,18,-18][i]+j*[0,1,7.5,3,-3][i])+' 150 104)'}/>)}</svg>
</a></div></div>)}</div><div className="bottom"><p>Workshops that take your team through all five stages — and back again.</p><a className="corners" href="#process">See the process　↓</a></div></section>}
function Process(){
const [hover,H]=useState(-1),[pin,P]=useState(-1),a=pin>=0?pin:hover
useEffect(()=>{const close=()=>{P(-1);H(-1)},key=(e:KeyboardEvent)=>{if(e.key==='Escape')close()};document.addEventListener('click',close);document.addEventListener('keydown',key);return()=>{document.removeEventListener('click',close);document.removeEventListener('keydown',key)}},[])
const xs=[100,280,500,720,900],rs=[138,216,354,216,138],arc=(i:number)=>'L'+(xs[i]-76)+' 300 a76 '+rs[i]+' 0 0 '+(i%2?0:1)+' 152 0 '
return <section id="process" data-ground="1"><h2>Process</h2><div className="diagram" onMouseLeave={()=>H(-1)}>
<svg viewBox="0 0 1000 600" preserveAspectRatio="none"><defs><linearGradient id="fire"><stop stopColor="#ff7100"/><stop offset=".45" stopColor="#ffb300"/><stop offset=".75" stopColor="#fff4d6"/><stop offset="1" stopColor="#ff740055"/></linearGradient></defs><path d="M0 300H1000" stroke="#fff8" strokeDasharray="1 5"/>
{xs.map((x,i)=><g key={x} opacity={a<0||i===a?1:.35}><ellipse cx={x} cy="300" rx="76" ry={rs[i]} fill="none" stroke="#fff6" strokeDasharray="1 4"/><path className="arc" style={style(i)} pathLength="1" d={'M'+arc(i).slice(1)+(i===2?'a76 354 0 0 1 -152 0':'')} stroke="url(#fire)" strokeWidth={i===a?7:5} fill="none"/>{[-76,76].map(v=><circle key={v} cx={x+v} cy="300" r="4" fill="white"/>)}</g>)}
<circle className="spark" r="5" fill="white"><animateMotion dur="9s" repeatCount="indefinite" path={'M0 300 '+xs.map((_,i)=>arc(i)).join('')+'H1000'}/></circle></svg>
{stages.map(([name,sub],i)=><button key={name} style={{left:xs[i]/10+'%',height:Math.min(82,rs[i]/3)+'%'}} onMouseEnter={()=>H(i)} onFocus={()=>H(i)} onBlur={()=>H(-1)} onClick={e=>{e.stopPropagation();P(pin===i?-1:i);H(-1)}} aria-expanded={a===i}><b>{i+1}</b><strong>{name}</strong><small>({sub})</small></button>)}</div>
{a>=0&&<aside role="dialog" aria-label={stages[a][0]} className="glass" style={{left:xs[a]>480?'12%':'56%'}} onClick={e=>e.stopPropagation()}>{['What happens','Typical length','Try this'].map((s,j)=><div key={s}><b>{s}</b>{stages[a][3+j]}</div>)}</aside>}</section>}
function Demo({i}:{i:number}){return <div className={'glass demo d'+i}>{[
<div className="board">{['Aa','','✳','','Ff','◒','◯','','5'].map((c,j)=><b key={j} style={style(j)}>{c}</b>)}</div>,
<><div className="orb"/><div>Time away<h3><span className="count" data-end="24">24</span>:00 h</h3></div>{range(40).map(j=><i key={j} style={{left:10+j*37%80+'%',animationDelay:-j*.73+'s'}}/>)}</>,
<><div className="rays"/><Title text="Aha."/></>,
['A','B','C'].map((s,j)=><div key={s} className="idea"><h3>{s}</h3>{['Fit','Feasibility','Originality'].map((label,k)=>{let n=[[62,80,48],[84,72,88],[55,90,40]][j][k];return <div key={label}>{label} <span className="count" data-end={n}>{n}</span><b style={{width:n+'%',...style(j*3+k)}}/></div>})}{j===1&&<em>Chosen</em>}</div>),
<div className="export"><svg viewBox="0 0 200 160">{range(5).map(j=><path key={j} transform={'rotate('+j*72+' 100 80)'} d="M100 80 Q55 15 100 6 Q145 15 100 80" stroke="orange" pathLength="1"/>)}</svg>Export　<span className="count" data-end="100">100</span>%<b/></div>
][i]}</div>}
function Contact({choice}:{choice:string}){
const [done,D]=useState(false)
return <section id="contact" data-ground="4"><h2><Title text="Find your flow."/></h2><form key={choice} onChange={()=>D(false)} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);location.href='mailto:'+email+'?subject=Fivefold%20workshop&body='+encodeURIComponent([...f].map(([k,v])=>k+' — '+v).join('\n'));D(true)}}>
{['Name','Email'].map(n=><label key={n}>{n}<input name={n} required pattern={n==='Name'?'.*\\S.*':undefined} type={n==='Email'?'email':'text'}/></label>)}
<fieldset><legend>Team size</legend>{['1–5','6–20','21–50','50+'].map(s=><label key={s}><input required type="radio" name="Team size" value={s}/>{s}</label>)}</fieldset><label>Message<textarea required name="Message" defaultValue={choice?'I’d like to discuss the '+choice+'.':''}/></label><button className="pill">Book a session ↗</button>{done&&<p role="status"><Dots/> Thank you — your email app is ready with your message.</p>}</form></section>}
function App(){
const [menu,M]=useState(false),[choice,C]=useState('')
useEffect(()=>{
const stop=field(),observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
target.classList.toggle('live',isIntersecting)
if(!isIntersecting||target.classList.contains('show'))return
target.classList.add('show')
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)target.querySelectorAll<HTMLElement>('.count').forEach(el=>{const end=Number(el.dataset.end);range(end+1).forEach(n=>setTimeout(()=>el.textContent=String(n).padStart(2,'0'),n*1600/end))})
}),{rootMargin:'0px 0px -24%'})
document.querySelectorAll('section,footer').forEach(el=>observer.observe(el))
const key=(e:KeyboardEvent)=>{if(e.key==='Escape')M(false)}
window.addEventListener('keydown',key)
return ()=>{stop();observer.disconnect();window.removeEventListener('keydown',key)}
},[])
const links=['Process','Stages','Workshops','Contact'].map(s=><a key={s} href={'#'+(s==='Stages'?'Preparation':s.toLowerCase())}>{s}</a>)
return <>{createPortal(<><canvas/><div className="grain"/><div className="cursor"/><header onClick={e=>{if((e.target as Element).closest('a'))M(false)}}><a href="#home">Fivefold <Dots/></a><nav className={menu?'open':''}>{links}</nav><a className="pill" href="#contact" onClick={()=>C('')}>Book a session　↗</a><button className="burger" aria-expanded={menu} aria-label="Menu" onClick={()=>M(!menu)}>{menu?'×':'☰'}</button></header></>,document.body)}
<main><Hero/><Process/>{stages.map(([name,sub,line,desc],i)=><section className="chapter" key={name} id={name} data-ground={i+2}><article><div className="number">0<span className="count" data-end={i+1}>{i+1}</span></div><h2><Title text={name}/></h2><small>{sub}</small><h3>{line}</h3><p>{desc}</p></article><Demo i={i}/></section>)}
<section id="workshops" data-ground="1"><h2>Pick your pace</h2><div className="offers">{workshops.map(([name,time,...items],i)=><article className="glass" key={name} style={style(i)}><Dots n={i?5:3}/><h3>{name}</h3><small>{time}</small>{items.map(s=><p key={s}>✓　{s}</p>)}<a className="pill" href="#contact" onClick={()=>C(name)}>Book a discovery call　↗</a></article>)}</div></section><Contact choice={choice}/></main><footer data-ground="4"><Title text="FIVEFOLD"/><Dots/>{links}</footer></>}
createRoot(document.getElementById('root')!).render(<App/>)

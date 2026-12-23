import {gsap} from 'gsap'
import {ScrollTrigger,SplitText,DrawSVGPlugin,MotionPathPlugin,MorphSVGPlugin,CustomEase,Flip,ScrambleTextPlugin} from 'gsap/all'
import {useGSAP} from '@gsap/react'
import Lenis from 'lenis'
import {SpringValue} from '@react-spring/web'
gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText,DrawSVGPlugin,MotionPathPlugin,MorphSVGPlugin,CustomEase,Flip,ScrambleTextPlugin)
Object.entries({entrance:'0.2,0,0,1',glide:'0.25,1,0.5,1',text:'0.16,1,0.3,1',wipe:'0.77,0,0.175,1',rule:'0.85,0,0.15,1'}).forEach(([k,v])=>CustomEase.create(k,v))
export function clock(frame:Function){
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const lenis=new Lenis({lerp:.075,wheelMultiplier:.9,smoothWheel:true,syncTouch:false})
lenis.on('scroll',ScrollTrigger.update)
gsap.ticker.lagSmoothing(0)
const tick=(t:number)=>{if(!reduced.matches)lenis.raf(t*1000);frame(performance.now())}
gsap.ticker.add(tick)
const click=(e:MouseEvent)=>{const a=(e.target as Element).closest('a');if(a?.hash&&!reduced.matches){e.preventDefault();lenis.scrollTo(a.hash,{duration:1.2,offset:-68})}}
document.addEventListener('click',click)
document.fonts.ready.then(()=>ScrollTrigger.refresh())
const springs=Array.from(document.querySelectorAll<HTMLElement>('.deal'),(el,i)=>{
const s=new SpringValue(0)
if(!reduced.matches){el.style.animation='none';el.style.transform='translateY(120px) scale(.82)';s.start({to:1,delay:600+140*i,config:{tension:190,friction:24},onChange:({value:v})=>el.style.transform='translateY('+120*(1-v)+'px) scale('+(.82+.18*v)+') rotate('+(.8*(1-v)*[14,-8,0,9,-11][i])+'deg)'})}
return s})
return ()=>{springs.forEach(s=>s.stop());document.removeEventListener('click',click);lenis.destroy();gsap.ticker.remove(tick)}
}

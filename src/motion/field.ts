import {clock} from 'motion-clock'
export function field(){
const c=document.querySelector('canvas')!,g=c.getContext('webgl'),p=g?.createProgram()
if(g&&p){
function shader(type:number,src:string){const s=g!.createShader(type)!;g!.shaderSource(s,src);g!.compileShader(s);if(!g!.getShaderParameter(s,g!.COMPILE_STATUS))throw Error(g!.getShaderInfoLog(s)!);g!.attachShader(p!,s);g!.deleteShader(s)}
shader(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')
shader(g.FRAGMENT_SHADER,`precision highp float;
uniform vec2 size,m,wake;uniform float t,uW[7],scroll,light;
float hash(vec2 a){return fract(sin(dot(a,vec2(41.31,289.1)))*43758.54);}
float noise(vec2 a){vec2 b=floor(a),d=fract(a);d=d*d*(3.-2.*d);return mix(mix(hash(b),hash(b+vec2(1,0)),d.x),mix(hash(b+vec2(0,1)),hash(b+1.),d.x),d.y);}
float fbm(vec2 a){return noise(a)*.57+noise(a*2.1)*.28+noise(a*4.4)*.15;}
float pool(vec2 a,vec2 b,float k){return exp(-k*dot(a-b,a-b));}
void main(){
vec2 v=gl_FragCoord.xy/size,uv=v+wake*pool(v,m,6.)+vec2(0.,scroll*.15);
float q=fbm(uv*1.4+t*.04),r=fbm(uv*1.4+q*1.6-t*.03),f=fbm(uv*1.4+r*1.2);
vec2 a=vec2(.5,.22)+.09*vec2(sin(t*.21),sin(t*.16)),b=vec2(.12,.47)+.13*vec2(sin(t*.23),cos(t*.18)),d=vec2(.9,.52)+.12*vec2(cos(t*.17),sin(t*.27));
float h=min(distance(m,a),min(distance(m,b),distance(m,d)));
if(h==distance(m,a))a+=.08*normalize(m-a+.0001);else if(h==distance(m,b))b+=.08*normalize(m-b+.0001);else d+=.08*normalize(m-d+.0001);
float x=pool(uv,a,12.),y=pool(uv,b,10.)+pool(uv,d,11.);
float z=(.54*f+.67*y+.87*x+.14-v.y*.48)*(uW[0]+.46*uW[2]+.19*uW[3]+1.27*uW[4]+.85*uW[5]+1.12*uW[6])+uW[1]*abs(v.x-.5)*1.4;
vec3 col=mix(vec3(.027,.008,.012),vec3(.227,.024,.02),smoothstep(.04,.4,z));
col=mix(col,vec3(.48,.04,.03),smoothstep(.4,.67,z));col=mix(col,vec3(.77,.078,.055),smoothstep(.67,.92,z));col=mix(col,vec3(1,.164,.07),smoothstep(.92,1.16,z));col+=vec3(.4,.32,.01)*x*x*light*(uW[0]+uW[4]+uW[6]);
gl_FragColor=vec4(col*(1.-.5*dot(v-.5,v-.5))+(hash(gl_FragCoord.xy)-hash(-gl_FragCoord.xy+7.))*1.2/255.,1.);
}`)
g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)}
const sections=[...document.querySelectorAll<HTMLElement>('section,footer')],rm=matchMedia('(prefers-reduced-motion:reduce)'),W=[1,0,0,0,0,0,0],vel=W.map(()=>0)
let x=.5,y=.5,l=x,k=y,b=x,d=y,t=0,last=0,old=-1
const move=(e:PointerEvent)=>{x=e.clientX/innerWidth;y=1-e.clientY/innerHeight}
window.addEventListener('pointermove',move)
const stop=clock((now:number)=>{
const phone=innerWidth<768
if(document.hidden||now-last< (phone?33:matchMedia('(pointer:coarse)').matches?22:0))return
const dt=Math.min(.05,Math.max(.0042,(now-last)/1000));last=now
let active=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight/2).pop()||sections[0],i=Number(active.dataset.ground)
const ratio=phone?.5:.7,width=Math.floor(innerWidth*ratio),height=Math.floor(innerHeight*ratio)
if(c.width!==width||c.height!==height){c.width=width;c.height=height;old=-1;g?.viewport(0,0,width,height)}
if(rm.matches&&old===i)return
old=i;t+=dt
l+=(x-l)*.105;k+=(y-k)*.105;b+=(x-b)*.043;d+=(y-d)*.043
const root=document.documentElement.style
root.setProperty('--x',String(2*l-1));root.setProperty('--y',String(1-2*k));root.setProperty('--scroll',String(Math.min(1,scrollY/innerHeight)))
if(!g||!p)return
W.forEach((v,j)=>{const target=+(i===j);vel[j]+=dt*(90*(target-v)-26*vel[j]);W[j]=rm.matches?target:v+dt*vel[j]})
const u=(n:string)=>g.getUniformLocation(p,n)
g.uniform1fv(u('uW'),W);g.uniform2f(u('size'),width,height);g.uniform2f(u('m'),l,k);g.uniform2f(u('wake'),l-b,k-d);g.uniform1f(u('t'),t);g.uniform1f(u('scroll'),Math.min(1,scrollY/innerHeight));g.uniform1f(u('light'),active.id==='contact'?.6:Math.min(1,.6+t/3));g.drawArrays(g.TRIANGLES,0,3)
})
return ()=>{stop();window.removeEventListener('pointermove',move);if(p)g?.deleteProgram(p)}
}

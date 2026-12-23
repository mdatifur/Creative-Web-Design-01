export function clock(frame:Function){let id=0;function tick(t:number){frame(t);id=requestAnimationFrame(tick)}id=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(id)}

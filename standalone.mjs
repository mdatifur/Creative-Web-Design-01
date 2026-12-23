import fs from 'node:fs'
const read=p=>fs.readFileSync('dist/'+p,'utf8')
const html=read('index.html').replace(/<link [^>]*href="\.\/(assets\/[^"]+css)"[^>]*>/,(_,p)=>'<style>'+read(p)+'</style>').replace(/<script [^>]*src="\.\/(assets\/[^"]+js)"[^>]*><\/script>/,(_,p)=>'<script type="module">'+read(p).replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('Fivefold.html',html)

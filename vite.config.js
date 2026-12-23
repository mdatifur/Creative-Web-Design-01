import {existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
export default {base:'./',resolve:{alias:{'motion-clock':fileURLToPath(new URL(existsSync('node_modules/gsap')?'./src/motion/gsap.ts':'./src/motion/native.ts',import.meta.url))}}}

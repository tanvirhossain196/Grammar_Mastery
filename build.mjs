import {cpSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
const version=randomUUID()
mkdirSync('dist',{recursive:true})
for(const name of ['js','css','source','book','manual','words40.pdf','grammar.pdf','normal.pdf','bangla.pdf','app.webmanifest','covers.png','logo.svg','icon192.png','icon512.png'])cpSync(name,'dist/'+name,{recursive:true})
writeFileSync('dist/index.html',readFileSync('index.html','utf8').replace('content="studio16"','content="'+version+'"').replace(/((?:js|css)\/[\w.-]+\.(?:js|css))"/g,'$1?v='+version+'"'))

import{readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync}from'fs';
const enc=s=>s.replace(/(.)\1*/g,m=>m.length+m[0]);
const solve=d=>{const l=d.trim().split(/\n/);return l.slice(1,1+ +l[0]).map(enc).join('\n')+'\n'};
if(existsSync('/input')){mkdirSync('/output',{recursive:true});for(const f of readdirSync('/input'))if(f.endsWith('.in'))writeFileSync('/output/'+f.slice(0,-3)+'.out',solve(readFileSync('/input/'+f,'utf8')))}

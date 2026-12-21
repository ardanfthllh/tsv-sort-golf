f=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
f.mkdirSync(O,{recursive:!0})
n=f.readdirSync(I)[0]
k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
a=(''+f.readFileSync(I+'/'+n)).split('\n')
a.pop()
a.sort((x,y)=>(k(x)>k(y))-(k(x)<k(y)))
f.writeFileSync(O+'/'+n.slice(0,-2)+'out',a.join('\n')+'\n')
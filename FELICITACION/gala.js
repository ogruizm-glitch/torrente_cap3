'use strict'
const get=id=>document.getElementById(id)
const root=get('gala'), film=get('film'), spots=get('spots')
const head=get('headZones'), body=get('bodyZones')
// Tiempo, desplazamiento horizontal y vertical de cabeza, giro, centro y escala del torso.
const poses=[
 [0,0,0,0,0,1],[.5,0,0,0,0,1],[1.5,2,2,23,0,1],[2.5,1,2,22,-1,1],
 [3.5,2,1,0,0,1],[4.5,1,0,0,-1,1],[5.5,0,0,0,-2,.94],
 [6.5,0,0,0,-1,.76],[7.5,0,0,0,-1,.76],[8.5,0,0,0,-1,1],[9.5,0,0,0,0,1],[11,0,0,0,0,1]
]
function track(){
 if(current!==1)return
 const t=film.currentTime
 const i=poses.findIndex(row=>row[0]>t)
 if(i>0){
  const a=poses[i-1],b=poses[i],f=(t-a[0])/(b[0]-a[0])
  const [,x,y,r,c,w]=a.map((v,k)=>v+(b[k]-v)*f)
  head.style.transform='translate('+x*100/18+'%,'+y*100/46+'%) rotate('+r+'deg)'
  body.style.transform='translateX('+c*100/38+'%) scaleX('+w+')'
 }
}
film.ontimeupdate=track
let current=-1, ticket=0, timer, reacted=false
function hints(on){
 spots.classList.toggle('show',on)
 get('hint').setAttribute('aria-pressed',String(on))
}
function show(mode){
 root.dataset.mode=mode
 clearTimeout(timer)
 get('notice').hidden=get('resume').hidden=true
 get('welcome').hidden=mode!=='cover'
 get('actions').hidden=get('hint').hidden=mode!=='idle'
 spots.hidden=mode!=='idle'&&mode!=='reaction'
 get('skip').hidden=mode!=='intro'&&mode!=='reaction'
 get('mute').hidden=mode==='cover'
 hints(false)
 if(mode==='idle'&&!reacted){
  get('notice').textContent='Pincha a Selene con  ratón y verás como se queja !!'
  get('notice').hidden=false

 }
}
function resume(){
 const id=ticket
 get('resume').hidden=true
 film.play().catch(()=>{if(id===ticket) get('resume').hidden=false})
}
function play(n){
 const id=++ticket
 current=n
 head.style.transform=body.style.transform=''
 show(n===0?'intro':n===1?'idle':'reaction')
 film.loop=n===1
 film.poster=n===0?'media/gala.webp':'media/pose.jpg'
 film.onended=()=>{if(id===ticket&&!film.loop)play(1)}
 film.onerror=()=>{
  if(id!==ticket)return
  get('resume').textContent='Reintentar vídeo'
  get('resume').hidden=false
  get('notice').textContent='No se pudo abrir media/'+n+'.mp4'
  get('notice').hidden=false
 }
 get('resume').textContent='▶  Continuar'
 film.src='media/'+n+'.mp4'
 resume()
}
film.onplaying=()=>get('resume').hidden=true
film.onpause=()=>{if(current>=0&&!film.ended&&film.paused&&!film.error&&film.readyState>=2)get('resume').hidden=false}
get('resume').onclick=()=>film.error?play(current):resume()
get('start').onclick=get('again').onclick=()=>{reacted=false;play(0)}
get('skip').onclick=()=>play(1)
get('hint').onclick=()=>hints(!spots.classList.contains('show'))
for(const b of spots.querySelectorAll('button')){
 b.onclick=()=>{
  if(spots.hidden)return
  if(parent!==window)parent.postMessage('selene-touch','*')
  reacted=true
  play(b.dataset.clip)
 }
}
get('mute').onclick=()=>{
 film.muted=!film.muted
 get('mute').textContent=film.muted?'Activar sonido':'Silenciar'
}
get('full').hidden=!document.fullscreenEnabled
get('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{get('full').hidden=true}
}
get('exit').onclick=()=>{
 ticket++;current=-1;film.pause();film.onended=film.onerror=null
 show('cover');get('start').focus()
 if(parent!==window)parent.postMessage({type:'selene',action:'continuar'},'*')
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.fullscreenElement){
  if(current===0||typeof current==='string')play(1)
  else if(current===1)hints(false)
 }
})
show('cover')
if(location.hash==='#auto')play(0)

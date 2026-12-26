'use strict';
const icons={move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',door:'<path d="M4 21h16M6 21V3h12v18M6 3l9 3v15M12 12h.1"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.2"/>',talk:'<path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/>',hand:'<path d="M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8c0 4-3 6-7 6-3 0-5-2-7-5l-3-4a1.5 1.5 0 0 1 2-2l3 2Z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M9 3h6l.6 3 2.6 1.5L21 6l3 5-2.3 2 .1 3 2.2 2-3 5-2.8-1-2.6 1.4L15 26H9l-.6-2.6-2.6-1.5-2.8 1-3-5 2.3-2 .1-3L0 11l3-5 2.8 1.5L8.4 6Z" transform="translate(2 1) scale(.83)"/>',walk:'<ellipse cx="7" cy="6" rx="3" ry="5" transform="rotate(-25 7 6)"/><ellipse cx="17" cy="14" rx="3" ry="5" transform="rotate(25 17 14)"/><path d="m9 12 1 3m4 6-1 2"/>',search:'<circle cx="10" cy="10" r="6.7"/><path d="m15 15 7 7"/>',save:'<path d="M3 3h15l3 3v15H3Z"/><path d="M7 3v7h10V3M7 21v-7h10v7"/>',exit:'<path d="M11 4H4v16h7M10 12h11m-5-5 5 5-5 5"/>',flip:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'};
const icon=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`; const $=id=>document.getElementById(id); 
function layoutHotspots(){const layer=$('hotspots'),scene=$('scene'),r=SCENES[current].ratio||16/9,w=scene.clientWidth,h=scene.clientHeight,iw=Math.min(w,h*r),ih=iw/r;for(const b of layer.children){if(b.dataset.x===undefined)continue;const x=Number(b.dataset.x),y=Number(b.dataset.y);if(b.dataset.w){
 b.style.width=iw*Number(b.dataset.w)*1.5/100+'px';b.style.height=ih*Number(b.dataset.h)*1.5/100+'px';
 }const hw=b.dataset.w?16:b.offsetWidth/2,hh=b.dataset.w?16:b.offsetHeight/2;b.style.left=Math.max(hw,Math.min(w-hw,(w-iw)/2+iw*x/100))+'px';b.style.top=Math.max(hh,Math.min(h-hh,(h-ih)/2+ih*y/100))+'px'}}
function trainingObj(x,y,name,fn){const b=document.createElement('button');b.className='hotspot';b.dataset.x=x;b.dataset.y=y;b.title=name;b.setAttribute('aria-label',name);b.innerHTML=icon('search');b.onclick=e=>{e.stopPropagation();fn()};$('hotspots').append(b)}
const appliances=[
 [1,'nevera',9.1,54.7],
 [2,'lavavajillas',36.4,68.8],
 [3,'cafetera',64.8,40.1],
 [4,'microondas',88.5,35.9]
];
let detail=false;
function inspectAppliance(id,name){if(id===1&&clues.book&&!clues.done)return cook(1);
 if(!free()||current!=='E14B'||detail)return;
 if(id===2)award('washer','washer')
 detail=true;
 silent();
 $('backdrop').src='assets/D14B_'+id+'.webp';
 $('backdrop').alt=name;
 $('sceneinfo').textContent='E14B · '+name;
 $('view').disabled=true;
 $('view').title='';
 const close=btn('Salir',()=>go('E14B'));
 close.className='metal';
 close.title='Volver a la encimera';
 close.style.cssText='position:absolute;pointer-events:auto;right:1.6%;bottom:3%;color:#ffebbe;font:bold max(16px,2.2cqw) Arial;padding:.5em 1.4em;min-height:40px';
 $('hotspots').replaceChildren(close);
 const restore=()=>close.focus?.({preventScroll:true});
 if(id===3){
   modal('¿Hacer un buen café?','',[
     ['Sí',()=>{award('coffee','coffee');playClip('03',restore)}],
     ['No',restore]
   ],false);
   $('modal').classList.add('coffee');
   $('modalactions').lastElementChild.focus?.({preventScroll:true});
 }else restore();
}
function drawHotspots(){const layer=$('hotspots');layer.replaceChildren();for(const h of SCENES[current].hotspots){if(h.type==='V')continue;
 if(clues.blackout && (current==='E14A'||(current==='E13'&&h.to!=='E14A')))continue;
 const d=h.to,b=document.createElement('button');b.className='hotspot navigation-hotspot';b.dataset.x=h.x;b.dataset.y=h.y;b.title=SCENES[d].name;b.setAttribute('aria-label','Ir a '+SCENES[d].name);b.classList.add(h.type==='C'?'nav-circle':'nav-arrow');b.innerHTML=h.type==='C'?'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#21170e" fill-opacity=".65" stroke="#39240e" stroke-width="4.5"/><circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="16" cy="16" r="7.8" fill="none" stroke="#fff0b0" stroke-opacity=".7" stroke-width=".8"/></svg>':`<svg viewBox="0 0 40 40" style="transform:rotate(${({R:0,L:180,U:-90,UR:-45})[h.type]||0}deg)"><path d="M3 14 Q3 12 5 12 H22 V5 Q22 3 24 5 L37 18 Q39 20 37 22 L24 35 Q22 37 22 35 V28 H5 Q3 28 3 26 Z" fill="currentColor" stroke="#52320e" stroke-width="2" stroke-linejoin="round"/></svg>`; if(current==='E08'){const t=document.createElement('span');t.className='direction30 E08';t.textContent='A LA COCINA';b.append(t)}
 if((current==='E15'&&d==='E16')||(current==='E14'&&d==='E14B')){
  const label=document.createElement('span')
  label.className='direction30 '+current
  label.textContent=current==='E15'?'Al Aseo':'ENCIMERA'
  b.append(label)
 }
 b.onclick=()=>go(d);layer.append(b)
 }
 const interact=(x,y,label,callback)=>{trainingObj(x,y,label,callback);layer.lastElementChild.innerHTML=icon('talk')};
 if(!clues.blackout&&(current==='E13'||current==='E15'))interact(current==='E13'?55:50,current==='E13'?20:24,'Hablar con Masco Mastín',()=>clues.incident?witness():mascoTalk(false));
 if(current==='E14A'&&clues.blackout){trainingObj(clues.revealed?52:62,clues.revealed?49:86,clues.revealed?'Ver la cara':'Destapar el cadáver',revealFace)}else if(current==='E14A'){
   interact(41,81,'Hablar con el cadáver',()=>deadTalk(0));
   trainingObj(64,82,'Destapar el cadáver',uncover)
 }
 if(current==='E14B'&&!clues.blackout){
   for(const [id,name,x,y] of appliances){
     trainingObj(x,y,'Examinar '+name,()=>inspectAppliance(id,name));
   }
 }
 newTargets();layoutHotspots();
}
function scene(name,file,pair,...paths){return {name,file,pair,hotspots:paths.map(([to,type,x,y])=>({to,type,x,y}))}}
const SCENES={
 E07:scene('Salida de sala de control','E07_PUERTA_SC_1.webp','E08',['E19','C',55,53],['E12','R',93,68]),
 E19:scene('CTplan · Selene','sel19.webp','E20'),
 E20:scene('Entrada a sala de control','E20_CTPLAN_2.webp','E19',['E08','C',87,55]),
 E08:scene('Puerta de sala de control','E08_PUERTA_SC_2.webp','E07',['E12','L',18,87]),
 E12:scene('Puerta de la cocina','E12_PUERTA_COCINA_ABIERTA.webp',null,['E13','R',61,88]),
 E13:scene('Cocina · Masco Mastín','E13.webp','E14',['E14B','L',5,52],['E14A','R',95,52],['E15','C',66,57]),
 E14:scene('Cocina · Vista general','E14.webp','E13',['E08','L',37,38],['E14B','R',95,53],['E14A','C',40,70]),
 E14A:scene('El cadáver','E14A.jpeg','E14B',['E15','L',5,52],['E08','R',95,52]),
 E14B:{...scene('Encimera','E14B.webp','E14A',['E08','L',5,27],['E15','R',95,62]),ratio:1672/941},
 E15:scene('Mesa de Masco','E15.webp','E14',['E16','L',5,53]),
 E16:scene('Aseo','E16_ASEO.webp','E14',['E18','R',92,55]),
 DX69:scene('Cuadro de la cocina','DX69.png',null),
 E14C:scene('Falso techo','E14C.png',null),
 E18B:scene('Váter abierto','E18B.webp',null,['E16','L',13,72]),
 E18:scene('Váter','E18.webp',null,['E16','L',13,72])
};
const portal='https://ogruizm-glitch.github.io/'
const api='https://lvquejtiuwifrmhlugyl.supabase.co/rest/v1/rpc/', publicKey='sb_publishable_-DWexzkogB95EpNRy_NPeQ_1yYE2WPo'
let alias='',uid='',token='',revision=0,total=0,state=null,run='',events=[],queue=[],sending=null
let ready=false,blocked=false,hints=0,sessionId='',durable=true,authLost=false
const newId=()=>crypto.randomUUID()
const pendingKey=()=> 'torrente-v10:pendiente:'+uid
const saved=()=>state&&Object.hasOwn(SCENES,state.current)?structuredClone(state):null
const toPortal=()=>location.assign(portal)
async function rpc(name,body={},keepalive=false){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000)
 try{
  const res=await fetch(api+name,{method:'POST',headers:{apikey:publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:ctl.signal,keepalive,cache:'no-store'})
  if(!res.ok){if(res.status===401)authLost=true;throw Error('HTTP '+res.status)}
  const data=await res.text()
  return data?JSON.parse(data):null
 }finally{clearTimeout(timer)}
}
function persist(){
 try{
  if(queue.length)localStorage.setItem(pendingKey(),JSON.stringify(queue))
  else localStorage.removeItem(pendingKey())
  durable=true
 }catch{durable=false}
}
function updateSync10(){
 const label=blocked?'Conflicto de partida':authLost?'Sesión caducada':saveError?'Sin sincronizar':queue.length?'Guardando…':ready?alias+' · En línea':'Conectando…'
 $('sync10').textContent=label
 $('sync10').hidden=started&&!blocked&&!authLost&&!saveError
 $('sync10').disabled=!(blocked||authLost||saveError)
 $('overall').textContent=queue.length||blocked?'Puntos pendientes de sincronización':'Acumulado online · '+total+' ptos.'
 $('newGame').disabled=!ready||blocked||authLost||!!queue.length
 $('loadGame').disabled=!ready||blocked||authLost||!state
 $('coverOptions').disabled=!ready
}
function retryDialog(){
 if(blocked){
  if(confirm('Existe una partida más reciente en la nube. ¿Descartar los cambios locales pendientes y cargar la de la nube?')){
   try{localStorage.removeItem(pendingKey())}catch{}
   location.reload()
  }
 }else if(authLost){
  if(confirm(durable?'Vuelve a entrar con tu cuenta en el portal para sincronizar. ¿Ir al portal?':'No se pudo conservar una copia local. ¿Salir igualmente?'))toPortal()
 }else if(ready)flush()
 else location.reload()
}
function flush(){
 if(sending)return sending
 if(!queue.length||blocked||authLost)return Promise.resolve(!queue.length)
 sending=(async()=>{
  try{
   while(queue.length){
    const packet=queue[0]
    const result=await rpc('to_c3_guardar',packet,true)
    if(result?.conflict){blocked=true;setTimeout(retryDialog,100);return false}
    if(result?.uid!==uid||result.revision!==packet.p_revision+1)throw Error('Respuesta inválida')
    revision=result.revision;total=result.total;queue.shift();persist();saveError=false
   }
   return true
  }catch{saveError=true;return false}
  finally{sending=null;updateSync10()}
 })()
 return sending
}
function save(){
 if(!ready||blocked||!started||opening||playing||clues.practice)return
 state={current,clues:structuredClone(clues),run,write:newId(),when:Date.now()}
 const tail=queue.at(-1)
 if(queue.length>1&&tail.p_partida.run===run&&tail.p_eventos.length+events.length<=500){
  tail.p_partida=state;tail.p_eventos.push(...events)
 }else queue.push({p_uid:uid,p_revision:revision+queue.length,p_partida:state,p_eventos:events})
 events=[];persist();updateSync10();flush()
}
async function heartbeat(){
 if(!ready||authLost||blocked)return
 try{await rpc('to_registrar',{p_capitulo:3,p_sesion:sessionId,p_activo:started&&!document.hidden,p_pistas:hints,p_escenario:started?(current==='DX69'?'E14':current):null,p_logros:[]},true)}
 catch{if(authLost)updateSync10()}
}
async function connect(){
 updateSync10()
 try{
  const session=JSON.parse(sessionStorage.getItem('torrente.portal.test.session.v1')||'null')
  if(!session?.token||session.expires<=Date.now()){authLost=true;throw Error()}
  token=session.token
  const p=await rpc('to_c3_cargar')
  if(!p?.uid||!p.alias){authLost=true;throw Error()}
  uid=p.uid;alias=p.alias;revision=p.revision;total=p.total;state=p.state;sessionId=newId()
  try{queue=JSON.parse(localStorage.getItem(pendingKey())||'[]')}catch{durable=false}
  if(!Array.isArray(queue)||queue.some(q=>q.p_uid!==uid))throw Error()
  if(queue.length){
   state=queue.at(-1).p_partida
   if(queue[0].p_revision!==revision&&queue[0].p_partida.write!==p.state?.write)blocked=true
   else if(queue[0].p_partida.write===p.state?.write){queue.shift();persist()}
  }
  ready=true
  $('sync10').onclick=retryDialog
  updateSync10();flush();heartbeat()
  setInterval(()=>{if(!document.hidden){heartbeat();flush()}},15000)
  document.addEventListener('visibilitychange',()=>{heartbeat();flush()})
  window.addEventListener('online',()=>flush())
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  window.addEventListener('beforeunload',e=>{if(queue.length&&!durable){e.preventDefault();e.returnValue=''}})
  if(blocked)retryDialog()
 }catch{
  saveError=true;updateSync10()
  modal('Capítulo III · Online',authLost?'Entra en la agencia y confirma tu alias. Abre el capítulo desde esa misma pestaña.':'No se pudo leer la partida. Comprueba la conexión y la instalación del SQL de la V10.',[['Ir al portal',toPortal],['Reintentar',()=>location.reload()]],false)
 }
}

const game=$('game'),ambient=$('masco'),video=$('introVideo');
let current='E13',started=false,opening=false,labels=false,last='',bubble,playing=false,saveError=false;
const free=()=>!mini&&started&&!opening&&!playing&&$('modal').hidden&&$('conversation').hidden;
function silent(){clearTimeout(bubble);$('dialog').hidden=true;$('dialog').textContent=''}
function say(text,keep=false){
 silent();last=text;$('dialog').textContent=text;$('dialog').hidden=false;
 $('dialog').classList.toggle('long28',$('dialog').scrollHeight>$('dialog').clientHeight+1);
 if(!keep)bubble=setTimeout(silent,Math.max(3000,text.length*65))
}
function go(next){
 if(clues.blackout && !({E13:['E14A'],E14A:clues.revealed?['E14C']:[],E14C:['E14A']}[current]||[]).includes(next))return;
 if(free()&&((current==="E07"&&next==="E19")||(current==="E20"&&next==="E08")))return guard();if(free()&&SCENES[next])render(next)}

function render(next){
 if(next==='E18'&&clues.lid)next='E18B';
 $('objective').hidden=true;
 usingTip=false;detail=false;current=next;silent();last='';const s=SCENES[next];
 const dark=clues.blackout, empty=dark&&['E13','E15'].includes(current);
 $('backdrop').style.filter=dark&&!(clues.revealed&&current==='E14A')&&['E14','E14A','E14B','E14C'].includes(current)?'brightness(.52) saturate(.58) hue-rotate(186deg)':'';
 $('backdrop').src='assets/'+(current==='E14A'&&clues.revealed?'V_CAP3_12.mp4.jpg':empty?'V_CAP3_11.mp4.jpg':current==='E19'&&clues.gone?'V_CAP3_09.mp4.jpg':s.file);$('backdrop').alt=s.name;
 $('sceneinfo').textContent=next+' · '+s.name;$('sceneinfo').hidden=!labels;
 $('view').disabled=dark||!s.pair;$('view').style.visibility=dark?'hidden':'';$('view').title=s.pair?'Girarse hacia '+SCENES[s.pair].name:'';
 ambient.pause();ambient.hidden=true;
 if(!clues.blackout&&['E13','E15'].includes(current)){
   ambient.muted=false;ambient.src='assets/masco'+current.slice(1)+'.mp4';
   ambient.onplaying=()=>{if(current===next&&!calling&&!playing&&!clues.blackout&&started)ambient.hidden=false};
   ambient.play().catch(()=>{if(!mini&&current===next&&!playing&&!calling){ambient.muted=true;ambient.play().catch(()=>{})}});
 }
 drawHotspots();save()
 if(next==='E18B')say('Me estoy meando y cagando.')
}
window.addEventListener('resize',layoutHotspots);
$('view').innerHTML=icon('flip')+'<span>Girarse</span>';
$('view').onclick=()=>{
 if(!free()||clues.blackout)return
 go(SCENES[current].pair)
};
$('portrait').onclick=()=>{if(free()){hints++;heartbeat();say(detail?'Pulsa Salir para volver a la encimera.':nextHint())}};
$('radio').onclick=radio;
$('objective').onclick=()=>$('objective').hidden=true;
function btn(label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b
}
function hideModal(){$('modal').classList.remove('coffee');$('modal').hidden=true;$('modalactions').replaceChildren();$('modaltext').replaceChildren()}
function modal(title,text,actions,closable=true){
 hideModal();$('modaltitle').textContent=title;
 if(text){const p=document.createElement('p');p.textContent=text;$('modaltext').append(p)}
 const close=$('modal').querySelector('.close');close.hidden=!closable;close.onclick=hideModal;
 for(const [label,fn] of actions){const b=btn(label,()=>{hideModal();fn()});b.className='metal';$('modalactions').append(b)}
 $('modal').hidden=false
}
function options(){
 const actions=[['Pantalla completa',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await game.requestFullscreen()}catch{modal('Pantalla completa','Tu navegador no admite esta opción.',[['Volver',options]])}}],[(labels?'Ocultar':'Mostrar')+' nombres de escenarios',()=>{labels=!labels;$('sceneinfo').hidden=!labels}],['Volver',hideModal]];
 if(started)actions.unshift(['Guardar partida',async()=>{save();say(await flush()?'Partida guardada online.':'Guardado pendiente. Pulsa el aviso para revisar la conexión.')}]);
 else actions.unshift(['Clasificación · '+alias,()=>ranking()]);
 modal('Opciones','',actions);music28.controls($('modaltext'))
}
$('settings').innerHTML=icon('gear');$('exit').innerHTML=icon('exit');
$('settings').onclick=()=>{if(free())options()};$('coverOptions').onclick=options;
$('exit').onclick=()=>{if(free()){save();modal('Salir','El progreso se sincroniza con tu cuenta.',[['Volver al menú',cover],['Continuar jugando',hideModal]])}};
let replyTimer;
function endTalk(){clearTimeout(replyTimer);if(calling){calling=false;render(current)}
 $('conversation').hidden=true;game.classList.remove('conversing');$('choices').replaceChildren();silent();
}
function talk(line,reply,buttons,advance=false){
 $('objective').hidden=true;
 $('conversation').hidden=false;game.classList.add('conversing');silent();
 if(line)say(line,true);
 clearTimeout(replyTimer)
 $('speech').textContent=''
 $('choices').replaceChildren()
 const answer=()=>{
 $('speech').textContent=reply;
 const choices=$('choices');choices.classList.toggle('next',advance);
 choices.replaceChildren(...buttons.map(([label,fn])=>btn(label,()=>{if(!advance)award('choice');fn()})));choices.scrollTop=0;$('speech').scrollTop=0
 }
 if(line&&reply)replyTimer=setTimeout(answer,reply==='No responde.'?2000:3000)
 else answer()
}
function exchange(lines,done,i=0){
 if(i===lines.length)return done();
 const [line,reply]=lines[i];talk(line,reply,[['Continuar',()=>exchange(lines,done,i+1)]],true)
}
const questions=[
 ['¿Qué coño haces aquí?',[
 ['¿Qué coño haces aquí?','Una comida ligera.'],
 ['¡Pero si estás comiendo con una pala!','Es que con el tenedor pierdo muchísimo tiempo.']]],
 ['¿Has visto algo sospechoso?',[
 ['¿Has visto algo sospechoso?','Sí. El martes caducó un yogur.'],
 ['¡Me refiero a algo grave!','Era griego. Y caducó en mis manos.']]],
 ['¿Y el cadáver que tienes al lado?',[
 ['¿No has visto el cadáver que tienes al lado?','¿Qué cadáver?'],
 ['¡Ese que está tapado con una sábana!','Ah, coño. Pensaba que alguien había reservado sitio para comer.'],
 ['¿Y ese charco rojo?','¡No me jodas que había vino! ¿Y yo aquí bebiendo agua?']]]
];
function mascoTalk(first){
 const pending=[...questions];
 function choices(){
   if(!pending.length)return exchange([
     ['Bueno, ¿y sabes quién es el muerto?','Ni idea. Pero como sea el que trae el pan, tenemos un problema de cojones.']
   ],()=>{endTalk();opening=false;render('E14A');say('¡Me cago en la puta! ¡Menudo equipo de investigación!')});
   const list=pending.map(([q,lines],index)=>[q,()=>{pending.splice(index,1);exchange(lines,choices)}]);
   if(!first)list.push(['Sigue comiendo, que se te enfría.',endTalk]);
   talk('','Mmm… ¿Qué querías?',list)
 }
 if(first)exchange([
  ['¡Coño, Masco! ¡Llevamos dos capítulos buscándote!','¿Dos capítulos? Joder, pues se me ha pasado volando el almuerzo.'],
  ['¡Pero si eres el operador de reactor! ¿Quién está trabajando?','Yo he dejado dicho que ahora volvía.'],
  ['¿Cuándo?','El martes.'],
  ['¿De qué semana?','No me agobies, que estoy haciendo la digestión de lo primero mientras me como lo segundo.']
 ],choices);else choices()
}
const absurd=['Buenos días. ¿Me puede dedicar un minuto?','¿Podría indicarme quién le ha matado?','¿Está usted muerto o es que está de turno de noche?'];
function deadTalk(mask){
 if(mask===7){endTalk();say('Joder, para estar muerto tiene casi la misma conversación que algunos de sala de control.');return}
 const list=absurd.flatMap((q,i)=>mask&(1<<i)?[]:[[q,()=>{award('dead','dead');exchange([[q,'No responde.']],()=>deadTalk(mask|(1<<i)))}]]);
 list.push(['Dejarle descansar.',endTalk]);talk('','',list)
}
function uncover(){
 if(!free())return;
 talk(clues.incident?'Como vuelva a levantar la sábana con Masco aquí, me ahogo otra vez. ¿Seguro?':'Bueno, vamos a ver quién es el fiambre. Espero que no sea alguien a quien le deba dinero.','',[
 ['Destapar cadáver',()=>{endTalk();save();playClip('02',()=>playClip('01',afterClips))}],
 ['Dejar la sábana en su sitio',endTalk]],true)
}
let clues={},mini=false;
const rules={dead:10,guard:-100,both:50,loss:-5,choice:1,croquettes:-50,layer:-5,coffee:50,washer:5,solved:1000,birthday:-10,dress:10,pose:5,touch:5}
function displayScore(){
 $('points').textContent=(clues.practice?'Prueba · ':'')+alias+': '+(clues.points||0)+' Puntos.'
}
function award(kind,once){
 if(!started||!Object.hasOwn(rules,kind))return
 const seen=clues.awards??={}
 if(once&&seen[once])return
 if(once)seen[once]=true
 let n=rules[kind]
 const parts=clues.parts??={episode:0,games:0,losses:0,bonus:0}
 const limit=kind==='touch'?20:['dress','pose'].includes(kind)?80:0
 if(limit){
  const key=kind==='touch'?'galaPoints':'zaraPoints'
  n=Math.min(n,limit-(clues[key]||0))
  if(n<=0)return
  clues[key]=(clues[key]||0)+n
 }
 const bucket=n<0?'losses':kind==='solved'?'episode':['choice','touch'].includes(kind)?'games':'bonus'
 parts[bucket]+=n
 clues.points=(clues.points||0)+n
 if(!clues.practice){
  events.push({id:newId(),code:once||kind})
 }
 displayScore()
 save()
}
function showResults(){
 const parts=clues.parts
 for(const key of ['episode','games','losses','bonus'])$(key+'Sum').textContent=parts[key]+' ptos.'
 $('runSum').textContent=clues.points+' ptos.'
 $('playerName').textContent=alias
 updateSync10();flush()
 $('cover').hidden=true
 $('report').hidden=false
 $('rankNow').focus()
}
function leaveResults(){
 $('report').hidden=true
 $('cover').hidden=false
}
$('rankNow').onclick=()=>{leaveResults();ranking()}
$('backMenu').onclick=leaveResults
async function ranking(){
 modal('Clasificación · Capítulo III','Consultando puntos…',[['Actualizar',ranking],['Volver al menú',hideModal]])
 const box=$('modaltext'),stamp=box.firstChild
 await flush()
 let rows
 try{rows=await rpc('to_clasificacion_v10');if(!Array.isArray(rows))throw Error()}
 catch{if(box.firstChild===stamp)box.textContent='No se pudo consultar la clasificación.';return}
 if(box.firstChild!==stamp)return
 const table=document.createElement('table')
 table.className='localRank'
 const list=rows.filter(r=>r.jugado3).map(r=>[r.alias,Number(r.puntos3)]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'es'))
 box.textContent=queue.length?'Hay puntos sin sincronizar.':list.length?'':'Todavía no hay resultados.'
 let place=0
 for(const [i,[name,total]] of list.entries()){
  if(!i||list[i-1][1]!==total)place=i+1
  const tr=document.createElement('tr')
  if(name===alias)tr.className='mine'
  for(const value of [place+'º',name,total+' pts']){
   const cell=document.createElement('td');cell.textContent=value;tr.append(cell)
  }
  table.append(tr)
 }
 $('modaltext').append(table)
}

function remember(key){clues[key]=true;save()}
function nextHint(){
 if(clues.done){
 if(clues.revealed)return current==='E14C'?'Examina el agujero del techo.':'Mira los restos de yeso junto al cuerpo en E14A.'
 if(clues.blackout&&current==='E14A')return 'Pulsa la lupa sobre la sábana para destapar el cadáver.';
 if(clues.blackout)return 'Ahora puedo destaparlo. En E13, toma la flecha de la derecha.'
 if(clues.printed)return 'Pulsa el descargo para llamar a David Brotes.';if(clues.red)return 'Usa el folio con la etiqueta roja.';if(clues.paper)return 'Imprime la etiqueta con CN Grillo.'
 return 'Abre Gestión de descargos en el PC de Selene. El código está en el cuadro DX69.'
 }
 if(current==='E07'||current==='E20')return clues.tip?'Selecciona la TIP del inventario y pulsa la lupa de la lectora.':'Prueba a ganar uno de los juegos del váter.';
 if(pantry().asked&&!pantry().bag.includes(33))return 'Busca las velas en el cajón de la cocina. Gírate en CTplan y ficha con la TIP.';
 if(current==='E19')return 'Pulsa la lupa del escritorio para hablar con Selene. Gírate para volver.';
 if(current==='E08'&&clues.food?.dish)return 'Gírate para salir hacia CTplan.';
 if(detail)return 'Pulsa Salir para volver a la encimera.';
 if(current==='E18'||current==='E18B')return 'Prueba la lupa de la taza. La puerta de la izquierda lleva al aseo.';
 if(current==='E14C')return 'Ese hueco parece un pasadizo. De momento no llego hasta ahí.';
 if(current==='DX69')return 'Fíjate en la alimentación del cuadro para usarla en C.H.I.Q.U.E..';
 if(current==='E08'||current==='E12')return 'Sigue la flecha de la cocina.';
 if(current==='E16')return 'Gírate para volver a la cocina. A la derecha está el váter.';
 if(!clues.incident)return current==='E14A'?'La lupa de la cabeza levanta la sábana.':'Acércate al cuerpo y mira debajo de la sábana.';
 if(!clues.reason)return 'Habla con Masco. Averigua qué le haría dejar de comer.';
 
 if(!clues.order)return 'Llama a Selene por el TETRA y pide el descargo de toda la cocina.';
 if(!clues.book)return 'Mira la taquilla que hay detrás de Masco en E15.';
 if(!pantry().dish)return 'Busca los ingredientes en la taquilla y en la encimera. Pulsa la lupa junto a la vitro para cocinar.';
 if(!clues.tip)return 'Necesito una TIP. Prueba los juegos del váter.';
 return pantry().asked&&!pantry().bag.includes(33)?'Busca las velas en el cajón.':'Gírate en E08 y ficha para ir a CTplan.';
}
function afterClips(){clues.incident=true;render('E13');witness()}
function witness(){
 exchange([['¿Y tú no te vas de aquí ni a oscuras?','¡A oscuras salgo corriendo! Una vez me comí media bayeta.'],['¿Y la otra media?','Se la llevó Julita.']],()=>{endTalk();remember('reason');say('Voy a llamar a Selene por el TETRA.')})
}
function radio(){
 if(detail&&!clues.printed){say("Sal del primer plano para llamar.");return}
 if(!free())return;
 silent();

 modal('TETRA · Agenda','',[['Selene Buenrollo',callSelene],['David Brotes',callDavid],['Salir',hideModal]]);
 const img=document.createElement('img');img.src='assets/O34.webp';img.alt='Terminal TETRA';img.style.cssText='max-height:13cqw;max-width:90%';$('modaltext').append(img)
}
let calling=false
function callSelene(){
 if(clues.gone)return say('Selene no contesta. Sigue en el baño.')
 calling=true;ambient.pause();ambient.hidden=true;$('backdrop').src='assets/selcall.webp'
 if(!clues.reason)return talk('','¿Para qué me llamas?',[['Pues aún no lo sé',endTalk],['Adiós, guapa',endTalk]])
 if(clues.order)return talk('',pantry().asked?'¡Te faltan las velas!':'¿Qué tal va mi comida, cariño?',[['Colgar',endTalk]])
 function ask(){talk('Necesito un descargo.','¿De qué equipo, cariño?',[
 ['De la máquina de café',()=>exchange([['De la máquina de café.','Si quito el café de noche, mañana tenemos otro cadáver.']],ask)],
 ['De toda la cocina',()=>{endTalk();orderStart()}]])}
 ask()
}
function examinePanel(){
 go('DX69');remember('panel');
 say('¡Coño! El DX69 alimenta toda la cocina y cuelga del ZP01H001.'+(clues.reason&&!clues.order?' Voy a hablar con Selene, a ver si me prepara un descargo.':''))
}
function runMini(which){
 if(mini||current!=='E18B')return;
 wc=which;$('mini').title='Minijuego del baño';silent();save();mini=true;window.finalMusic30=false;music28.update();
 const f=$('mini');f.src=which+'.html';f.hidden=false;f.focus?.()
}
function closeMini(){
 if(finalStage)return;
 if(!mini)return;
 const f=$('mini');f.hidden=true;f.src='about:blank';mini=false;window.finalMusic30=false;kitchen=false;wc='';render(current);music28.update()
}

function newTargets(){moreTargets();
 if(current==='E14')trainingObj(68,32,'Abrir armario',examinePanel);
 if(current==='DX69'||current==='E14C'){
  const dest=current==='DX69'?'E14':'E14A',b=btn('Salir',()=>go(dest));b.className='metal detailExit';$('hotspots').append(b)
 }
 if(current==='E14A'&&clues.revealed)trainingObj(82,42,'Examinar el yeso',()=>{go('E14C');remember('plaster');say('¡Coño! A ver si el muerto ha venido por arriba y nosotros dos capítulos buscando la llave de la puerta.')});
 if(current==='E14C')trainingObj(50,45,'Examinar el agujero',passage);
 if(current==='E18')trainingObj(54.5,80,'Abrir la tapa',()=>modal('La tapa del váter','',[['Abrir',()=>playClip('04',()=>{clues.lid=true;render('E18B')})],['Salir',hideModal]]));
 if(current==='E18B')trainingObj(54.5,84,'Usar el váter',()=>modal('¿Pipí o Popó?','',[['Pipí',()=>runMini('pipi')],['Popó',()=>runMini('popo')],['Salir',hideModal]]))
}
let wc='',kitchen=false
const foodNames={6:'Quinoa tricolor',7:'Whey vainilla',8:'Yogur 0 %',9:'Whey neutra',10:'Aceite de oliva',11:'Aguacate',12:'Lima',13:'Sal rosa',14:'Microbrotes',32:'Levadura',33:'Velas',34:'Limón',35:'Sal de mesa',36:'Harina',37:'Huevos',30:'Nido de aguacate',31:'Croquetas de aire',47:'TETRA'};
const pantry=()=>clues.food||(clues.food={bag:[],dish:0,asked:false,miss:0})
function picture(file,title,text,actions){
 modal(title,text,actions)
 const img=document.createElement('img');img.src='assets/'+file;img.alt=title;img.style.cssText='display:block;width:100%;height:22cqw;object-fit:contain;margin:.35cqw auto'
 $('modaltext').prepend(img)
}
let usingTip=false
function wallet(){
 if(!free())return
 if(current==='E07'||current==='E20'){
  usingTip=!usingTip
  items()
  return say(usingTip?'Ahora pulsa la lupa de la lectora.':'TIP guardada.')
 }
 picture('tip.webp','TIP · JCorzo Chicote','No soy yo el de la foto, pero tampoco soy yo el de mi DNI.',[['Guardar',hideModal]])}
function gate(){
 if(!free())return
 const out=current==='E07'
 if(!clues.tip)return say('¡Coño! Necesito una tarjeta. A ver de dónde saco yo una…')
 if(!usingTip)return say('Selecciona primero la TIP del inventario y después pulsa la lupa de la lectora.')
 render(out?'E19':'E08')
}
function guard(){if(current==='E07')award('guard');const src=current;playClip('guard',()=>{render(src);say('¡Coño, la lectora! Se me va a quedar la cara como la foto del carné.')})}
function wcResult(win){
 const kind=wc
 if(!['pipi','popo'].includes(kind))return
 clues[kind]=true
 if(clues.pipi&&clues.popo)award('both','both')
 if(!win)award('loss')
 closeMini()
 if(!win)return playClip(kind==='pipi'?'07':'08',()=>modal('Otra oportunidad','',[['Reintentar',()=>runMini(kind)],['Salir',hideModal]]))
 if(clues.tip)return say('¡Prueba superada! La TIP de JCorzo sigue en el inventario.')
 playClip('06',()=>{remember('tip');render('E18B');wallet()})
}
function locker(){
 if(clues.book)return cook(5)
 picture('libro.webp','Taquilla de JCorzo','',[['Coger recetario',()=>{remember('book');render('E15');cook(6,true)}],['Salir',hideModal]])
}
function orderStart(){
 playClip('s1',()=>{remember('order');render('E15');exchange([
 ['Masco, ¿dónde consigo una receta para una chica muy fit?','En la taquilla de JCorzo. Tiene un libro de esos de cocinar sin remordimientos.'],
 ['¿Tú lo has leído?','Entero. Me comí hasta el marcapáginas. Era una loncha de pavo.']
 ],()=>{endTalk();say('A ver qué guarda el Chicote de los vestuarios…')})})
}
function cook(place,first=false){
 if(!free()||!clues.book||clues.done)return
 silent();ambient.pause();mini=kitchen=true;window.finalMusic30=false;music28.update()
 const f=$('mini');f.title='MasterChef · Cocina';f.src='cocina.html#'+encodeURIComponent(JSON.stringify({...pantry(),place,first,tip:!!clues.tip}));f.hidden=false;f.focus()
}
function items(){
 const p=pantry()
 $('wallet').hidden=true
 $('recipe').hidden=!clues.book||clues.done
 document.querySelectorAll('#slots .slot').forEach((el,k)=>{
 if(!k)return
 el.replaceChildren()
 if(k===1){
 if(clues.tip){slot(el,'TIP · JCorzo Chicote','tip.webp',wallet);el.lastElementChild.classList.toggle('selectedTIP',usingTip)}
 return
 }
 if(clues.gone){
 if(!clues.blackout){
 if(k===2&&clues.printed)slot(el,'Descargo','175758.webp',confirmCall)
 else if(k===2&&clues.paper)slot(el,'Folio','folio.webp',()=>combine('folio'))
 else if(k===3&&clues.red)slot(el,'Etiqueta roja','red.webp',()=>combine('etiqueta'))
 }
 return
 }
 const i=p.bag[k-2];if(!i)return
 const b=btn('',()=>{if(!free())return
 if(i===p.dish||i===33){if(current==='E19')return deliver();return say(i===33?'Velas de cumpleaños.':'Tengo que llevarle el plato a Selene en CTplan.')}
 if(current!=='E14B'&&current!=='E15')return say(foodNames[i])
 picture('item'+i+'.webp',foodNames[i],'',[['Devolver',()=>{p.bag=p.bag.filter(v=>v!==i);items();save()}],['Salir',hideModal]])
 })
 b.title=foodNames[i];b.setAttribute('aria-label',b.title);b.className='ingredient';b.style.backgroundImage='url(assets/item'+i+'.webp)';el.append(b)
 })
}
function deliver(){
 if(!free()||current!=='E19')return
 const p=pantry()
 if(clues.done)return clues.gone?openDesk():departure()
 if(!clues.order)return say('Primero tendré que hablar con ella por el TETRA.')
 if(!p.dish)return say('Selene está esperando su comida.')
 if(!p.asked)return picture('item'+p.dish+'.webp','¿Entregar el plato a Selene?','',[['Sí',()=>{
 const bad=p.dish===31
 if(bad)award('croquettes')
 playClip(bad?'s2':'s3',()=>{
 if(bad){p.bag=p.bag.filter(i=>i!==31);p.dish=0;p.miss++}else p.asked=true
 render('E19');if(bad)say('Pues el aire era de primera. Lo he cogido esta mañana.');else deliver()
 })}],['No',hideModal]])
 if(!p.bag.includes(33))return say('¡Las velas! Me toca volver a la cocina.')
 cook(7)
}
function moreTargets(){
 items()
 if(current==='E07'||current==='E20')trainingObj(current==='E07'?75.8:52,current==='E07'?50:33,'Fichar con la TIP',gate)
 if(current==='E19'){
 if(clues.gone)trainingObj(50,58,'Ordenador de Selene',openDesk)
 else trainingObj(40,57,'Selene · '+(clues.done?'Continuar':'Entregar plato'),clues.done?departure:deliver)
 }
 if(clues.order&&!clues.done){
 if(current==='E15')trainingObj(86,25,'Taquilla de JCorzo',locker)
 if(current==='E14B'&&clues.book)for(const [x,y,t,n] of [[40,27,'Armario superior',2],[53,77,'Bajo el fregadero',3],[22,68,'Cajón',4],[42,55,'Preparar receta',0]])trainingObj(x,y,t,()=>cook(n))
 }
}
window.addEventListener('message',e=>{
 if(!mini||e.source!==$('mini').contentWindow||e.origin&&e.origin!==location.origin)return
 if(finalStage){
  if(e.data==='selene-touch')award('touch')
  if(e.data?.type==='selene'&&e.data.action==='continuar'){
   finalStage=false;mini=false;$('mini').hidden=true;$('mini').src='about:blank';cover();showResults()
  }
  return
 }
 if(!kitchen&&clues.gone&&current==='E19'){
  if(e.data==='zara-action')award('pose')
  if(e.data?.type==='bought'&&[0,1,2,3].includes(e.data.id))award('dress','dress'+e.data.id)
  if(e.data?.type==='probador'){window.finalMusic30=e.data.active;music28.update()}
  if(e.data==='leavePC')closeMini()
  if(e.data==='valid'){remember('valid')}
  if(e.data==='paper'&&clues.valid&&!clues.paper&&!clues.printed){remember('paper');items()}
  if(e.data==='red'&&clues.paper&&!clues.printed){remember('red');items();closeMini();say('A ver cómo junto yo estos dos papelitos…')}
  return
 }
 if(!kitchen){if(e.data==='volver-e18b')closeMini();else if(e.data==='wc-win'||e.data==='wc-lose')wcResult(e.data==='wc-win');return}
 if(e.data==='bad-layer')return award('layer')
 if(e.data==='bad-age')return award('birthday')
 const d=e.data;if(d?.type!=='chef')return
 const p=pantry()
 if(!Array.isArray(d.bag)||d.bag.length>8||!d.bag.every(i=>Number.isInteger(i)&&Object.hasOwn(foodNames,i)))return
 Object.assign(p,{bag:d.bag,dish:d.dish,miss:d.miss});save()
 if(d.action==='radio'){closeMini();radio();return}
 if(d.action==='completed'){clues.done=true;p.dish=0;p.bag=[];save();return}
 if(d.action==='done'||d.action==='exit'){
 if(d.action==='done'){clues.done=true;p.dish=0;p.bag=p.bag.filter(i=>i!==33&&i!==30)}
 closeMini()
 if(clues.done)departure()
 else if(p.dish&&current!=='E19')say('Plato listo. A ver qué dice Selene en CTplan.')
 }
})

let sequence=0;
function playClip(id,done){
 const ticket=++sequence;let finished=false;
 playing=true;ambient.pause();silent();window.finalMusic30=true;music28.update();
 game.classList.add('playing');$('intro').hidden=false;
 const resume=$('introStart');resume.hidden=true;resume.textContent='Reproducir vídeo';
 function finish(){
   if(ticket!==sequence||finished)return;
   finished=true;video.onended=video.onerror=video.onpause=null;video.pause();video.removeAttribute('src');video.load();
   $('intro').hidden=true;game.classList.remove('playing');playing=false;window.finalMusic30=false;
   done();music28.update()
 }
 function run(){
   resume.hidden=true;
   video.play().catch(()=>{if(ticket===sequence&&!finished)resume.hidden=false})
 }
 video.onended=finish;video.onerror=()=>{resume.textContent='Reintentar vídeo';resume.hidden=false};
 video.onpause=()=>{if(!finished&&!video.ended)resume.hidden=false};
 video.onplaying=()=>resume.hidden=true;
 $('skipIntro').onclick=finish;resume.onclick=()=>{if(video.error)video.load();run()};
 video.src='assets/V_CAP3_'+id+'.mp4';run()
}
function cover(){
 $('points').hidden=true
 window.finalMusic30=true;
 detail=false;
 hideModal();endTalk();ambient.pause();ambient.hidden=true;started=false;opening=false;
 game.classList.add('menu-open');$('cover').hidden=false;$('loadGame').disabled=!saved();music28.update();updateSync10();heartbeat()
}
function enter(){displayScore();$('points').hidden=false;window.finalMusic30=false;music28.update();game.classList.remove('menu-open');$('cover').hidden=true;started=true;heartbeat()}
function start(){run=newId();events=[];clues={};enter();opening=true;playClip('00',()=>{render('E13');mascoTalk(true)})}
$('newGame').onclick=()=>saved()?modal('Nueva partida','Al completar la conversación inicial se sustituirá la partida guardada del capítulo III.',[['Comenzar',start],['Cancelar',hideModal]]):start();
$('loadGame').onclick=()=>{const p=saved();if(p){run=p.run;events=[];clues=p.clues||{};enter();render(p.current);if(clues.passage)passage()}};
$('coverExit').onclick=()=>modal('Salir','¿Volver al portal general de Torrente & Asociados?',[['Ir al portal',()=>location.href='https://ogruizm-glitch.github.io/'],['Cancelar',hideModal]]);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('report').hidden)return leaveResults();if(finalStage)return;if(mini)return closeMini();if(!$('modal').hidden){if(!$('modal').querySelector('.close').hidden)hideModal()}else if(detail)go('E14B');else if(free()&&['DX69','E14C'].includes(current))go(current==='DX69'?'E14':'E14A');else if(free())options()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){ambient.pause();if(playing)video.pause()}else if(started&&!mini&&!calling&&!playing&&!clues.blackout&&['E13','E15'].includes(current))ambient.play().catch(()=>{})});
$('wallet').onclick=wallet;$('recipe').onclick=()=>{if(free())cook(6)}
cover();
function departure(){
 playClip('09',()=>{clues.gone=true;render('E19');say('¡Siéntate! ¡A preparar el descargo!')})
}
function openDesk(){
 if(!free())return
 silent();mini=true;kitchen=false;window.finalMusic30=false;music28.update()
 const f=$('mini');f.title='CTplan · Ordenador de Selene';f.src='ZARA/index.html'+'#'+encodeURIComponent(JSON.stringify({valid:clues.valid,paper:clues.paper,printed:clues.printed}));f.hidden=false;f.focus()
}
function slot(el,name,file,fn){
 const b=btn('',()=>{if(free())fn()});b.className='ingredient';b.title=name;b.setAttribute('aria-label',name);b.style.backgroundImage='url(assets/'+file+')';el.append(b)
}
function combine(which){
 const other=which==='folio'?'la etiqueta':'el folio'
 picture(which==='folio'?'folio.webp':'red.webp',which==='folio'?'Folio del descargo':'Etiqueta roja','',[
 ...(clues.paper&&clues.red?[[ 'Usar con '+other,()=>{clues.paper=clues.red=false;clues.printed=true;render(current);picture('175758.webp','Descargo preparado','',[['Guardar',hideModal],['Llamar a David',confirmCall]])}]]:[]),['Salir',hideModal]])
}
function confirmCall(){modal('TETRA','¿Llamar a David Brotes, auxiliar de ZE?',[['Sí',callDavid],['No',hideModal]])}
function callDavid(){
 if(clues.blackout)return say('¡Ya está puesto! ¿Quieres que apague también el sol?')
 if(!clues.printed)return say('Llámame solo para colocar descargos patán')
 award('choice','davidCall')
 talk('Toma David. Coloca este descargo que va a dejar la cocina a oscuras!','',[])
 replyTimer=setTimeout(()=>{endTalk();playClip('10x',blackout)},3000)
}
function blackout(){
 playClip('11',()=>{clues.printed=false;clues.blackout=true;render('E13');say('¡Por fin solos! Ahora sí que voy a verle la cara al fiambre.')})
}
function revealFace(){
 const show=()=>picture('V_CAP3_12.mp4.jpg','La cara del supuesto cadáver','¿Y esos trozos de yeso junto a la cabeza?',[['Examinar la escena',hideModal],['Repetir vídeo',()=>playClip('12',show)]])
 if(clues.revealed)return show()
 playClip('12',()=>{clues.revealed=true;render('E14A');say('¿Y esos trozos de yeso junto a la cabeza?')})
}
let finalStage=false
function passage(){
 if(finalStage)return
 finalStage=true
 clues.passage=true;award('solved','solved');save()
 silent();ambient.pause();window.finalMusic30=true;music28.update()
 mini=true
 $('victory').hidden=false
 const success=$('success')
 success.currentTime=0
 success.play().catch(()=>{})
 setTimeout(()=>{
  $('victory').hidden=true
  const f=$('mini')
  f.title='¡Felices 30, Selene!'
  f.src='FELICITACION/index.html#auto'
  f.hidden=false;f.focus()
 },5000)
}

connect()

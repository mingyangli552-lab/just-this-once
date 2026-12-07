// Keep the current scene's interaction log. Restore by rebuilding only that scene
// and replaying its recorded inputs with timers/animations suppressed.
export const playback={restoring:false,pending:0};
export function storyHistory({stage,dialog,back,state,render,isBusy}){
 let scene=null,actions=[],entries=[],restoring=false;
 const key=b=>b.id?`id:${b.id}`:b.getAttribute('aria-label')||b.textContent.trim();
 const controls=scope=>[...(scope==='dialog'?dialog:stage).querySelectorAll('button')];
 const snapshot=()=>({scene,actions:actions.map(a=>({...a})),choices:state.choices});
 function freezeView(){
 const cover=document.createElement('div');cover.className='history-freeze';cover.setAttribute('popover','manual');cover.setAttribute('aria-hidden','true');
 const original=document.querySelector('#app'),copy=original.cloneNode(true);cover.append(copy);document.body.append(cover);cover.showPopover();
 const originals=original.querySelectorAll('*'),copies=copy.querySelectorAll('*');originals.forEach((n,i)=>{if(n.id){const css=getComputedStyle(n);for(const prop of css)copies[i].style.setProperty(prop,css.getPropertyValue(prop));}copies[i].scrollTop=n.scrollTop;copies[i].scrollLeft=n.scrollLeft;});
 if(dialog.open){const shade=document.createElement('div');shade.className='history-frozen-shade';const modal=dialog.cloneNode(true),r=dialog.getBoundingClientRect();modal.removeAttribute('open');modal.style.cssText='display:block;position:fixed;margin:0;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';cover.append(shade,modal);}
 cover.querySelectorAll('[id]').forEach(n=>{n.dataset.frozenId=n.id;n.removeAttribute('id');});cover.querySelectorAll('button,a').forEach(n=>n.tabIndex=-1);return cover;
 }
 function update(){back.hidden=entries.length===0;back.disabled=restoring;}
 function record(event){
  if(restoring||isBusy())return;
  const b=event.target.closest('button');if(!b||b===back||b.disabled)return;
  const scope=dialog.contains(b)?'dialog':stage.contains(b)?'stage':null;
  if(!scope)return;
  const same=controls(scope).filter(n=>key(n)===key(b));
  entries.push(snapshot());actions.push({scope,key:key(b),index:same.indexOf(b)});update();
 }
 document.addEventListener('click',record,true);
 dialog.addEventListener('cancel',()=>{if(!restoring&&!isBusy()){entries.push(snapshot());actions.push({cancel:true});update();}});
 async function settle(){
  // Dialog close events are queued tasks; timer waits resolve immediately during restore.
  for(let i=0;i<300;i++){await new Promise(r=>setTimeout(r,0));if(playback.pending===0&&!isBusy()){await new Promise(r=>setTimeout(r,0));return;}}
  throw new Error('Story restore did not settle');
 }
 async function previous(){
  if(restoring||isBusy()||!entries.length)return;
  const curtain=freezeView();const target=entries.pop();restoring=true;playback.restoring=true;document.body.classList.add('history-restoring');update();
  try{
   state.restore(target.choices);await render(target.scene);await settle();
   for(const action of target.actions){
    if(action.cancel){dialog.dispatchEvent(new Event('cancel',{cancelable:true}));if(dialog.open)dialog.close();}
    else{const b=controls(action.scope).filter(n=>key(n)===action.key)[action.index];if(!b||b.disabled)throw new Error(`Cannot restore story control: ${action.key}`);b.click();}
    await settle();
   }
   scene=target.scene;actions=target.actions.map(a=>({...a}));
  }finally{document.body.classList.add('history-restored');playback.restoring=false;restoring=false;document.body.classList.remove('history-restoring');stage.classList.remove('fading');update();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));curtain.remove();}
 }
 back.addEventListener('click',previous);
 return {
  enter(id){scene=id;actions=[];update();},
  reset(){entries=[];actions=[];update();},
 };
}

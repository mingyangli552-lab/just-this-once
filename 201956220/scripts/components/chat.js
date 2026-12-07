import {el,button,wait} from './dom.js';
export function chatUI(host,scene,{signal,onComplete,previousChoice}){
  let opened=false;
  const open=async()=>{
    if(opened||signal.aborted)return;opened=true;notification?.remove();
    const phone=el('section','phone');phone.setAttribute('aria-label','Phone conversation');
    phone.innerHTML='<div class="phone-status"><span class="scene-time"></span><span>▮▮▮ &nbsp; ▰</span></div><div class="phone-heading"><span>‹</span><strong>Honey</strong><span>•••</span></div><div class="chat-date"></div>';
    phone.querySelector('.scene-time').textContent=scene.time||'—:—';
    phone.querySelector('.chat-date').textContent=scene.time||'MESSAGE';
    if(scene.contact)phone.querySelector('.phone-heading strong').textContent=['Girlfriend','Her'].includes(scene.contact)?'Honey':scene.contact;
    const messages=el('div','messages');messages.setAttribute('role','log');messages.setAttribute('aria-live','polite');
    const typing=el('div','typing');typing.innerHTML='<i></i><i></i><i></i>';typing.setAttribute('aria-label','Typing');
    const controls=el('div','phone-controls');const next=button('Continue →',()=>{if(scene.mode!=='manual')onComplete();});next.hidden=true;
    controls.append(next);phone.append(messages,typing,controls);host.append(phone);
    const list=scene.messagesByPreviousChoice?.[previousChoice]||scene.messages;
    if(scene.mode==='manual'){
      phone.querySelector('.chat-date').hidden=true;
      let index=0,locked=false,lastTime=null;
      const append=item=>{if(item.time&&item.time!==lastTime){messages.append(el('div','message-timestamp',item.time));lastTime=item.time;}if(item.time)phone.querySelector('.scene-time').textContent=item.time;const row=el('div',`message ${item.from==='mike'?'outgoing':'incoming'}`);row.append(el('span','avatar',item.from==='mike'?'M':'H'),el('p','bubble',item.text));if(item.failed){const failed=el('span','delivery-failed','!');failed.setAttribute('aria-label','Message failed');row.append(failed);}messages.append(row);if(item.failed){const error=el('p','delivery-error',scene.failureText);error.setAttribute('role','status');messages.append(error);}messages.scrollTop=messages.scrollHeight;};
      for(const item of scene.historyMessages||[])append(item);
      typing.hidden=true;next.hidden=false;next.textContent='Read message →';
      const advance=async()=>{if(locked||signal.aborted)return;if(index===list.length){if(scene.endPause){locked=true;next.disabled=true;if(!await wait(scene.endPause,signal))return;phone.classList.add('leaving');if(!await wait(500,signal))return;}onComplete();return;}locked=true;next.disabled=true;const item=list[index++];if(item.pauseBefore&&!await wait(matchMedia('(prefers-reduced-motion: reduce)').matches?0:item.pauseBefore,signal))return;if(item.from==='her'){typing.hidden=false;if(!await wait(matchMedia('(prefers-reduced-motion: reduce)').matches?0:item.delay??550,signal))return;}typing.hidden=true;append(item);locked=false;next.disabled=false;next.textContent=index===list.length?'Continue →':'Read message →';};
      next.addEventListener('click',advance);
      await advance();
      return;
    }
    for(const item of list){typing.hidden=false;if(!await wait(matchMedia('(prefers-reduced-motion: reduce)').matches?80:item.delay??800,signal))return;
      typing.hidden=true;const row=el('div',`message ${item.from==='mike'?'outgoing':'incoming'}`);row.append(el('span','avatar',item.from==='mike'?'M':'H'),el('p','bubble',item.text));messages.append(row);messages.scrollTop=messages.scrollHeight;
    }
    typing.hidden=true;next.hidden=false;
  };
  let notification;
  if(scene.notification){notification=button('',open,'notification');notification.innerHTML='<span class="message-symbol">▤</span><span><small></small><strong></strong></span>';notification.querySelector('small').textContent=`MESSAGES · ${scene.time||'NOW'}`;notification.querySelector('strong').textContent=scene.notification;if(scene.deskPhone){notification.setAttribute('aria-label','Open phone: new message at '+scene.time);}host.append(notification);}else open();
}

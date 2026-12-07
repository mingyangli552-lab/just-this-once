import {el,button} from './dom.js';
export function conflict2UI(host,scene,{signal,onComplete}){
 if(scene.type==='c2-requests'){
  const phone=el('section','phone request-phone');phone.setAttribute('aria-label','Simulated friend requests');phone.append(el('h2','',scene.title));const log=el('div','request-log');log.setAttribute('aria-live','polite');const draft=el('p','request-draft',scene.requests[0].text),controls=el('div','phone-controls');phone.append(log,draft,controls);host.append(phone);let index=0;
  const send=()=>{if(signal.aborted||index>=scene.requests.length)return;const item=scene.requests[index++];const card=el('div','request-card');card.append(el('p','',item.text),el('small','',scene.status));log.append(card);if(index===scene.requests.length){draft.remove();controls.replaceChildren(button('Continue →',onComplete));}else draft.textContent=scene.requests[index].text;};
  controls.append(button(scene.sendLabel,send));return;
 }
 if(scene.meeting){host.classList.add('comfort-hug');const art=el('img','comfort-hug-art');art.src='assets/images/c2-comfort-hug-night.png';art.alt='Mike gently embraces his girlfriend outside the school; she rests against his shoulder and hugs him back.';host.append(art);host.querySelector('.backdrop').style.backgroundImage="url('assets/images/c2-comfort-hug-night.png')";}
 if(scene.waiting){host.append(el('div','nightfall'));const phone=el('div','waiting-phone');phone.setAttribute('aria-label','Phone with no new messages');phone.innerHTML='<span class="quiet-phone-camera"></span><time>21:20</time><span class="quiet-phone-home"></span>';host.append(phone);}
 if(scene.notebook){const book=el('div','mistakes-notebook');book.innerHTML='<span>Mistakes</span><small>NOTEBOOK</small><i></i><i></i><i></i>';host.append(book);}
 const panel=el('section','c2-narration');panel.setAttribute('aria-label',scene.lines[0].from==='mike'?'Mike’s thoughts':'Scene description');const text=el('p');text.setAttribute('aria-live','polite');const controls=el('div');panel.append(text,controls);host.append(panel);let index=0;
 function advance(){if(signal.aborted)return;const line=scene.lines[index++];text.textContent=line.text;host.dataset.beat=index;host.classList.toggle('hugging',line.pose==='hug');host.classList.toggle('calming',line.pose==='calm');if(scene.waiting){host.style.setProperty('--night',String(.2+index*.12));host.classList.toggle('looking-out',index<=3);host.classList.toggle('checking-phone',index>3);}controls.replaceChildren(button('Continue →',index===scene.lines.length?onComplete:advance));}
 advance();
}

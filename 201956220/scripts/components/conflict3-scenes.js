import {el,button} from './dom.js';
export function guiltUI(host,scene,{signal,onComplete}){
 const phone=el('aside','notification last-message-card');phone.setAttribute('aria-label','Her last message');const symbol=el('span','message-symbol','▤'),content=el('span');content.append(el('small','','MESSAGES · 17:42'),el('strong','',scene.lastMessage));phone.append(symbol,content);host.append(phone);
 const panel=el('section','c2-narration');panel.setAttribute('aria-label','Mike’s thoughts');const copy=el('p');copy.setAttribute('aria-live','polite');const controls=el('div');panel.append(copy,controls);host.append(panel);let index=0;
 function advance(){if(signal.aborted)return;copy.textContent=scene.lines[index++].text;host.classList.toggle('phone-down',index>1);controls.replaceChildren(button('Continue →',index===scene.lines.length?onComplete:advance));}
 advance();
}

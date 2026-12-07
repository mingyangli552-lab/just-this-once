import {el,button,wait} from './dom.js';
export function questionUI(host,pages,{onExplore,onFinish}){
 const panel=el('div','center-copy quote-copy');const copy=el('h1');copy.setAttribute('aria-live','polite');const controls=el('div','actions');panel.append(copy,controls);host.append(panel);let index=0;
 const advance=()=>{copy.textContent=pages[index++];controls.replaceChildren();if(index<pages.length)controls.append(button('Continue →',advance));else controls.append(button('Explore What If...?',onExplore),button('Finish Story',onFinish,'button secondary'));};advance();
}
export function snackArt(host,src,cls='if-snacks') {const image=el('img',cls);image.src=src;image.alt='Open food bag with fruit, biscuits and a hamburger';host.append(image);return image;}
export function ifUI(host,scene,{signal,onComplete}){
 if(scene.type==='if-gift'){
  const bag=snackArt(host,scene.closedBag,'if-snacks gift-prop');bag.alt='Folded kraft paper food bag';
  const open=button('',async()=>{if(open.disabled)return;open.disabled=true;host.classList.add('bag-opened');open.remove();bag.src=scene.snacks;bag.alt='Open food bag with fruit, biscuits and a hamburger';const panel=el('section','if-narration');panel.append(el('p','',scene.thought));const next=button('Continue →',onComplete);next.disabled=true;panel.append(next);host.append(panel);if(await wait(matchMedia('(prefers-reduced-motion: reduce)').matches?0:1100,signal))next.disabled=false;},'hotspot gift-hotspot');
  open.setAttribute('aria-label',scene.openLabel);open.innerHTML='<span class="hotspot-ring" aria-hidden="true"></span>';const label=el('span','gift-label',scene.openLabel);open.append(label);host.append(open);return;
 }
 if(scene.type==='if-return'){
  host.classList.add('desk-return-pan');const dock=el('div','continue-dock');dock.append(button('Continue →',onComplete));host.append(dock);return;
 }
 if(scene.snacks)snackArt(host,scene.snacks);
 const panel=el('section','if-narration');panel.setAttribute('aria-label','Mike’s thoughts');const copy=el('p');copy.setAttribute('aria-live','polite');const controls=el('div');panel.append(copy,controls);host.append(panel);let index=0;
 const advance=()=>{if(signal.aborted)return;copy.textContent=scene.lines[index++];controls.replaceChildren(button('Continue →',index===scene.lines.length?onComplete:advance));};advance();
}

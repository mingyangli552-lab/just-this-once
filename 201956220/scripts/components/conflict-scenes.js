import {el,button,wait} from './dom.js';
import {character} from './inner-conflict.js';

export function soloUI(host,scene,{signal,onComplete}){
 const panel=el('section','solo-panel');panel.setAttribute('aria-label','Mike’s thoughts');
 const speech=el('div','speech');speech.setAttribute('aria-live','polite');
 const actor=el('div',`solo-actor actor ${scene.turns[0].speaker}`),controls=el('div','solo-controls');
 actor.append(speech);panel.append(actor,controls);host.append(panel);let index=0,leaving=false;
 function advance(){if(leaving||signal.aborted)return;const turn=scene.turns[index++];speech.textContent=turn.text;actor.querySelector('.character')?.remove();const art=character(turn.speaker,turn.expression);art.classList.add(turn.gesture||'still');actor.append(art);controls.replaceChildren(button(index===scene.turns.length?'Continue →':'Next thought →',index===scene.turns.length?leave:advance));controls.querySelector('button').focus({preventScroll:true});}
 async function leave(){if(leaving)return;leaving=true;panel.classList.add('leaving');if(await wait(350,signal))onComplete();}
 advance();
}
export function dateUI(host,scene,{signal,onComplete}){
 const camera=button('',takePhoto,'date-camera');camera.setAttribute('aria-label','Take a photo together');camera.innerHTML='<span class="hotspot-ring" aria-hidden="true"></span><svg viewBox="0 0 100 80" aria-hidden="true"><defs><linearGradient id="camera-body" x2=".6" y2="1"><stop stop-color="#e5dfcd"/><stop offset="1" stop-color="#b5b4a7"/></linearGradient><linearGradient id="camera-lens" x2="1" y2="1"><stop stop-color="#8eabb5"/><stop offset="1" stop-color="#354f60"/></linearGradient></defs><path d="M15 28L22 19H39L44 11H65L72 20H90V65L82 73H15Z" fill="#536875" stroke="#3e5260" stroke-width="2"/><path d="M8 27H30L36 17H59L66 27H82V73H8Z" fill="url(#camera-body)" stroke="#60747b" stroke-width="2"/><path d="M8 27L16 20H36L30 27M59 17L66 11L72 20L66 27M82 27L90 20V65L82 73" fill="#82928f" stroke="#60747b" stroke-width="2"/><path d="M12 31H78" stroke="#f8efdc" stroke-width="2"/><rect x="17" y="23" width="12" height="5" rx="2" fill="#40546e"/><rect x="14" y="35" width="12" height="7" rx="1" fill="#eee8cf"/><ellipse cx="49" cy="52" rx="21" ry="22" fill="#405663"/><ellipse cx="45" cy="52" rx="20" ry="21" fill="#c0c8c0" stroke="#566e7b" stroke-width="2"/><ellipse cx="45" cy="52" rx="15" ry="16" fill="url(#camera-lens)"/><ellipse cx="45" cy="52" rx="9" ry="10" fill="#263f51"/><ellipse cx="41" cy="47" rx="4" ry="5" fill="#c0d6d7" opacity=".5"/><path d="M13 69H78" stroke="#82918d" stroke-width="2"/></svg>';host.append(camera);let taken=false;
 async function takePhoto(){if(taken)return;taken=true;camera.disabled=true;host.classList.add('photo-flash');if(!await wait(320,signal))return;camera.remove();const photo=el('div','date-photo');const img=el('img');img.src=scene.photo;img.alt='Mike and his girlfriend enjoying hotpot together';photo.append(img,button('Continue →',onComplete));host.append(photo);photo.querySelector('button').focus();}
}
export function conversationUI(host,scene,{onComplete}){
 const panel=el('section','conversation-panel');const speaker=el('span','eyebrow'),copy=el('p'),controls=el('div');copy.setAttribute('aria-live','polite');panel.append(speaker,copy,controls);host.append(panel);let index=0;
 function advance(){const line=scene.lines[index++];speaker.textContent=line.from==='her'?'Girlfriend':'Mike';copy.textContent=line.text;controls.replaceChildren(button(index===scene.lines.length?'Back to school →':'Continue →',index===scene.lines.length?onComplete:advance));}
 advance();
}
export function distractionUI(host,scene,{onComplete}){
 const sheet=el('section','unfinished-paper');const clock=el('div','study-time');clock.setAttribute('aria-live','polite');const heading=el('h2');const problem=el('img','handwritten-problem');problem.src=scene.problemArt;problem.alt=scene.problem;heading.append(problem);sheet.append(clock,el('span','eyebrow','MATHEMATICS'),heading);
 const attempts=el('div','attempts');attempts.setAttribute('aria-live','polite');const controls=el('div');sheet.append(attempts,controls);host.append(sheet);let index=0;
 function advance(){const step=scene.attempts[index++];clock.textContent=step.time;const answer=el('p',step.crossed?'crossed-answer':'unfinished-answer');const ink=el('img','handwritten-answer');ink.src=step.art;ink.alt=step.answer;answer.append(ink);attempts.append(answer);if(index===scene.attempts.length){sheet.append(el('p','distraction-reflection',scene.copy));controls.replaceChildren(button('Continue →',onComplete));}else controls.replaceChildren(button('Try again →',advance));}
 advance();
}

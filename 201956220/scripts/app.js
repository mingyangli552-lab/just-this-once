import {storyHistory,playback} from './history.js';
import {ifUI,questionUI,snackArt} from './components/if-scenes.js';
import {questionPages} from './data/if-line.js';
import {guiltUI} from './components/conflict3-scenes.js';
import {conflict2UI} from './components/conflict2-scenes.js';
import {scenes,assets} from './data/story.js';
import {state} from './state.js';
import {el,button,wait} from './components/dom.js';
import {chatUI} from './components/chat.js';
import {innerConflict} from './components/inner-conflict.js';
import {soloUI,dateUI,conversationUI,distractionUI} from './components/conflict-scenes.js';
const stage=document.querySelector('#stage'), info=document.querySelector('#info-dialog');
let currentId=null,controller=new AbortController(),busy=false,afterInfo=null;
let infoLines=[],infoIndex=0;
info.addEventListener('cancel',event=>{if(infoIndex<infoLines.length-1)event.preventDefault();});
document.querySelector('#close-info').onclick=()=>{if(infoIndex<infoLines.length-1){document.querySelector('#info-copy').textContent=infoLines[++infoIndex];}else info.close();};
info.addEventListener('close',()=>{document.querySelector('.topbar').prepend(document.querySelector('#story-back'));const action=afterInfo;afterInfo=null;action?.();});
const restartDialog=document.querySelector('#restart-dialog');
document.querySelector('#restart').onclick=()=>restartDialog.showModal();
document.querySelector('#cancel-restart').onclick=()=>restartDialog.close();
document.querySelector('#confirm-restart').onclick=()=>{restartDialog.close();restart();};
function restart(){history.reset();state.reset();go('start');}
function showInfo(data,onClose){document.querySelector('#info-title').textContent=data.title;const lines=data.lines||[data.text];infoLines=[];for(let i=0;i<lines.length;i+=2)infoLines.push(lines.slice(i,i+2).join('\n\n'));infoIndex=0;document.querySelector('#info-copy').textContent=infoLines[0];info.querySelector('.opening-photo-preview')?.remove();if(data.photo){const photo=el('img','opening-photo-preview');photo.src=data.photo;photo.alt='Mike and his girlfriend together by the sea';photo.width=1254;photo.height=1254;document.querySelector('#info-title').after(photo);}afterInfo=onClose;info.prepend(document.querySelector('#story-back'));info.showModal();}
function deskCamera(bg,camera){const host=bg.parentElement,w=host.clientWidth,h=host.clientHeight,mobile=w<=520;const sourceHeight=mobile?1400:1000;const scale=Math.max(h*(mobile?1.04:1.12)/sourceHeight,w*1.5/2200),iw=2200*scale,ih=sourceHeight*scale;const target=camera==='right'?1708:725;const x=Math.max(w-iw,Math.min(0,w*(mobile?.5:camera==='right'?.56:.42)-target*scale));const y=(h-ih)/2;bg.style.backgroundImage=`url('${bg.dataset.art!=='desk'?(mobile?assets[bg.dataset.art+'Mobile']:assets[bg.dataset.art]):(bg.dataset.opening==='yes'?(mobile?'assets/images/opening-desk-mobile.svg':'assets/images/opening-desk.svg'):(mobile?assets.deskMobile:assets.desk))}')`;bg.style.backgroundSize=`${iw}px ${ih}px`;bg.style.backgroundPosition=`${x}px ${y}px`;const hot=host.querySelector('.hotspot');if(hot?.classList.contains('calendar-couple-photo')){hot.style.setProperty('--photo-width',`${135*scale}px`);hot.style.setProperty('--x',`${Math.min(w-70,Math.max(w*.78,x+2070*scale))}px`);hot.style.setProperty('--y',`${y+(575+(mobile?220:0))*scale}px`);}else if(hot){hot.style.setProperty('--x',`${x+target*scale}px`);hot.style.setProperty('--y',`${y+((camera==='right'?537:570)+(mobile?220+(camera==='right'?0:160):0))*scale}px`);}}
function backdrop(host,art,camera){const bg=el('div',`backdrop ${art} ${camera||''}`);bg.style.backgroundImage=`url('${assets[art]}')`;bg.setAttribute('aria-hidden','true');host.append(bg,el('div','scene-shade'));if(art==='desk'||art==='studyDesk'||art==='ifNotebook'){bg.dataset.opening=host.classList.contains('opening-scene')?'yes':'';bg.dataset.art=art;bg.dataset.camera=camera||'left';const observer=new ResizeObserver(()=>deskCamera(bg,bg.dataset.camera));observer.observe(host);controller.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});deskCamera(bg,camera);}return bg;}
function sceneTitle(host,s){const top=el('div','scene-heading');top.append(el('span','eyebrow',s.section),el('h1','',s.title));host.append(top);}
function anchorImageHotspot(host,hot,config,signal){
  if(!config.imagePoint)return;
  const position=()=>{
    const w=host.clientWidth,h=host.clientHeight,scale=Math.max(w/1600,h/900);
    const [x,y]=w<=520&&config.mobileImagePoint?config.mobileImagePoint:config.imagePoint;
    hot.style.setProperty('--x',`${(w-1600*scale)/2+x*scale}px`);
    hot.style.setProperty('--y',`${(h-900*scale)/2+y*scale}px`);
  };
  const observer=new ResizeObserver(position);observer.observe(host);
  signal.addEventListener('abort',()=>observer.disconnect(),{once:true});position();
}
function nextButton(host,s){const dock=el('div','continue-dock');const b=button(`${s.continueLabel||'Continue'} →`,()=>go(s.next));dock.append(b);host.append(dock);return b;}
async function go(id,restore=false){
  if((busy&&!restore)||!scenes[id])return;if(restore){afterInfo=null;if(info.open){info.close();}restartDialog.close();}busy=true;controller.abort();controller=new AbortController();const signal=controller.signal;
  const s=scenes[id],isPan=!restore&&currentId==='exam'&&id==='calendar';
  if(isPan){const bg=stage.querySelector('.backdrop');bg.dataset.camera='right';stage.querySelector('.hotspot')?.remove();stage.querySelector('.continue-dock')?.remove();deskCamera(bg,'right');await wait(900,signal);}else if(currentId){stage.classList.add('fading');await wait(230,signal);}
  if(!playback.restoring)document.body.classList.remove('history-restored');currentId=id;history.enter(id);stage.replaceChildren();stage.dataset.scene=id;document.body.classList.toggle('warm',!!s.warm);document.querySelector('#chapter-label').textContent=s.section;document.querySelector('#restart').hidden=id==='start';
  const host=el('section',`scene scene-${s.type}`);stage.append(host);
  if(id.startsWith('c1-'))host.classList.add('conflict-one');
  if(id.startsWith('c2-'))host.classList.add('conflict-two');
  if(id.startsWith('c3-')){host.classList.add('conflict-three');host.dataset.firstChoice=state.choices.conflict1||'none';host.dataset.secondChoice=state.choices.conflict2||'none';}
  if(id.startsWith('if-'))host.classList.add('if-line');
  if(s.evening)host.classList.add('evening');
  if(s.type==='cover'){
    backdrop(host,'gate');host.querySelector('.backdrop').style.backgroundImage="url('assets/images/school-poster.jpeg')";
    const content=el('div','cover-copy');content.innerHTML='<div class="eyebrow"><span class="tiny-line"></span> A FIRST-PERSON DIGITAL STORY</div><h1>Just This<br><em>Once.</em></h1><p class="cover-themes">Love. Compromise. Personal boundaries.</p>';
    content.append(button('Start the story   ↗',()=>{state.reset();go(s.next);},'button start-button'));
    content.querySelector('.cover-themes').textContent=s.subtitle;if(s.intro)content.append(el('p','opening-intro',s.intro));content.querySelector('.start-button').textContent=s.enter;
    host.append(content);
    const caption=el('div','cover-caption');caption.innerHTML='<span>01 / THE SCHOOL GATE</span><span>A story about love and personal boundaries</span>';host.append(caption);
  }else if(s.type==='explore'){
    const opening=['gate','building','classroom','exam','calendar'].includes(id);if(opening)host.classList.add('opening-scene',`opening-${id}`);const bg=backdrop(host,s.art,s.camera);
    if(s.artLabel){bg.removeAttribute('aria-hidden');bg.setAttribute('role','img');bg.setAttribute('aria-label',s.artLabel);}
    sceneTitle(host,s);
    const next=nextButton(host,s);next.hidden=id!=='exam';
    if(id!=='exam'){
    const hot=button('',()=>{host.classList.add('object-focused');showInfo(s.hotspot,()=>{host.classList.remove('object-focused');next.hidden=false;hot.classList.add('visited');hot.setAttribute('aria-label',s.hotspot.label+' · viewed');});}, 'hotspot');hot.setAttribute('aria-label',s.hotspot.label);hot.style.setProperty('--x',s.hotspot.x+'%');hot.style.setProperty('--y',s.hotspot.y+'%');hot.innerHTML='<span class="hotspot-ring" aria-hidden="true"></span>';if(s.hotspot.photo){hot.classList.add('calendar-couple-photo');const photo=el('img');photo.src=s.hotspot.photo;photo.alt='Mike and his girlfriend';photo.width=1254;photo.height=1254;hot.replaceChildren(photo);}host.append(hot);anchorImageHotspot(host,hot,s.hotspot,signal);}

  }else if(s.type==='chat'){
    backdrop(host,s.art);sceneTitle(host,s);if(s.giftVisible)snackArt(host,'assets/images/if-food-bag.png');
    const previousChoice=s.readChoice?state.choices[s.readChoice]:null;
    if(s.readChoice)host.dataset.previousChoice=previousChoice||'none';
    chatUI(host,s,{signal,previousChoice,onComplete:()=>go(s.next)});
  }else if(s.type==='inner'){
    backdrop(host,s.art||'classroom');if(s.pausedMessages){const paused=el('div','paused-chat');for(const item of s.pausedMessages)paused.append(el('p','bubble',item.text));host.append(paused);}innerConflict(host,s,{signal,onChoice:value=>{state.choose(s.choiceKey,value);go(s.branches[value]);},onComplete:()=>go(s.next)});
  }else if(['solo','date','conversation','distraction'].includes(s.type)){
    backdrop(host,s.art);sceneTitle(host,s);
    const renderers={solo:soloUI,date:dateUI,conversation:conversationUI,distraction:distractionUI};renderers[s.type](host,s,{signal,onComplete:()=>go(s.next)});
  }else if(s.type==='c2-beats'||s.type==='c2-requests'){backdrop(host,s.art);sceneTitle(host,s);conflict2UI(host,s,{signal,onComplete:()=>go(s.next)});
  }else if(s.type==='c3-guilt'){backdrop(host,s.art);sceneTitle(host,s);guiltUI(host,s,{signal,onComplete:()=>go(s.next)});
  }else if(s.type==='question'){questionUI(host,questionPages,{onExplore:()=>go('if-rewind'),onFinish:()=>go('finish')});
  }else if(['if-thoughts','if-gift','if-return'].includes(s.type)){backdrop(host,s.art);sceneTitle(host,s);ifUI(host,s,{signal,onComplete:()=>go(s.next)});
  }else if(s.type==='result'){
    backdrop(host,'desk');const paper=el('div','result-paper');paper.innerHTML='<span class="eyebrow">FIRST MOCK EXAMINATION</span><h1>Results</h1><div class="paper-rule"></div>';
    const mark=el('img','result-mark');
    mark.src=s.scoreArt;
    const total=s.subjects.reduce((sum,subject)=>sum+subject.mark,0);
    const maximum=s.subjects.reduce((sum,subject)=>sum+subject.maximum,0);
    mark.alt=[`Total ${total}/${maximum}`,...s.subjects.map(subject=>`${subject.name} ${subject.mark}/${subject.maximum}`)].join('. ');
    paper.append(mark,button('Continue →',()=>go(s.next)));host.append(paper);
  }else{
    if(s.type==='transition')backdrop(host,'classroom');
    const content=el('div',`center-copy ${s.type==='reflection'?'quote-copy':''}`);
    content.append(el('span','eyebrow',s.section));
    if(s.type==='rewind'){const rewind=el('div','rewind-art');rewind.innerHTML='<span>↶</span><i></i><i></i>';host.append(rewind);}
    content.append(el('h1','',s.title));
    const actions=el('div','actions');
    if(['finish','reflection'].includes(s.type)){actions.append(button(s.restartLabel||'Restart Story ↺',restart));}
    else actions.append(button('Continue →',()=>go(s.next)));
    content.append(actions);host.append(content);
  }
  stage.classList.remove('fading');busy=false;if(id.startsWith('c1-')||id.startsWith('if-')||id==='question')window.scrollTo({top:0,behavior:'instant'});
  // Move keyboard focus to the new scene without adding a visible focus ring.
  const heading=host.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
}
const history=storyHistory({stage,dialog:info,back:document.querySelector('#story-back'),state,render:id=>go(id,true),isBusy:()=>busy});
go('start');

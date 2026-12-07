import {ifScenes} from './if-line.js';
import {conflict3Scenes} from './conflict3.js';
import {conflict2Scenes} from './conflict2.js';
import {conflict1Scenes} from './conflict1.js';
const notebookDesk = 'assets/images/if-notebook.svg';
const notebookDeskMobile = 'assets/images/if-notebook-mobile.svg';
export const assets = {
  studyDesk:notebookDesk,studyDeskMobile:notebookDeskMobile,
  ifNotebook:notebookDesk,ifNotebookMobile:notebookDeskMobile,
  gate:'assets/images/opening-gate-depth.svg', building:'assets/images/opening-building-depth.svg',
  classroom:'assets/images/classroom.svg', desk:notebookDesk,deskMobile:notebookDeskMobile,
  reception:'assets/images/if-reception-open.svg',hotpot:'assets/images/hotpot-restaurant-muted.png',
};
export const scenes = {
  ...conflict1Scenes,
  ...conflict2Scenes,
  ...conflict3Scenes,
  ...ifScenes,
  start:{type:'cover',section:'AN INTERACTIVE STORY',title:'Just This Once',subtitle:'Love, time, and the quiet cost of repeated compromise.',intro:'',enter:'Start',next:'gate'},
  gate:{type:'explore',section:'01 / INTRODUCTION',title:'School Gate',art:'gate',hotspot:{label:'Explore the gate',x:55,y:63,title:'Background',lines:['I went to a boarding high school in China.','We could only go home once every two weeks.','We left school at 5 pm on Saturday and had to return by 5 pm on Sunday.','After travelling home and back, we had less than a day of freedom.']},next:'building'},
  building:{type:'explore',section:'01 / INTRODUCTION',title:'Teaching Building',art:'building',hotspot:{label:'Look inside',x:52,y:54,imagePoint:[797,592],title:'Background',lines:['Exams were a regular part of our school life.','We had weekly tests, monthly exams, and three major mock exams before the Gaokao.','Our first major mock exam was coming soon.']},next:'classroom'},
  classroom:{type:'explore',section:'01 / INTRODUCTION',title:'Classroom',art:'classroom',hotspot:{label:'Look at the blackboard',x:55,y:63,imagePoint:[800,390],title:'Gaokao',lines:['For every high school student, the Gaokao is the most important exam of those three years — it determines whether you can get into a good university.','There are 200 days left until the Gaokao.']},next:'exam'},
  exam:{type:'explore',section:'01 / INTRODUCTION',title:'On my desk',art:'desk',camera:'left',artLabel:'Mock exam targets. Target: 550/750. Last exam: 500/750. Chinese 100/150, Mathematics 109/150, English 114/150, Politics 66/100, History 81/100, Geography 80/100. Planned total: 550/750.',next:'calendar',continueLabel:'Look right'},
  calendar:{type:'explore',section:'01 / INTRODUCTION',title:'November 20',art:'desk',camera:'right',hotspot:{photo:'assets/images/couple-photo.png',label:'View our couple photo',x:56,y:54,title:'November 20',lines:['10 more days until the next break.','I really missed my girlfriend.']},next:'c1-chat',continueLabel:'Enter the story'},
  reality:{type:'result',section:'05 / REALITY',title:'The mock examination',scoreArt:'assets/images/mock-score-480.svg',subjects:[
    {name:'Mathematics',mark:110,maximum:150},
    {name:'English',mark:90,maximum:150},
    {name:'Chinese',mark:100,maximum:150},
    {name:'Politics',mark:50,maximum:100},
    {name:'History',mark:60,maximum:100},
    {name:'Geography',mark:70,maximum:100},
  ],next:'question'},
  question:{type:'question',section:'06 / A QUESTION TO TAKE WITH YOU',title:'How can repeated compromises for love gradually pull us away from our personal goals and sense of self?'},
  finish:{type:'finish',section:'JUST THIS ONCE',title:'Thank you for reading.'},
};

const line=(from,text,time)=>({from,text,...(time?{time}:{}),delay:550});
const thought=(speaker,text,expression,gesture)=>({speaker,text,expression,gesture});
const opening=[
 line('her','Babe, are you busy? Can we meet up on Saturday?','17:00'),
 line('mike','Sorry, I was working on some questions.','17:15'),
 line('her','There you are! I miss you so much. Are you done now?'),
 line('mike','I need to check my plans for Saturday…'),
 line('her','But you promised… 🥺'),
 line('her','You only need to come out after class.'),
];
const section='02 / CONFLICT ONE';
const chat=(title,messages,next,extra={})=>({type:'chat',section,title,art:'desk',time:'17:15',mode:'manual',contact:'Honey',messages,next,...extra});
export const conflict1Scenes={
 'c1-chat':chat('The first message',opening,'c1-inner',{time:'17:00',notification:'Babe, are you busy?',deskPhone:true}),
 'c1-inner':{type:'inner',section,title:'Two sides of the same mind',art:'desk',lightDebate:true,pausedMessages:opening.slice(-2),choicePrompt:'What should I do?',choiceLabels:{meet:'Meet Her',dontMeet:'Stay and Study'},choiceKey:'conflict1',branches:{meet:'c1-meet',dontMeet:'c1-stay'},turns:[
  thought('rational','Absolutely not! The first mock exam matters to every final-year student!','firm','adjust-glasses'),
  thought('emotional','But you’re not someone who breaks promises. You said you would, so you should go!','insistent','wave'),
  thought('rational','She knows how important the mock exam is. She should understand why this is hard for me!','weary','adjust-glasses'),
  thought('emotional','It’s just one evening of self-study! Go after class and study the next day. You’ll still have time!','insistent','wave'),
  thought('rational','I’d have to call my parents first to get permission to leave. That takes time too, you know.','skeptical','sigh'),
  thought('emotional','That only takes a few minutes! Do you really want to break your promise?','insistent','wave'),
 ]},
 'c1-meet':chat('The promise',[
  line('mike','I’ve thought about it. Shall we meet on Saturday?'),
  line('her','Really, babe? Can we go for hotpot?'),
  line('mike','Of course. See you Saturday afternoon.'),
  line('her','I love you so much! ❤️'),
 ],'c1-date',{historyMessages:opening}),
 'c1-date':{type:'date',section,title:'Saturday, together',art:'hotpot',photo:'assets/images/hotpot-couple-photo-muted.png',next:'c1-goodbye'},
 'c1-goodbye':{type:'conversation',section,title:'After dinner',art:'hotpot',lines:[
  line('her','Thank you for spending today with me. Go get some studying done!'),
  line('mike','I will. Head home soon, and get back safely.'),
 ],next:'c1-home'},
 'c1-home':{type:'solo',section,title:'Back at my desk',art:'studyDesk',evening:true,turns:[
  thought('rational','Sigh… After that dinner, there’s hardly any time left for homework.','weary','sigh'),
  thought('rational','Maths is first thing tomorrow. I’d better finish that first.','thoughtful','adjust-glasses'),
  thought('rational','I’ll have to take the rest back to the dorm…','weary','sigh'),
 ],next:'c1-merge'},
 'c1-stay':chat('The refusal',[
  line('mike','I’m sorry, I really can’t come out that day…'),
  line('her','You wouldn’t miss any classes. Isn’t the evening just self-study?'),
  line('mike','But… I’ve got so much to revise.'),
  line('her','You could have dinner with me and go back. You’d still have time.'),
  line('mike','Getting permission to leave is a hassle… You know that.'),
  line('her','Okay, okay. I get it.'),
  line('her','Then go study, you promise-breaker! 😤'),
 ],'c1-guilt',{historyMessages:opening}),
 'c1-guilt':{type:'solo',section,title:'Evening self-study',art:'studyDesk',evening:true,turns:[
  thought('emotional','Look at you. You made a promise and couldn’t keep it!','worried','sigh'),
  thought('emotional','It was only one evening. It’s not like you see her every day.','worried','sigh'),
  thought('emotional','Being in a relationship takes effort…','worried','sigh'),
 ],next:'c1-distraction'},
 'c1-distraction':{type:'distraction',section,title:'The same question',art:'studyDesk',evening:true,problem:'f(x) = 2x + 3. Find f(4).',problemArt:'assets/images/distracted-question.svg',attempts:[{time:'20:10',answer:'f(4) = 9',art:'assets/images/distracted-wrong.svg',crossed:true},{time:'20:18',answer:'f(4) = 2 × 4 + 3',art:'assets/images/distracted-substitution.svg',crossed:false},{time:'20:26',answer:'f(4) = …',art:'assets/images/distracted-unfinished.svg',crossed:false}],copy:'I stayed at school, but I still haven’t finished the revision I planned.',next:'c1-merge'},
 'c1-merge':{type:'transition',section,title:'A few days later...',next:'c2-chat'},
};

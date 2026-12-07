// Approved English: preserve exact wording and message boundaries.
const section='07 / WHAT IF...?';
const l=(from,text,extra={})=>({from,text,...extra});
const chat=(title,messages,next,extra={})=>({type:'chat',section,title,art:'studyDesk',warm:true,mode:'manual',contact:'Honey',time:'19:24',messages,next,...extra});
const thoughts=(title,lines,next,extra={})=>({type:'if-thoughts',section,title,art:'studyDesk',warm:true,lines,next,...extra});
export const ifScenes={
 'if-rewind':{type:'rewind',section,title:'What If...?',warm:true,next:'if-talk'},
 'if-talk':chat('The Conversation',[
 l('her','Babe, can we meet this week? I really miss you.'),
 l('mike',"I miss you too. But babe, there's something I want to talk to you about."),
 l('her',"What's wrong?"),
 l('mike',"I've been under a lot of pressure studying for my exams. You know how important the first mock exam is.",{pauseBefore:1000}),
 l('mike',"I really want to spend time with you, but I'm already falling behind with my revision.",{pauseBefore:850}),
 l('mike',"And every time I say no to you, I feel like I've let you down.",{pauseBefore:850}),
 l('her',"I didn't know you felt that way..."),
 l('her',"I just miss you so much. Sometimes when you keep saying you're busy, I start worrying that maybe you don't want to see me anymore."),
 l('mike','Of course I want to see you, babe.'),
 l('mike',"I just really need some time to prepare for the exam right now. Can we spend some proper time together after it's over?"),
 l('her',"Okay... I understand. I don't want to make things even more stressful for you."),
 l('her',"But you have to promise you'll spend lots of time with me after your exam! 😤❤️"),
 l('mike','Hahaha, of course! I promise! ❤️'),
 ],'if-worry',{notification:'Babe, can we meet this week? I really miss you.',deskPhone:true}),
 'if-worry':thoughts('The Conversation',[
 'She said she understood.',"But I still couldn't help worrying...",'Was she really not disappointed?',
 ],'if-days'),
 'if-days':{type:'transition',section,title:'A few days later...',warm:true,next:'if-food'},
 'if-food':chat('A Little Surprise',[
 l('her','Babe! I left something for you at the security office by your school gate. Remember to pick it up after class!'),
 l('mike','Wait, did you come all the way to my school?'),
 l('her','Nooo! I was just passing by! 🙄'),
 l('mike',"Yeah right, hahaha! I'm coming down now!"),
 l('her',"Too late! I've already left! 😝"),
 l('mike',"What? Why didn't you wait for me?"),
 l('her',"You can go and get it whenever you've got time."),
 l('her',"I really wanted to see you, but I know your exam is coming up, so I didn't want to interrupt your revision."),
 l('her','Just focus on your studies! ❤️'),
 ],'if-after-class',{time:'15:35',notification:'Babe! I left something for you at the security office by your school gate. Remember to pick it up after class!',deskPhone:true}),
 'if-after-class':{type:'transition',section,title:'After class',warm:true,next:'if-reception'},
 'if-reception':{type:'if-gift',section,title:'The Gift',art:'reception',warm:true,closedBag:'assets/images/if-food-bag-closed.png',openLabel:'Click to Open',thought:'She remembered all my favourite snacks...',snacks:'assets/images/if-food-bag.png',next:'if-care'},
 'if-care':chat('The Gift',[
 l('her','Babe! I got you some of your favourite snacks!'),
 l('her',"I know you've been under a lot of pressure with studying lately. Make sure you're eating well!"),
 l('her',"Don't study so hard that you forget to eat and get all skinny! ❤️"),
 ],'if-understanding',{art:'reception',time:'16:10',notification:'Babe! I got you some of your favourite snacks!',giftVisible:true,endPause:1100}),
 'if-understanding':thoughts('Understanding',[
 'So she really did understand me.',"I always thought that saying no to meeting up would make her feel like I didn't love her enough.","But she understood me more than I'd imagined.",
 ],'if-reply',{art:'reception',snacks:'assets/images/if-food-bag.png'}),
 'if-reply':chat('Understanding',[
 l('mike','Thank you, babe. This really means a lot to me.'),
 l('mike',"Once my exam is over, we'll definitely spend some proper time together! ❤️"),
 ],'if-classroom',{art:'reception',time:'16:12'}),
 'if-classroom':{type:'if-return',section,title:'Back in the classroom',art:'ifNotebook',warm:true,next:'if-reflection'},
 'if-reflection':{type:'reflection',section,title:'Love is not about endless compromise or constant demands. It is about mutual understanding, respect and support.',warm:true,restartLabel:'Restart Story'},
};
export const questionPages=[
 'How can repeated compromises for love gradually pull us away from our personal goals and sense of self?',
 'That was how my story ended.',
 'But sometimes, I wonder... What if I had told her how I really felt?',
];

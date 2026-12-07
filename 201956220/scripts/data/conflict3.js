const section='04 / CONFLICT THREE';
const l=(from,text,extra={})=>({from,text,...extra});
const t=(speaker,text,expression,extra={})=>({speaker,text,expression,gesture:'sigh',...extra});
const opening=[
 l('her','Babe! Our school’s coming-of-age ceremony is coming up!'),
 l('her','I want to pick out a beautiful dress. Will you come with me?'),
 l('mike','Your coming-of-age ceremony! It’s come around so soon.'),
 l('mike','But babe, my first mock exam is in four days…'),
 l('her','I know, but I really want you to come with me. I won’t take up much of your time!'),
 l('mike','Could you go with your friends? I’m sure they’d help you find something lovely.'),
 l('her','But your opinion matters more to me! I’ve always thought you had better taste than them!'),
 l('her','This ceremony is really special to me. Don’t you want to see me in a dress, babe?'),
 l('mike','Babe, I’d have to get permission to leave during the day. I’d miss my classes…'),
 l('her','Just this once, please…? 🥺'),
];
const decision=[
 l('mike','Babe, I know how much this ceremony means to you. I really want you to wear a dress you love.'),
 l('mike','But my exam is only four days away. I really can’t take a whole day off to come with you.'),
 l('mike','Could you go with your friends and send me photos? I promise I’ll take the time to help you choose.'),
 l('her','Okay… I get it.'),
 l('her','I just wanted you to be there with me that day.'),
 l('mike','I know… I’m sorry, babe.'),
 l('her','Fine. Get on with your work, then. Don’t worry about me.'),
];
export const conflict3Scenes={
 'c3-chat':{type:'chat',section,title:'4 DAYS UNTIL THE FIRST MOCK EXAM',art:'studyDesk',time:'17:35',notification:opening[0].text,deskPhone:true,mode:'manual',contact:'Honey',messages:opening,readChoice:'conflict2',next:'c3-inner'},
 'c3-inner':{type:'inner',section,title:'One last argument',art:'studyDesk',quiet:true,lightDebate:true,pausedMessages:opening.slice(-2),turns:[
 t('rational','Seriously… The mock exam is in four days! Dress shopping, now?','weary'),
 t('emotional','But the ceremony really matters to her! She just wants you by her side.','worried'),
 t('rational','I know it matters! But she could go with her friends. Why do I have to take a whole day off?','weary'),
 t('emotional','Because your opinion matters most to her… She wants you to be part of this moment.','worried'),
 t('rational','I have something important too! The last two times have already cost so much time. I just don’t have the energy anymore.','weary'),
 t('emotional','But… can you really bear to disappoint her?','worried'),
 t('rational','I don’t want to hurt her either…','weary',{pauseBefore:1400}),
 t('rational','But this time, I really can’t say yes.','firm'),
 ],next:'c3-fixed'},
 'c3-fixed':{type:'chat',section,title:'My decision',art:'studyDesk',time:'17:42',mode:'manual',contact:'Honey',messages:decision,endPause:1000,next:'c3-guilt'},
 'c3-guilt':{type:'c3-guilt',section,title:'After putting the phone down',art:'studyDesk',lastMessage:decision.at(-1).text,lines:[
 l('mike','That sounded so cold…'),
 l('mike','She must be really disappointed.'),
 l('mike','I know I can’t go out again this time.'),
 l('mike','Why does it still feel like I’ve done something wrong…?'),
 ],next:'c3-countdown'},
 'c3-countdown':{type:'transition',section,title:'4 DAYS UNTIL THE FIRST MOCK EXAM',next:'reality'},
};

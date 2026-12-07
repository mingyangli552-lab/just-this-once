const l=(from,text,extra={})=>({from,text,...extra});
const t=(speaker,text,expression,gesture)=>({speaker,text,expression,gesture});
const section='03 / CONFLICT TWO';
const chat=(title,messages,next,extra={})=>({type:'chat',section,title,art:'studyDesk',time:'17:20',mode:'manual',contact:'Honey',messages,next,...extra});
const beat=(title,art,lines,next,extra={})=>({type:'c2-beats',section,title,art,lines,next,...extra});
const opening=[
 l('her','Babe, are you busy?'),
 l('her','I had a huge fight with my parents today. They don’t understand what I’m going through. They keep making me do things I don’t want to do.'),
 l('mike','I’m here. What happened? Tell me about it.'),
 l('her','I’m so tired… I don’t want to talk about it right now. I left home. I’m out on my own.'),
 l('mike','What? You went out all by yourself?',{pauseBefore:1200}),
 l('her','I feel awful… Can you come and be with me? I really miss you…'),
 l('mike','Babe, this is so sudden…'),
 l('her','Can’t you…?'),
];
export const conflict2Scenes={
 'c2-chat':chat('An unexpected message',opening,'c2-inner',{notification:'Babe, are you busy?',deskPhone:true,readChoice:'conflict1'}),
 'c2-inner':{type:'inner',section,title:'Two sides of the same mind',art:'studyDesk',lightDebate:true,intense:true,pausedMessages:opening.slice(-2),choicePrompt:'What should I do?',choiceLabels:{meet:'Go and See Her',dontMeet:'Stay at School'},choiceKey:'conflict2',branches:{meet:'c2-meet',dontMeet:'c2-stay'},turns:[
 t('rational','Sigh… She’s old enough to know better. Why is she acting like a little kid…?','weary','sigh'),
 t('emotional','So what if she’s grown up? Isn’t she still your baby?','insistent','wave'),
 t('rational','I mean she’s being impulsive! She doesn’t think about the consequences. Doesn’t everyone argue with their parents?','firm','adjust-glasses'),
 t('emotional','But she’s really upset! Something must have hurt her for her to turn to you. How can you be so cold?','insistent','wave'),
 t('rational','I’m not being cold! I’m trying my best to comfort her! Once she’s had some time outside and calmed down, she’ll go home!','firm','wave'),
 t('emotional','Wow… You really are heartless!','insistent','wave'),
 ]},
 'c2-meet':chat('Going to see her',[
 l('mike','Babe, don’t be scared. Where are you? I’ll call my parents now and ask them to help me get permission to leave.'),
 l('her','Really…? Would that be too much trouble?'),
 l('mike','It’s okay. I’m really worried about your safety. I wouldn’t be able to focus anyway.'),
 l('her','You’re so good to me, babe… I’ll get a taxi to your school now. I want to see you soon.'),
 l('mike','Okay. See you in an hour.'),
 ],'c2-permission'),
 'c2-permission':beat('Permission to leave','studyDesk',[
 l('scene','A call to my parents. Permission from my teacher. Then, a wait.'),
 l('scene','One hour later, near school.'),
 ],'c2-meeting'),
 'c2-meeting':beat('Near the school','gate',[
 l('scene','I hold her close.',{pose:'hug'}),
 l('scene','As I comfort her, she tells me what happened. It doesn’t seem as serious as I first imagined.',{pose:'calm'}),
 l('scene','I encourage her to contact her parents and tell them where she is. We both begin to calm down.',{pose:'calm'}),
 ],'c2-after',{meeting:true}),
 'c2-after':chat('After the meeting',[
 l('her','Babe, I’m sorry… I was being selfish today. I took you away from studying.'),
 l('mike','It’s okay. I should be there for you.'),
 l('mike','But try not to act so impulsively next time. Your parents were worried for so long.'),
 l('her','I will. Thank you, Mike. Go get some studying done.'),
 ],'c2-home',{time:'18:40'}),
 'c2-home':beat('Back to unfinished work','studyDesk',[
 l('mike','It wasn’t anything major, but she really did act impulsively today. At least she’s realised that too.'),
 l('mike','Sigh… I haven’t finished today’s homework. Again. I haven’t gone over my mistakes in my notebook either.'),
 l('mike','Okay… I’ll start with the mistakes notebook.'),
 ],'c2-merge',{evening:true,notebook:true}),
 'c2-stay':chat('Staying at school',[
 l('mike','Babe… I really can’t get out.'),
 l('mike','Take a moment to calm down and talk it through with your parents. You can work it out.'),
 l('mike','They must be worried too, not knowing where you are.'),
 l('her','Why can’t you come and be with me…? How is any of this supposed to help!'),
 l('her','I thought you’d come to me without a second thought…'),
 l('mike','Babe, I know you’re upset. But arguing with your parents is normal…'),
 l('her','I don’t need you here anymore.'),
 l('her','Leave me alone.'),
 l('mike','Babe, please don’t do this…',{failed:true}),
 ],'c2-requests',{failureText:'Message not sent. You have been removed from this person’s contacts.'}),
 'c2-requests':{type:'c2-requests',section,title:'Friend requests',art:'studyDesk',requests:[
 l('mike','Babe, I’m sorry. Please don’t shut me out.'),
 l('mike','I’m really worried about you. Could you add me back?'),
 ],status:'Sent · No response',sendLabel:'Send friend request',next:'c2-wait'},
 'c2-wait':beat('Waiting in silence','studyDesk',[
 l('mike','Sigh… It’s been three or four hours.'),
 l('mike','Why won’t she answer me…?'),
 l('mike','She’s so stubborn. What if she doesn’t go home tonight?'),
 l('mike','Where would she even go…?'),
 l('mike','If I’d known… I would have gone to see her.'),
 ],'c2-reconnection',{evening:true,waiting:true}),
 'c2-reconnection':{type:'transition',section,title:'Restoring contact',next:'c2-merge'},
 'c2-merge':{type:'transition',section,title:'Some time later...',next:'c3-chat'},
};

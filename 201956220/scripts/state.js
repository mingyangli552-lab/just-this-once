const KEY='jto-phase1-v1';
let choices={conflict1:null,conflict2:null};
try {const saved=JSON.parse(sessionStorage.getItem(KEY));for(const key of Object.keys(choices))if(['meet','dontMeet'].includes(saved?.[key]))choices[key]=saved[key];}catch{}
export const state={
  get choices(){return {...choices};},
  choose(key,value){if(!(key in choices)||!['meet','dontMeet'].includes(value))throw new Error('Invalid choice');choices[key]=value;try{sessionStorage.setItem(KEY,JSON.stringify(choices));}catch{}},
  restore(saved){for(const key of Object.keys(choices))choices[key]=['meet','dontMeet'].includes(saved?.[key])?saved[key]:null;try{sessionStorage.setItem(KEY,JSON.stringify(choices));}catch{}},
  reset(){choices={conflict1:null,conflict2:null};try{sessionStorage.removeItem(KEY);}catch{}},
};

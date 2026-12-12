export const FOODS=[['Pancake',3,30],['Œuf',4,40],['Saucisse',5,50],['Poisson',6,60],['Dorayaki',7,100]];
export const STEP=50;
export class Kitchen {
 constructor(mode='A',random=Math.random){this.mode=mode;this.random=random;this.reset();}
 reset(){Object.assign(this,{state:'READY',score:0,lives:3,column:1,t:0,foods:[],nextSpawn:0,nextBonus:500,reward:0,reaction:null,reactionUntil:0,until:0,bubu:null,nextTheft:160,served:0,catches:0,stolen:0,event:''});}
 get level(){return [200,500,1000,2000].filter(n=>this.score>=n).length;}
 get capacity(){return Math.max(this.mode==='B'?2:1,this.level+1);}
 move(d){if(this.state==='PLAYING')this.column=Math.max(0,Math.min(2,this.column+d));}
 start(){this.reset();this.state='PLAYING';this.spawn();if(this.mode==='B')this.spawn();this.nextSpawn=30;}
 reserve(column,earliest){let due=earliest;while(this.foods.some(f=>Math.abs(f.due-due)<(f.column===column?5:12)))due++;return due;}
 spawn(){const counts=[0,1,2].map(c=>this.foods.filter(f=>f.column===c).length);const choices=[0,1,2].filter(c=>counts[c]===Math.min(...counts));const column=choices[Math.floor(this.random()*choices.length)],type=Math.floor(this.random()*Math.min(5,2+this.level));const duration=Math.max(30,58-this.level*5-(this.mode==='B'?10:0)+type*3);this.foods.push({column,type,cooked:0,start:this.t,due:this.reserve(column,this.t+duration),duration});}
 tick(){this.event='';if(this.reactionUntil<=this.t)this.reaction=null;if(this.state==='MISS'||this.state==='BONUS'){if(--this.until<=0)this.state='PLAYING';return;}if(this.state!=='PLAYING')return;this.t++;
 for(const f of [...this.foods]){if(f.due>this.t)continue;if(f.column!==this.column){this.foods=this.foods.filter(x=>x!==f);this.lives--;this.event='miss';this.state=this.lives?'MISS':'GAME_OVER';this.until=24;for(const other of this.foods){if(other.due<=this.t){other.due=this.reserve(other.column,this.t+12);other.start=this.t;}}return;}this.catches++;this.score+=10;f.cooked++;this.event='bounce';if(f.cooked>=FOODS[f.type][1]){this.score+=FOODS[f.type][2];this.served++;this.foods=this.foods.filter(x=>x!==f);this.event='serve';this.reaction='serve';this.reactionUntil=this.t+18;}else{f.start=this.t;f.due=this.reserve(f.column,this.t+f.duration);}}
 if(this.bubu){if(this.column===this.bubu.column&&this.t>=this.bubu.due-14){this.score+=25;this.event='protect';this.reaction='protect';this.reactionUntil=this.t+18;this.bubu=null;}else if(this.t>=this.bubu.due){const f=this.foods.find(x=>x.column===this.bubu.column);if(f){this.foods=this.foods.filter(x=>x!==f);this.stolen++;this.event='steal';this.reaction='steal';this.reactionUntil=this.t+24;}this.bubu=null;}}
 if(!this.bubu&&this.t>=this.nextTheft){const f=this.foods.find(x=>x.column!==1&&x.due>this.t+24);if(f&&!this.foods.some(x=>x.column!==f.column&&x.due<=this.t+36)){this.bubu={column:f.column,due:this.t+28};this.event='warning';}this.nextTheft=this.t+(this.mode==='B'?100:180);}
 if(this.foods.length<this.capacity&&this.t>=this.nextSpawn){this.spawn();this.nextSpawn=this.t+Math.max(15,55-this.level*7);}
 if(this.score>=this.nextBonus){this.reward=(this.nextBonus/500-1)%6;this.nextBonus+=500;this.state='BONUS';this.until=40;this.event='bonus';}
 }
}

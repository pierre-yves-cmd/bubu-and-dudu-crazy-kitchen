export const FOODS=[['Pancake',3,30],['Œuf',4,40],['Saucisse',5,50],['Poisson',6,60],['Dorayaki',7,100]];
export const STEP=50;
export class Kitchen {
 constructor(mode='A',random=Math.random){this.mode=mode;this.random=random;this.reset();}
 reset(){Object.assign(this,{state:'READY',score:0,lives:3,column:1,t:0,foods:[],nextSpawn:0,nextBonus:500,until:0,bubu:null,nextTheft:160,served:0,catches:0,stolen:0,event:''});}
 get level(){return [200,500,1000,2000].filter(n=>this.score>=n).length;}
 get capacity(){return Math.max(this.mode==='B'?2:1,this.level+1);}
 move(d){if(this.state==='PLAYING')this.column=Math.max(0,Math.min(2,this.column+d));}
 start(){this.reset();this.state='PLAYING';this.spawn();if(this.mode==='B')this.spawn();}
 reserve(column,earliest){let due=earliest;while(this.foods.some(f=>f.column!==column&&Math.abs(f.due-due)<10))due++;return due;}
 spawn(){const column=Math.floor(this.random()*3),type=Math.floor(this.random()*Math.min(5,2+this.level));const duration=Math.max(22,46-this.level*4-(this.mode==='B'?8:0)+type*2);this.foods.push({column,type,cooked:0,start:this.t,due:this.reserve(column,this.t+duration),duration});}
 tick(){this.event='';if(this.state==='MISS'||this.state==='BONUS'){if(--this.until<=0)this.state='PLAYING';return;}if(this.state!=='PLAYING')return;this.t++;
 for(const f of [...this.foods]){if(f.due>this.t)continue;if(f.column!==this.column){this.foods=this.foods.filter(x=>x!==f);this.lives--;this.event='miss';this.state=this.lives?'MISS':'GAME_OVER';this.until=20;for(const other of this.foods){if(other.due<=this.t){other.due=this.t+10;other.start=this.t;}}return;}this.catches++;this.score+=10;f.cooked++;this.event='bounce';if(f.cooked>=FOODS[f.type][1]){this.score+=FOODS[f.type][2];this.served++;this.foods=this.foods.filter(x=>x!==f);this.event='serve';}else{f.start=this.t;f.due=this.reserve(f.column,this.t+f.duration);}}
 if(this.bubu){if(this.column===this.bubu.column){this.score+=25;this.event='protect';this.bubu=null;}else if(this.t>=this.bubu.due){const f=this.foods.find(x=>x.column===this.bubu.column);if(f){this.foods=this.foods.filter(x=>x!==f);this.stolen++;this.event='steal';}this.bubu=null;}}
 if(!this.bubu&&this.t>=this.nextTheft){const f=this.foods.find(x=>x.column!==1&&x.due>this.t+24);if(f&&!this.foods.some(x=>x.column!==f.column&&x.due<=this.t+24)){this.bubu={column:f.column,due:this.t+20};this.event='warning';}this.nextTheft=this.t+(this.mode==='B'?100:180);}
 if(this.foods.length<this.capacity&&this.t>=this.nextSpawn){this.spawn();this.nextSpawn=this.t+Math.max(15,55-this.level*7);}
 if(this.score>=this.nextBonus){this.nextBonus+=500;this.state='BONUS';this.until=35;this.event='bonus';}
 }
}

import test from 'node:test';import assert from 'node:assert/strict';import {Kitchen} from './engine.js';
test('movement bounds',()=>{let g=new Kitchen();g.start();g.move(-1);g.move(-1);assert.equal(g.column,0);g.move(1);g.move(1);g.move(1);assert.equal(g.column,2)});
test('pancake cooking and scoring',()=>{let g=new Kitchen('A',()=>0);g.start();g.column=0;while(g.served===0&&g.t<200)g.tick();assert.equal(g.served,1);assert.equal(g.score,60)});
test('miss loses life',()=>{let g=new Kitchen('A',()=>0);g.start();while(g.state==='PLAYING')g.tick();assert.equal(g.lives,2);assert.equal(g.state,'MISS')});
test('B starts with two foods',()=>{let g=new Kitchen('B');g.start();assert.equal(g.foods.length,2)});
test('different columns have separated deadlines',()=>{let g=new Kitchen();g.foods=[{column:0,due:50}];assert.equal(g.reserve(1,50),62)});

test('bonus freezes simulation',()=>{let g=new Kitchen('A',()=>0);g.start();g.score=500;g.tick();assert.equal(g.state,'BONUS');let t=g.t;g.tick();assert.equal(g.t,t)});
test('same lane deadlines separated',()=>{let g=new Kitchen();g.foods=[{column:0,due:50}];assert.equal(g.reserve(0,50),55)});

import test from 'node:test';import assert from 'node:assert/strict';import {INITIAL,balance} from '../src/services/economy.js';import {claimProgress,count,trainerLevel,claimMission} from '../src/services/progression.js';import {validate} from '../src/services/storage.js';
test('historical milestones and idempotent claims',()=>{let s={...structuredClone(INITIAL),played:{'sudoku:easy':5}};assert.equal(count(s,'sudoku'),5);assert.throws(()=>claimProgress(s,'sudoku:10'));s=claimProgress(s,'sudoku:5');assert.equal(balance(s),25);assert.deepEqual(claimProgress(s,'sudoku:5'),s);validate(s);assert.ok(trainerLevel(s).xp>=50);});
test('music perfect deduplicated and Sarah paid diamonds',()=>{let s={...structuredClone(INITIAL),music:{'sarah:song:x':{perfect:true},'sarah:survival:x':{perfect:true}}};assert.equal(count(s,'meloetta'),1);s=claimProgress(s,'meloetta:1');assert.equal(s.diamondTransactions[0].amount,2);assert.deepEqual(claimProgress(s,'meloetta:1'),s);});
test('mission cannot be claimed early',()=>assert.throws(()=>claimMission(structuredClone(INITIAL),'daily:2026-12-22','2026-12-22')));

import {achievements,sharedCount} from '../src/services/progression.js';
import pairs from '../src/data/soulmatePairs.js';
import {rhythmRank} from '../src/games/rhythm.js';
test('shared songs require both profiles and reward once',()=>{const [a,[b]]=Object.entries(pairs)[0];let s=structuredClone(INITIAL);s.music={[`sarah:song:${a}`]:{perfect:true}};assert.equal(sharedCount(s),0);s.music[`survival:${b}`]={perfect:true};assert.equal(sharedCount(s),1);s=claimProgress(s,'soulmate:1');assert.equal(balance(s),10);assert.deepEqual(claimProgress(s,'soulmate:1'),s);});
test('skill excludes assisted records',()=>{let s={...structuredClone(INITIAL),records:{'sudoku:easy:assisted':1000}};assert.throws(()=>claimProgress(s,'skill:sudoku'));s.records['sudoku:easy']=1000;assert.equal(balance(claimProgress(s,'skill:sudoku')),100);});
test('rank thresholds',()=>{assert.deepEqual([100,99.99,97,90,80,70,69].map(rhythmRank),['S+','S','S','A','B','C','D']);});

import test from 'node:test';import assert from 'node:assert/strict';import {INITIAL,balance,transact,finishGame} from '../src/services/economy.js';import {load,save,KEY,validate} from '../src/services/storage.js';
const fresh=()=>structuredClone(INITIAL);const gift={id:'welcome:v1',amount:100,label:'Regalo',kind:'gift'};
test('gift cannot be claimed twice',()=>{const s=transact(fresh(),gift);assert.equal(balance(transact(s,gift)),100)});
test('reject overspending',()=>assert.throws(()=>transact(fresh(),{...gift,amount:-1})));
test('game and improved record, duplicate result ignored',()=>{let s=finishGame(fresh(),{game:'sudoku',level:'easy',id:'a',score:10});s=finishGame(s,{game:'sudoku',level:'easy',id:'b',score:20});assert.equal(balance(s),31);assert.equal(s.played['sudoku:easy'],2);assert.equal(finishGame(s,{game:'sudoku',level:'easy',id:'b',score:20}),s)});
test('save and reload',()=>{const map=new Map();const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};const s=transact(fresh(),gift);save(storage,s);assert.deepEqual(load(storage).state,s);map.set(KEY,'invalid');assert.ok(load(storage).error)});
test('invalid history rejected',()=>assert.throws(()=>validate({...fresh(),transactions:[{...gift,amount:-100,date:new Date().toISOString()}]})));

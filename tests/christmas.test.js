import test from 'node:test';import assert from 'node:assert/strict';
import {INITIAL,balance} from '../src/services/economy.js';
import {chapters} from '../src/data/story.js';
import {dailyChapters,christmasActive,prologueDone} from '../src/data/seasons.js';
import {completeDaily,streakInfo} from '../src/services/calendar.js';
import {validate} from '../src/services/storage.js';
const fresh=()=>structuredClone(INITIAL);
const unlocked=()=>({...fresh(),adventure:{completed:chapters.map(c=>c.id),secrets:[]}});
test('31 unique dates and valid answer indexes',()=>{assert.equal(dailyChapters.length,31);assert.equal(new Set(dailyChapters.map(c=>c.id)).size,31);dailyChapters.forEach((c,i)=>{assert.equal(c.date,`2026-12-${String(i+1).padStart(2,'0')}`);assert.ok(c.choices[c.answer]);})});
test('Christmas requires all five prologue chapters and expires January 1',()=>{assert.equal(prologueDone(fresh()),false);assert.equal(christmasActive(fresh(),'2026-12-01'),false);assert.equal(christmasActive(unlocked(),'2026-12-01'),true);assert.equal(christmasActive(unlocked(),'2026-12-31'),true);assert.equal(christmasActive(unlocked(),'2027-01-01'),false);assert.throws(()=>completeDaily(fresh(),dailyChapters[0].id,dailyChapters[0].answer,'2026-12-01'))});
test('December 24 opens independently, cannot award twice, saves old progress',()=>{const c=dailyChapters[23],s=unlocked();assert.throws(()=>completeDaily(s,c.id,c.answer,'2026-12-23'));const next=completeDaily(s,c.id,c.answer,'2026-12-24');assert.equal(balance(next),100);assert.equal(completeDaily(next,c.id,c.answer,'2026-12-24'),next);assert.deepEqual(validate(next).adventure.completed,s.adventure.completed);assert.deepEqual(validate(next).adventure.dailyCompleted,[c.id]);});
test('Christmas actual dates reward week and missed days do not confiscate',()=>{let s=unlocked();for(const c of dailyChapters.slice(0,7))s=completeDaily(s,c.id,c.answer,c.date);assert.equal(balance(s),dailyChapters.slice(0,7).reduce((a,c)=>a+c.reward,0)+5);const old=balance(s),c=dailyChapters[8];s=completeDaily(s,c.id,c.answer,c.date);assert.equal(streakInfo(s.adventure.streakDays,c.date).current,1);assert.equal(balance(s),old+c.reward);});

test("epilogue dates remain gated and extend the streak",()=>{let s=unlocked();const c=dailyChapters[24];assert.throws(()=>completeDaily(s,c.id,c.answer,"2026-12-24"));for(const ch of dailyChapters)s=completeDaily(s,ch.id,ch.answer,ch.date);assert.equal(streakInfo(s.adventure.streakDays,"2026-12-31").current,31);assert.equal(validate(s).adventure.dailyCompleted.length,31);});

test('epilogue requires every Christmas chapter, not only the finale',()=>{let s=unlocked();const finale=dailyChapters[23],ep=dailyChapters[24];s=completeDaily(s,finale.id,finale.answer,finale.date);assert.throws(()=>completeDaily(s,ep.id,ep.answer,ep.date));for(const c of dailyChapters.slice(0,23))s=completeDaily(s,c.id,c.answer,ep.date);assert.throws(()=>completeDaily(s,ep.id,ep.answer,'2026-12-24'));s=completeDaily(s,ep.id,ep.answer,ep.date);assert.ok(s.adventure.dailyCompleted.includes(ep.id));});

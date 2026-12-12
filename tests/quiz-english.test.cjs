const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { JSDOM, VirtualConsole } = require('jsdom');
const read = p => fs.readFileSync(p, 'utf8');

test('all 150 original questions have complete, index-preserving English translations', () => {
 const src=read('assets/study.js');
 const context=vm.createContext({});
 vm.runInContext(read('assets/quiz-en.js')+'\n'+read('assets/study-extra.js')+'\n'+src.split('const gradeSelect')[0]+'\n'+src.match(/const otherSubjects = \{[\s\S]*?\n\};/)[0]+'\nthis.data={QUIZ_EN, studyQuestions, extraStudyQuestions, otherSubjects};',context);
 const {QUIZ_EN,studyQuestions,extraStudyQuestions,otherSubjects}=context.data;
 const questions=[];
 for(const grade of Object.keys(studyQuestions)) questions.push(...studyQuestions[grade],...extraStudyQuestions.math[grade]);
 for(const subject of ['portuguese','science']) for(let stage=0;stage<3;stage++) questions.push(...otherSubjects[subject][stage],...extraStudyQuestions[subject][stage]);
 assert.equal(questions.length,150);assert.equal(Object.keys(QUIZ_EN).length,150);
 for(const [question,answers,correct] of questions){
   const english=QUIZ_EN[question];assert.ok(english,question);
   assert.ok(english.question && english.explanation,question);
   assert.equal((english.answers||answers).length,answers.length,question);
   assert.ok(correct>=0&&correct<(english.answers||answers).length,question);
 }
 assert.deepEqual(Array.from(QUIZ_EN['Quanto é 1,5 + 2,75?'].answers),['3.25','4.15','4.25','4.75']);
 assert.match(QUIZ_EN['Qual palavra rima com gato?'].question, /gato/);
});

test('English quiz renders, searches, switches languages, and preserves progress identity', async()=>{
 const vc=new VirtualConsole(),errors=[];vc.on('jsdomError',e=>errors.push(e));
 const dom=new JSDOM(read('index.html'),{url:'https://example.org/',runScripts:'outside-only',virtualConsole:vc,pretendToBeVisual:true});
 const w=dom.window, d=w.document;w.scrollTo=()=>{};
 w.eval(['quiz-en','study-extra','study','language'].map(n=>read(`assets/${n}.js`)).join('\n'));
 await new Promise(r=>w.setTimeout(r,0));
 assert.match(d.querySelector('#questions h3').textContent,/What is/);
 assert.match(d.querySelector('.question-number').textContent,/QUESTION/);
 const first=d.querySelector('.question');first.querySelectorAll('.answer-options button')[1].click();
 await new Promise(r=>w.setTimeout(r,0));
 assert.match(first.querySelector('.answer-feedback').textContent,/Well done!/);
 assert.ok(JSON.parse(w.localStorage.getItem('study-progress-v1')).some(x=>x.includes('Quanto é 3/4 + 1/8?')));
 d.querySelector('[data-lang="pt-BR"]').click();await new Promise(r=>w.setTimeout(r,0));
 assert.equal(d.querySelector('#questions h3').textContent,'Quanto é 3/4 + 1/8?');
 d.querySelector('[data-lang="en-US"]').click();await new Promise(r=>w.setTimeout(r,0));
 assert.equal(d.querySelector('#questions h3').textContent,'What is 3/4 + 1/8?');
 d.querySelector('#subject').value='science';d.querySelector('#subject').dispatchEvent(new w.Event('change'));await new Promise(r=>w.setTimeout(r,0));
 assert.match(d.querySelector('#questions h3').textContent,/liquid water/);
 assert.equal(d.querySelectorAll('.answer-options button')[1].textContent,'Evaporation');
 d.querySelector('#study-search-input').value='photosynthesis';d.querySelector('#study-search-form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
 assert.match(d.querySelector('#study-results').textContent,/photosynthesis/i);
 assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));w.close();
});

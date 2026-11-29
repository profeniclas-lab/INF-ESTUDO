/** INF-ESTUDO — Fase D/Lote 6: auditoria estrutural do encerramento curricular. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ALL_PLANNED_MODULES,MODULES,PENDING_MODULES,validateCatalog} from '../js/data/modules.js';
import {DIAGNOSTICS,getDiagnosticCards} from '../js/data/diagnostics.js';
import {LESSONS,getLesson} from '../js/data/lessons.js';
import {QUESTIONS as APP_QUESTIONS} from '../js/data/questions.js';
// Auditoria histórica: testa o currículo original; os novos itens F01 são cobertos pela suíte da Fase F.
const QUESTIONS=APP_QUESTIONS.filter(q=>!q.id.includes('-F01-'));
const questionsForModule=id=>QUESTIONS.filter(q=>q.moduleId===id);

const mids=['INF-26','INF-27'];
const modules=MODULES.filter(m=>mids.includes(m.id));
const subtopics=modules.flatMap(m=>m.subtopics);
const bank=QUESTIONS.filter(q=>mids.includes(q.moduleId));
const ledger=JSON.parse(readFileSync(new URL('../docs/FASE_D_LOTE_6_GABARITOS_40.json',import.meta.url)));
const base=JSON.parse(readFileSync(new URL('../docs/FASE_D_LOTE_6_BASE_EDITORIAL.json',import.meta.url)));
const types=['ce','vf','afirmacoes','associacao','lacunas','classica','exceto'];
const required=['id','objective','introduction','concept','explanation','differences','example','examTip','commonMistakes','summary','reviewQuestion','reviewAnswer'];
test('Catálogo final: 27 módulos e 163 subtópicos, todos disponíveis, sem ciclos',()=>{
 assert.equal(ALL_PLANNED_MODULES.length,27);
 assert.equal(ALL_PLANNED_MODULES.reduce((sum,m)=>sum+m.subtopics.length,0),163);
 assert.equal(MODULES.length,27);assert.equal(PENDING_MODULES.length,0);
 assert.deepEqual(validateCatalog(),[]);assert.deepEqual(modules.map(m=>m.id),mids);
 assert.equal(subtopics.length,10);
});
test('163 aulas: dez novas com seções teóricas completas',()=>{
 assert.equal(Object.keys(LESSONS).length,163);
 for(const t of subtopics){const l=getLesson(t.id);
  assert.equal(l?.id,t.id);
  for(const k of required.filter(k=>k!=='id'))assert.ok(typeof l[k]==='string'&&l[k].length>=70,`${t.id}: ${k}`);
  assert.ok(l.explanation.length>=2000,t.id);
  assert.ok(Object.values(l).join(' ').split(/\s+/).length>400,t.id);
  assert.notEqual(l.reviewQuestion,l.reviewAnswer,t.id);
 }
});
test('163 cartões: um diagnóstico explicativo para cada subtópico publicado',()=>{
 assert.equal(Object.keys(DIAGNOSTICS).length,27);
 for(const m of modules){const cards=getDiagnosticCards(m);
  assert.equal(cards.length,5);
  assert.equal(new Set(cards.map(c=>c.subtopicId)).size,5);
  for(const c of cards){assert.ok(c.question.length>80,c.id);assert.ok(c.answer.length>160,c.id);}
 }
});
test('652 questões no catálogo e 40 novas; quatro por subtópico, distribuição 2+2',()=>{
 assert.equal(QUESTIONS.length,652);assert.equal(bank.length,40);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,652);
 assert.equal(questionsForModule('INF-26').length,20);
 assert.equal(questionsForModule('INF-27').length,20);
 for(const t of subtopics){const a=bank.filter(q=>q.subtopicId===t.id);
  assert.equal(a.length,4,t.id);
  assert.equal(a.filter(q=>q.difficulty==='media').length,2,t.id);
  assert.equal(a.filter(q=>q.difficulty==='dificil').length,2,t.id);
  assert.equal(a.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1,t.id);
  assert.equal(a.filter(q=>q.difficulty==='media'&&q.type!=='ce').length,1,t.id);
 }
});
test('Sete tipos suportados, origem AUTORAL, comentários alinhados, índices válidos',()=>{
 assert.deepEqual([...new Set(bank.map(q=>q.type))].sort(),types.slice().sort());
 for(const q of bank){assert.ok(types.includes(q.type),q.id);
  assert.equal(q.moduleId,q.subtopicId.slice(0,6),q.id);
  assert.ok(q.id.startsWith(`Q-${q.subtopicId}-`),q.id);
  assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');
  assert.ok(q.stem.length>90,q.id);
  assert.equal(q.options.length,q.type==='ce'?2:4,q.id);
  assert.equal(q.optionComments.length,q.options.length,q.id);
  assert.equal(new Set(q.options).size,q.options.length,q.id);
  assert.ok(q.optionComments.every(v=>v.length>55),q.id);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
  for(const field of ['explanation','concept','trap','examTip','newExample','challenge'])assert.ok(typeof q[field]==='string'&&q[field].length>65,`${q.id}: ${field}`);
  if(q.type==='ce')assert.deepEqual(q.options,['CERTO','ERRADO']);
 }
});
test('Quarenta exemplos distintos e desafios não copiados da recuperação das aulas',()=>{
 assert.equal(new Set(bank.map(q=>q.newExample)).size,40);
 assert.equal(new Set(bank.map(q=>q.challenge)).size,40);
 for(const q of bank){const l=getLesson(q.subtopicId);
  assert.notEqual(q.challenge,l.reviewQuestion,q.id);
  assert.notEqual(q.newExample,l.example,q.id);
 }
});
test('40 fichas de gabarito com fundamento, resposta textual e ressalva de auditoria',()=>{
 assert.equal(ledger.length,40);assert.equal(Object.keys(base).length,10);
 const byID=new Map(ledger.map(x=>[x.id,x]));assert.equal(byID.size,40);
 for(const q of bank){const entry=byID.get(q.id);
  assert.ok(entry,q.id);assert.equal(entry.subtopico,q.subtopicId);
  assert.equal(entry.formato,q.type);assert.equal(entry.dificuldade,q.difficulty);
  assert.equal(entry.textoGabaritoGravado,q.options[q.answer]);
  assert.equal(entry.comparacao,'COINCIDE');
  assert.match(entry.ressalva,/externa independente/);
 }
});
test('Adaptadores somente de Informática: nenhum import de Português ou Administração',()=>{
 for(const n of ['modules','lessons','diagnostics','questions']){
  const p=new URL(`../js/data/${n}.js`,import.meta.url);const src=readFileSync(p,'utf8');
  assert.doesNotMatch(src,/\.\/portugues\//);assert.doesNotMatch(src,/\b(?:POR|RED|ADM|DA|AP)-\d{2}\b/);
 }
});

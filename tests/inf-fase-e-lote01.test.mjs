/** Testes independentes de UI, sem escrita no localStorage ou rede. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {auditResult} from '../scripts/inf-fase-e-auditoria.mjs';
import {QUESTIONS as APP_QUESTIONS} from '../js/data/questions.js';
// Auditoria histórica: testa o currículo original; os novos itens F01 são cobertos pela suíte da Fase F.
const QUESTIONS=APP_QUESTIONS.filter(q=>!q.id.includes('-F01-'));

import {MODULES} from '../js/data/modules.js';
import {getDiagnosticCards} from '../js/data/diagnostics.js';
import {getLesson} from '../js/data/lessons.js';

const qids=new Set(QUESTIONS.map(q=>q.id));
test('Catálogo completo e sem erros estruturais',()=>{
 assert.equal(auditResult.summary.modules,27);
 assert.equal(auditResult.summary.subtopics,163);
 assert.equal(auditResult.summary.questions,652);
 assert.equal(auditResult.summary.errors,0,JSON.stringify(auditResult.issues.filter(x=>x.severity==='erro').slice(0,12)));
});
test('Aulas e diagnósticos disponíveis para os 163 subtópicos',()=>{
 assert.equal(auditResult.summary.lessons,163);
 assert.equal(auditResult.summary.diagnostics,163);
 for(const m of MODULES){assert.equal(getDiagnosticCards(m).length,m.subtopics.length);
  for(const t of m.subtopics) assert.equal(getLesson(t.id).id,t.id);
 }
});
test('Quatro itens por subtópico: duas médias (uma C/E) e duas difíceis',()=>{
 for(const m of MODULES)for(const s of m.subtopics){
  const group=QUESTIONS.filter(q=>q.subtopicId===s.id);
  assert.equal(group.length,4,s.id);
  assert.equal(group.filter(q=>q.difficulty==='media').length,2,s.id);
  assert.equal(group.filter(q=>q.difficulty==='dificil').length,2,s.id);
  assert.equal(group.filter(q=>q.difficulty==='media'&&q.type==='ce').length,1,s.id);
 }
});
test('Gabaritos válidos, alternativas distintas e comentários individualizados',()=>{
 assert.equal(qids.size,QUESTIONS.length);
 for(const q of QUESTIONS){assert.equal(q.optionComments.length,q.options.length,q.id);
  assert.equal(new Set(q.optionComments).size,q.options.length,q.id);
  assert.equal(new Set(q.options).size,q.options.length,q.id);
  assert.ok(q.answer>=0&&q.answer<q.options.length,q.id);
 }
});
test('C/E fixo; demais formatos com índices estáveis após permutação simulada',()=>{
 for(const q of QUESTIONS){
  if(q.type==='ce'){assert.deepEqual(q.options,['CERTO','ERRADO'],q.id);continue;}
  // Rotação determinística: não altera o índice original usado na gravação.
  const order=q.options.map((_,i)=>i).reverse();
  assert.equal(order.map(i=>q.options[i])[order.indexOf(q.answer)],q.options[q.answer],q.id);
  assert.equal(order.map(i=>q.optionComments[i])[order.indexOf(q.answer)],q.optionComments[q.answer],q.id);
 }
});
test('Oito enunciados de lacunas corrigidos sem deixar o padrão gramatical antigo',()=>{
 assert.equal(QUESTIONS.filter(q=>q.type==='lacunas'&&/Nessa situação, deve-se\s+_+/.test(q.stem)).length,0);
});
test('As sete modalidades estão presentes e nenhuma questão invoca tipo novo caso',()=>{
 assert.deepEqual([...new Set(QUESTIONS.map(q=>q.type))].sort(),['ce','classica','exceto','afirmacoes','vf','associacao','lacunas'].sort());
});
test('Todos os itens têm um ID estável e vínculo adequado',()=>{
 for(const q of QUESTIONS)assert.ok(q.id.startsWith(`Q-${q.subtopicId}-`)&&q.moduleId===q.subtopicId.slice(0,6),q.id);
});
test('Questões autorais não contêm referências inventadas de banca',()=>{
 for(const q of QUESTIONS){assert.equal(q.tipo,'AUTORAL',q.id);assert.equal(q.origem,'AUTORAL_INEDITA',q.id);}
});
test('Exemplos e desafios têm conteúdo distinto em todo o banco',()=>{
 assert.equal(new Set(QUESTIONS.map(q=>q.newExample)).size,652);
 assert.equal(new Set(QUESTIONS.map(q=>q.challenge)).size,652);
});
test('Riscos não cobertos por automação são explicitados no relatório',()=>{
 assert.ok(auditResult.notVerified.some(x=>x.includes('Segunda resolução independente')));
 assert.ok(auditResult.notVerified.some(x=>x.includes('OAuth')));
 assert.ok(auditResult.summary.observations>=163);
});

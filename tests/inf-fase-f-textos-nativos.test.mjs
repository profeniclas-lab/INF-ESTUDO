import test from 'node:test';
import assert from 'node:assert/strict';
import { FASE_F_LOTE_1_REAIS } from '../js/data/informatica/fase-f-lote1-reais.js';
import { REAL_TEXTS } from '../js/data/informatica/fase-f-lote1-textos-locais.js';
import { QUESTIONS, REAIS_PRONTAS } from '../js/data/questions.js';
import { updateBankFilter, startBankSession, answerBankQuestion } from '../js/features/banco-questoes.js';

const letters='ABCDE';
const originals=new Map(FASE_F_LOTE_1_REAIS.map(q=>[q.id,q]));
const known=new Map(QUESTIONS.map(q=>[q.id,q]));

test('33 referências reais e 652 questões curriculares preservadas',()=>{
 assert.equal(FASE_F_LOTE_1_REAIS.length,33);
 assert.equal(originals.size,33);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length);
 assert.equal(QUESTIONS.filter(q=>q.tipo!=='REAL').length,652);
});

test('Importação textual completa das 33 provas sem alternativas fictícias',()=>{
 assert.equal(Object.keys(REAL_TEXTS).length,33,'Execute primeiro o conversor local e substitua o arquivo textos-locais.js');
 assert.equal(REAIS_PRONTAS.length,33);
 for(const q of REAIS_PRONTAS){
  const original=originals.get(q.id),value=REAL_TEXTS[q.id];
  assert.ok(original,q.id);
  assert.ok(q.stem.length>=45,q.id);
  assert.equal(q.options.length,original.options.length,q.id);
  assert.deepEqual(q.options,value.options,q.id);
  assert.ok(q.options.every(x=>x.length>=1 && !/texto no pdf original/i.test(x)),q.id);
  assert.ok(q.answer>=0 && q.answer<q.options.length,q.id);
  assert.equal(letters[q.answer],q.gabaritoAuditado.letra,q.id);
  assert.equal(q.tipo,'REAL',q.id);
  assert.equal(q.enunciadoExterno,false,q.id);
 }
});

test('Filtro REAL seleciona 33 e registra resposta pelo índice original',()=>{
 const state={progress:{questionBank:{filter:{}}}};
 assert.equal(updateBankFilter(state,'origem','REAL'),true);
 assert.equal(startBankSession(state),true);
 const ids=state.progress.questionBank.session.ids;
 assert.equal(ids.length,33);
 assert.ok(ids.every(id=>known.get(id)?.tipo==='REAL'));
 const first=known.get(ids[0]);
 assert.deepEqual(state.progress.questionBank.session.orders[first.id],first.options.map((_,i)=>i));
 assert.equal(answerBankQuestion(state,first.id,first.answer),true);
 assert.equal(state.progress.questionBank.session.answers[first.id],first.answer);
});

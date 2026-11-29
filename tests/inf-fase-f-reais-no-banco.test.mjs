import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {QUESTIONS,questionsForModule} from '../js/data/questions.js';
import {FASE_F_LOTE_1_REAIS} from '../js/data/informatica/fase-f-lote1-reais.js';
import {MODULES} from '../js/data/modules.js';
const bankFile=readFileSync(new URL('../js/features/banco-questoes.js',import.meta.url),'utf8');
test('Banco final: 652 curriculares e 33 REAIS; sem questões autorais novas',()=>{
 assert.equal(QUESTIONS.length,685);
 assert.equal(QUESTIONS.filter(q=>q.tipo==='REAL').length,33);
 assert.equal(QUESTIONS.filter(q=>q.tipo==='AUTORAL').length,652);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,685);
 assert.ok(!readFileSync(new URL('../js/data/questions.js',import.meta.url),'utf8').includes('fase-f-lote1-autorais.js'));
});
test('Todas as questões REAIS pertencem a módulos e subtópicos existentes',()=>{
 for(const q of FASE_F_LOTE_1_REAIS){const m=MODULES.find(m=>m.id===q.moduleId);assert.ok(m,q.id);assert.ok(m.subtopics.some(t=>t.id===q.subtopicId),q.id);
  assert.ok(questionsForModule(q.moduleId).some(x=>x.id===q.id),q.id);
 }
});
test('Letras e gabarito permanecem em índices originais; tipo e fonte reais',()=>{
 for(const q of FASE_F_LOTE_1_REAIS){assert.equal(q.tipo,'REAL');assert.equal(q.origem,'PROVA_REAL_IDENTIFICADA');assert.equal(q.enunciadoExterno,true);
  assert.deepEqual(q.options.map(x=>x.match(/Alternativa ([A-E])/)[1]),['A','B','C','D','E'].slice(0,q.options.length));
  assert.equal(q.gabaritoAuditado.letra,'ABCDE'[q.answer]);assert.ok(Number.isInteger(q.answer)&&q.answer<q.options.length);
  assert.equal(q.optionComments.length,q.options.length);assert.ok(q.explanation.length>25);
  assert.ok(/^https:\/\//.test(q.fonte.urlAcessoProva));assert.ok(q.fonte.pagina>0);
 }
});
test('Questões reais sem PDF remoto direto possuem consulta alternativa e seleção local',()=>{
 const missing=FASE_F_LOTE_1_REAIS.filter(q=>!q.fonte.urlProva);assert.equal(missing.length,10);
 assert.ok(missing.every(q=>q.fonte.urlAcessoProva.includes('qconcursos.com')));
 assert.match(bankFile,/data-bank-real-file/);assert.match(bankFile,/URL\.createObjectURL/);
});
test('Banco contém filtro Origem real-autoral e preserva ordem das alternativas reais',()=>{
 assert.match(bankFile,/origens=\[\['todas','Todas'\],\['REAL','Reais'\],\['AUTORAL','Autorais'\]\]/);
 assert.match(bankFile,/q\.tipo==='REAL'/);
 assert.match(bankFile,/f\.origem==='todas'\|\|q\.tipo===f\.origem/);
 assert.match(bankFile,/data-bank-filter=/);
});
test('Nenhuma letra original de prova passa por sorteio no Banco',()=>{
 assert.match(bankFile,/q\.tipo==='REAL'\)\?q\.options\.map/);
 assert.match(bankFile,/data-bank-choice/);
});
test('Gabarito não é exibido antes de responder (HTML condicionado)',()=>{
 assert.match(bankFile,/const explanation=answered\?/);
 assert.match(bankFile,/sourceWidget\(q\)/);
});
test('Cinco provas, 33 rastreios sem dupla inscrição',()=>{
 assert.deepEqual(Object.values(FASE_F_LOTE_1_REAIS.reduce((o,q)=>(o[q.fonte.orgao]=(o[q.fonte.orgao]||0)+1,o),{})).sort((a,b)=>a-b),[4,5,6,7,11]);
 const seen=new Set();for(const q of FASE_F_LOTE_1_REAIS){const k=`${q.fonte.orgao}-${q.fonte.caderno}-${q.fonte.numeroQuestao}`;assert.ok(!seen.has(k),k);seen.add(k);}
});
import {updateBankFilter,startBankSession,answerBankQuestion,closeBankSession,renderQuestionBank} from '../js/features/banco-questoes.js';
test('Filtro Reais permite sessão de 33 respostas, sem embaralhar letras e com referência consultável',()=>{
 const state={progress:{questionHistory:{}}};
 assert.equal(updateBankFilter(state,'origem','REAL'),true);
 const pre={innerHTML:''};renderQuestionBank(pre,state);
 assert.match(pre.innerHTML,/Origem/);assert.match(pre.innerHTML,/33 questão/);
 assert.equal(startBankSession(state),true);
 const session=state.progress.questionBank.session;
 assert.equal(session.ids.length,33);assert.equal(new Set(session.ids).size,33);
 const byId=new Map(FASE_F_LOTE_1_REAIS.map(q=>[q.id,q]));
 for(const id of session.ids){const q=byId.get(id);assert.ok(q);assert.deepEqual(session.orders[id],q.options.map((_,i)=>i));}
 const current=byId.get(session.ids[0]);const main={innerHTML:''};renderQuestionBank(main,state);
 assert.match(main.innerHTML,/Fonte da questão real/);assert.match(main.innerHTML,/data-bank-real-file/);assert.match(main.innerHTML,/data-bank-choice/);
 assert.doesNotMatch(main.innerHTML,/Resposta correta:/);
 assert.equal(answerBankQuestion(state,current.id,current.answer),true);
 renderQuestionBank(main,state);
 assert.match(main.innerHTML,/Resposta correta:/);
 assert.equal(state.progress.questionHistory[current.id].lastAnswer,current.answer);
 assert.equal(state.progress.questionHistory[current.id].bankAttempt.lastAnswer,current.answer);
 assert.equal(closeBankSession(state),true);
 assert.equal(updateBankFilter(state,'situation','nao-respondidas'),true);
 assert.equal(startBankSession(state),true);
 assert.equal(state.progress.questionBank.session.ids.length,32);
});
test('Filtro Autorais não remove ou mistura as questões curriculares existentes',()=>{
 const state={progress:{questionHistory:{}}};
 assert.equal(updateBankFilter(state,'origem','AUTORAL'),true);
 assert.equal(startBankSession(state),true);
 assert.equal(state.progress.questionBank.session.ids.length,652);
 assert.ok(state.progress.questionBank.session.ids.every(id=>!id.startsWith('Q-REAL-')));
});

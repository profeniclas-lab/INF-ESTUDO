import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FASE_F_LOTE_1_REFERENCIAS as REF} from '../js/data/informatica/fase-f-lote1-referencias.js';
import {FASE_F_LOTE_1_AUTORAIS as AUT} from '../js/data/informatica/fase-f-lote1-autorais.js';
import {QUESTIONS} from '../js/data/questions.js';
import {ALL_PLANNED_MODULES} from '../js/data/modules.js';
const mod=new Map(ALL_PLANNED_MODULES.map(x=>[x.id,x]));
const ids=new Set(QUESTIONS.map(x=>x.id));
test('Catálogo real: 33 questões originais por cinco provas e zero textos copiados',()=>{
 assert.equal(REF.length,33);
 assert.equal(REF.filter(x=>x.recorte==='INFORMATICA').length,24);
 assert.equal(REF.filter(x=>x.recorte==='INTERDISCIPLINAR').length,9);
 assert.equal(new Set(REF.map(x=>x.id)).size,33);
 assert.equal(new Set(REF.map(x=>x.orgao)).size,5);
 for(const x of REF){assert.equal(x.tipo,'REAL');assert.equal(x.publicacao,'REFERENCIA_VERIFICADA_SEM_ENUNCIADO');
  assert.ok(!('stem'in x)&&!('options'in x),x.id);assert.ok(x.gabaritoLetra.match(/^[A-E]$/));
  assert.ok(mod.get(x.moduleId)?.subtopics.some(t=>t.id===x.subtopicId));
  assert.ok(x.arquivoProva.endsWith('.pdf')&&x.arquivoGabarito.endsWith('.pdf'));
  assert.ok(x.justificativaTecnica.length>=65,x.id);
 }
});
test('Gabarito definitivo IPAM — seção Cargo 10, questões 17 a 20',()=>{
 assert.deepEqual(REF.filter(x=>x.id.startsWith('REAL-IPAM-2026-C10-')).map(x=>[x.numeroQuestao,x.gabaritoLetra]),[[17,'A'],[18,'B'],[19,'D'],[20,'C']]);
 assert.ok(REF.filter(x=>x.orgao.startsWith('IPAM')).every(x=>/definitiv/i.test(x.gabaritoNatureza)));
});
test('CRA-MG Caderno 1, não Caderno 2, com gabarito oficial pós-recursos',()=>{
 const a=REF.filter(x=>x.id.startsWith('REAL-CRA-MG-2026-C1-')&&x.recorte==='INFORMATICA');
 assert.deepEqual(a.map(x=>[x.numeroQuestao,x.gabaritoLetra]),[[16,'C'],[17,'A'],[18,'D'],[19,'D'],[20,'A']]);
 assert.ok(a.every(x=>/após recursos/.test(x.gabaritoNatureza)));
});
test('CRA-PR Tipo 1 Branca permanece preliminar, inclusive a questão 16',()=>{
 const a=REF.filter(x=>x.orgao==='CRA-PR');assert.equal(a.length,5);
 assert.deepEqual(a.map(x=>[x.numeroQuestao,x.gabaritoLetra]),[[16,'C'],[17,'C'],[18,'A'],[19,'A'],[20,'B']]);
 assert.ok(a.every(x=>/preliminar/.test(x.gabaritoNatureza)));
});
test('CAU-SP Caderno 001 Q26 a Q35 preserva o gabarito correspondente',()=>{
 const a=REF.filter(x=>x.orgao==='CAU-SP'&&x.numeroQuestao<=35);
 assert.deepEqual(a.map(x=>[x.numeroQuestao,x.gabaritoLetra]),[[26,'D'],[27,'B'],[28,'C'],[29,'A'],[30,'B'],[31,'C'],[32,'D'],[33,'E'],[34,'E'],[35,'B']]);
});
test('IFPI: gabarito da Classe D; nenhuma questão marcada como Informática estrita',()=>{
 const a=REF.filter(x=>x.orgao==='IFPI');assert.equal(a.length,7);assert.ok(a.every(x=>x.recorte==='INTERDISCIPLINAR'));
 assert.deepEqual(a.map(x=>[x.numeroQuestao,x.gabaritoLetra]),[[17,'A'],[26,'A'],[27,'C'],[38,'A'],[39,'C'],[40,'B'],[41,'D']]);
});
test('Todos os 30 exercícios novos são AUTORAIS e sem falsos gabaritos oficiais',()=>{
 assert.equal(AUT.length,30);assert.equal(QUESTIONS.length,682);
 assert.equal(ids.size,682);
 const allow=new Set(['ce','vf','afirmacoes','associacao','lacunas','classica','exceto']);
 for(const q of AUT){assert.equal(q.tipo,'AUTORAL');assert.equal(q.origem,'AUTORAL_INEDITA');assert.ok(allow.has(q.type));
  assert.ok(mod.get(q.moduleId)?.subtopics.some(t=>t.id===q.subtopicId));
  assert.ok(q.answer>=0&&q.answer<q.options.length);
  assert.equal(q.optionComments.length,q.options.length);assert.equal(new Set(q.options).size,q.options.length);
  assert.ok(q.optionComments.every(s=>s.length>=35));assert.ok(q.explanation.length>45);
  assert.ok(q.challenge.length>35&&q.newExample.length>35);
 }
});
test('Exercícios pós-aula não passam a incluir complementos editoriais',()=>{
 const s=readFileSync(new URL('../js/features/exercises.js',import.meta.url),'utf8');
 assert.match(s,/etapaEditorial/);assert.match(s,/startsWith\('FASE_F'\)/);
});
test('Auditoria de fontes documenta SHA-256 dos cinco pares de PDF',()=>{
 const a=JSON.parse(readFileSync(new URL('../docs/FASE_F_LOTE_1_FONTE_AUDITORIA.json',import.meta.url)));
 assert.equal(a.length,5);
 for(const x of a){assert.match(x.sha256Prova,/^[0-9a-f]{64}$/);assert.match(x.sha256Gabarito,/^[0-9a-f]{64}$/);}
});

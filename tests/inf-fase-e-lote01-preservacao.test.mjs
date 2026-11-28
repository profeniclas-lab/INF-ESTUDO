/** Verifica que comentários/enunciados foram corrigidos SEM alterar alternativas ou gabaritos. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {QUESTIONS} from '../js/data/questions.js';
const manifest=JSON.parse(readFileSync(new URL('../docs/FASE_E_LOTE_1_MANIFESTO.json',import.meta.url),'utf8'));
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
const sha=x=>createHash('sha256').update(x).digest('hex');

test('Manifesto identifica exatamente 17 arquivos substituídos e 48 questões alteradas',()=>{
 assert.equal(manifest.files.length,17);
 assert.equal(manifest.changes.length,48);
 assert.equal(manifest.changes.filter(x=>x.alteracao==='optionComments').length,40);
 assert.equal(manifest.changes.filter(x=>x.alteracao==='stem').length,8);
});
test('Todos os 48 itens mantiveram ID, módulo, alternativas e índice do gabarito',()=>{
 for(const c of manifest.changes){const q=byId.get(c.id);
  assert.ok(q,c.id);assert.equal(q.moduleId,c.moduleId,c.id);
  assert.deepEqual(q.options,c.originalOptions,c.id);
  assert.equal(q.answer,c.answer,c.id);
 }
});
test('Enunciados corrigidos continuam como lacunas e não pedem formas gramaticais incompatíveis',()=>{
 for(const c of manifest.changes.filter(x=>x.alteracao==='stem')){
  const q=byId.get(c.id);assert.equal(q.type,'lacunas');
  assert.match(q.stem,/Conclusão técnica ou providência: ____/);
  assert.notEqual(q.stem,c.originalStem);
 }
});
test('Comentários corrigidos variam por alternativa e a opção correta continua sendo a original',()=>{
 for(const c of manifest.changes.filter(x=>x.alteracao==='optionComments')){
  const q=byId.get(c.id);assert.equal(new Set(q.optionComments).size,q.options.length,c.id);
  assert.equal(q.optionComments.length,q.options.length,c.id);
  assert.ok(q.optionComments[q.answer].length>20,c.id);
 }
});
test('Cada arquivo alterado coincide com o SHA-256 registrado no manifesto',()=>{
 for(const f of manifest.files){const blob=readFileSync(new URL('../'+f.path,import.meta.url));
  assert.equal(sha(blob),f.depoisSHA256,f.path);
 }
});

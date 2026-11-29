/** Fase E — inspeção estática não destrutiva. Usar: node scripts/inf-fase-e-auditoria.mjs [--json] */
import { AREAS, ALL_PLANNED_MODULES, MODULES, PENDING_MODULES, validateCatalog } from '../js/data/modules.js';
import { LESSONS, getLesson } from '../js/data/lessons.js';
import { DIAGNOSTICS, getDiagnosticCards } from '../js/data/diagnostics.js';
import { QUESTIONS as APP_QUESTIONS } from '../js/data/questions.js';
// Auditoria histórica da matriz curricular (652 questões da Fase D).
// Questões F01 são verificadas pela suíte própria e não alteram a proporção pedagógica original.
const QUESTIONS = APP_QUESTIONS.filter(q => !q.id.includes('-F01-'));
const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);
import { pathToFileURL } from 'node:url';

const requiredLesson = ['id','objective','concept','introduction','explanation','differences','commonMistakes','example','examTip','summary','reviewQuestion','reviewAnswer'];
const requiredQuestion = ['id','moduleId','subtopicId','topic','type','difficulty','stem','options','answer','optionComments','explanation','concept','trap','examTip','newExample','challenge','tipo','origem'];
const formats = new Set(['ce','vf','afirmacoes','associacao','lacunas','classica','exceto']);
const goodString = x => typeof x === 'string' && x.trim().length > 0;
const issues = [];
const emit = (severity,code,ref,detail) => issues.push({severity,code,ref,detail});
const byModule = new Map(MODULES.map(m=>[m.id,m]));
const bySubtopic = new Map(MODULES.flatMap(m=>m.subtopics.map(t=>[t.id,{module:m,subtopic:t}])));
const subjects = [...bySubtopic.keys()];
const seen = new Set();

for (const error of validateCatalog()) emit('erro','CATALOGO_INVALIDO','CATALOGO',error);
if (MODULES.length!==27 || PENDING_MODULES.length!==0 || ALL_PLANNED_MODULES.length!==27)
  emit('erro','CATALOGO_CONTAGEM','CATALOGO',`Publicados ${MODULES.length}, planejados ${ALL_PLANNED_MODULES.length}, pendentes ${PENDING_MODULES.length}`);
if (subjects.length!==163)emit('erro','SUBTOPICOS_CONTAGEM','CATALOGO',`Esperados 163, encontrados ${subjects.length}`);
if (Object.keys(LESSONS).length!==163)emit('erro','AULAS_CONTAGEM','AULAS',`Encontradas ${Object.keys(LESSONS).length}`);
if (Object.keys(DIAGNOSTICS).length!==27)emit('erro','DIAG_MODULOS','DIAG',`Encontrados ${Object.keys(DIAGNOSTICS).length}`);
if (QUESTIONS.length!==652)emit('erro','QUESTOES_CONTAGEM','BANCO',`Encontradas ${QUESTIONS.length}`);

for (const module of MODULES){
  if (!AREAS[module.area] || module.area!=='INF')emit('erro','AREA_INCORRETA',module.id,`Área ${module.area}`);
  const cards=getDiagnosticCards(module);
  if (!cards || cards.length!==module.subtopics.length)emit('erro','DIAGNOSTICO_INCOMPLETO',module.id,`Cartões: ${cards?.length??0} / ${module.subtopics.length}`);
  for (const card of cards||[]) {
    if (!goodString(card.question)||!goodString(card.answer))emit('erro','CARTAO_INCOMPLETO',card.id,'Frente ou verso vazio');
  }
}
for (const id of subjects){
  const lesson=getLesson(id);
  if (!lesson){emit('erro','AULA_AUSENTE',id,'Sem aula');continue;}
  for (const key of requiredLesson) if (!goodString(lesson[key]))emit('erro','CAMPO_AULA',id,`Campo ${key} ausente`);
  if (lesson.id!==id)emit('erro','AULA_ID',id,`id interno ${lesson.id}`);
}
const grouped = new Map(subjects.map(id=>[id,[]]));
const types = new Set();
const exSeen = new Map(),challengeSeen = new Map();
for (const q of QUESTIONS){
  if(seen.has(q.id))emit('erro','QUESTAO_ID_DUPLICADO',q.id,'ID repetido'); seen.add(q.id);
  for(const f of requiredQuestion) if(q[f]===undefined||q[f]===null||(typeof q[f]==='string'&&!q[f].trim()))emit('erro','CAMPO_QUESTAO',q.id,`Campo ${f}`);
  if (!bySubtopic.has(q.subtopicId) || bySubtopic.get(q.subtopicId)?.module.id!==q.moduleId)emit('erro','QUESTAO_VINCULO',q.id,`Módulo ${q.moduleId}, subtópico ${q.subtopicId}`);
  if (!q.id.startsWith(`Q-${q.subtopicId}-`))emit('erro','QUESTAO_ID_FORA_PADRAO',q.id,'Prefixo incompatível');
  if(grouped.has(q.subtopicId))grouped.get(q.subtopicId).push(q);
  if(!formats.has(q.type))emit('erro','FORMATO_INVALIDO',q.id,`${q.type}`);types.add(q.type);
  if(!['media','dificil'].includes(q.difficulty))emit('erro','DIFICULDADE_INVALIDA',q.id,`${q.difficulty}`);
  if(q.tipo!=='AUTORAL'||q.origem!=='AUTORAL_INEDITA')emit('erro','ORIGEM_INCONSISTENTE',q.id,'Questão não possui origem AUTORAL esperada');
  if(!Array.isArray(q.options)||q.options.length!==(q.type==='ce'?2:4))emit('erro','OPCOES_CONTAGEM',q.id,'Quantidade incorreta');
  else {
    if(new Set(q.options).size!==q.options.length)emit('erro','OPCOES_REPETIDAS',q.id,'Textos duplicados');
    if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length)emit('erro','GABARITO_FORA_DOS_LIMITES',q.id,'Índice inválido');
  }
  if(!Array.isArray(q.optionComments)||q.optionComments.length!==q.options?.length)emit('erro','COMENTARIOS_CONTAGEM',q.id,'Faltam comentários');
  else if(new Set(q.optionComments).size!==q.optionComments.length)emit('erro','COMENTARIOS_REPETIDOS',q.id,'Alternativas com comentário idêntico');
  if(q.type==='ce'&&JSON.stringify(q.options)!==JSON.stringify(['CERTO','ERRADO']))emit('erro','CE_FORA_DA_ORDEM',q.id,'CERTO e ERRADO devem manter posição fixa');
  if(q.type==='lacunas'&&/Nessa situação, deve-se\s+_+/.test(q.stem))emit('erro','LACUNA_GRAMATICA',q.id,'A frase exige infinitivo, mas as alternativas podem ser orações completas');
  if(/mesmo texto da quest[aã]o anterior/i.test(q.stem) || /\[TODO\]|<TODO>|INSERIR ENUNCIADO/.test(q.stem))emit('erro','REFERENCIA_QUEBRADA',q.id,'Questão depende de texto anterior ou marcador incompleto');
  for(const [field,map] of [['newExample',exSeen],['challenge',challengeSeen]]){
    if(!goodString(q[field]))continue;
    if(map.has(q[field]))emit('erro','EXEMPLO_REPETIDO',q.id,`${field} igual ao de ${map.get(q[field])}`);
    else map.set(q[field],q.id);
  }
}
for(const [id,items] of grouped){
  if(items.length!==4)emit('erro','QUESTOES_POR_TOPICO',id,`Encontradas ${items.length}, esperadas 4`);
  if(items.filter(x=>x.difficulty==='media').length!==2||items.filter(x=>x.difficulty==='dificil').length!==2)
    emit('erro','DIFICULDADES_POR_TOPICO',id,'Exigidas 2 médias e 2 difíceis');
  if(items.filter(x=>x.difficulty==='media'&&x.type==='ce').length!==1)
    emit('erro','CE_MEDIA_POR_TOPICO',id,'Exigida 1 questão C/E média');
  if(items.length===4&&new Set(items.map(x=>x.trap)).size===1)
    emit('observacao','PEGADINHA_REPETIDA',id,'As quatro questões reutilizam exatamente o mesmo campo trap');
  if(items.length===4&&new Set(items.map(x=>x.examTip)).size===1)
    emit('observacao','DICA_REPETIDA',id,'As quatro questões reutilizam exatamente a mesma orientação para concursos');
}
if(types.size!==7)emit('erro','FORMATOS_FALTANTES','BANCO',`Tipos presentes: ${[...types].join(', ')}`);
for(const module of MODULES){
  const qs=questionsForModule(module.id);
  const medium=qs.filter(x=>x.difficulty==='media').length;
  const hard=qs.filter(x=>x.difficulty==='dificil').length;
  if(medium!==module.subtopics.length*2||hard<6)
    emit('erro','SESSAO_INSUFICIENTE',module.id,`Médias ${medium}, difíceis ${hard}`);
}
const counter=severity=>issues.filter(x=>x.severity===severity).length;
export const auditResult={
  schema:'inf-estudo/audit-phase-e/1',readOnly:true,
  summary:{modules:MODULES.length,subtopics:subjects.length,lessons:Object.keys(LESSONS).length,diagnostics:MODULES.reduce((sum,m)=>sum+(getDiagnosticCards(m)?.length||0),0),questions:QUESTIONS.length,medium:QUESTIONS.filter(q=>q.difficulty==='media').length,hard:QUESTIONS.filter(q=>q.difficulty==='dificil').length,errors:counter('erro'),observations:counter('observacao')},
  checked:['Catálogo de módulos e pré-requisitos','Disponibilidade de aulas e cartões','Tipos e quantidades de questões','Campos e vínculos de IDs','Índices de gabarito e alternativas','Comentários duplicados','Gramática dos enunciados de lacunas sinalizados','Dados textuais sem referências anteriores','Seleção teoricamente disponível de questões por módulo'],
  notVerified:['Segunda resolução independente de todos os 652 gabaritos','Correção técnica humana de cada distrator','Testes ponta a ponta do navegador com motor integral','Login OAuth e operação real do Google Drive','Persistência entre dispositivos','Compatibilidade de cada edição de software e norma até a data atual'],
  issues
};
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){
  const asJson=process.argv.includes('--json');
  if(asJson)console.log(JSON.stringify(auditResult,null,2));
  else console.log(`INF-ESTUDO — Auditoria estrutural\nMódulos: ${MODULES.length}; subtópicos: ${subjects.length}; aulas: ${Object.keys(LESSONS).length}; questões: ${QUESTIONS.length}\nErros: ${counter('erro')}; observações: ${counter('observacao')}\n`+issues.filter(x=>x.severity==='erro').map(x=>`${x.code}: ${x.ref} — ${x.detail}`).join('\n'));
  if(counter('erro'))process.exitCode=1;
}

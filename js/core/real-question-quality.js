/** INF-ESTUDO — Fase F. Validação pura do lote editorial de questões de provas.
 * Não consulta rede nem modifica progresso. Validação de dados NÃO comprova que a fonte existe.
 */
export const REAL_TYPES = Object.freeze(['ce', 'vf', 'afirmacoes', 'associacao', 'lacunas', 'classica', 'exceto']);
export const REAL_GABARITO_TYPES = Object.freeze(['OFICIAL_CONFERIDO', 'TECNICO_REVISADO']);
const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const nonempty = x => typeof x === 'string' && x.trim().length > 0;
const normalize = x => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const k = q => [q?.fonte?.banca, q?.fonte?.orgao, q?.fonte?.cargo, q?.fonte?.ano, q?.fonte?.prova, q?.fonte?.numeroQuestao].map(normalize).join('|');
export const realQuestionFingerprint = q => normalize(q?.stem) + '::' + (q?.options || []).map(normalize).sort().join('|');

/** Apenas dados explicitamente revisados podem ser publicados.
 * Os dados de outras provas devem permanecer nos arquivos de triagem, fora do aplicativo.
 */
export function validateRealQuestion(q, modules = []) {
  const errors = [], warn = [];
  const add = message => errors.push(message);
  if (!object(q)) return {ok:false,errors:['Item não é um objeto.'],warnings:[]};
  if (q.situacaoEditorial !== 'APROVADA') add('Questão não aprovada na revisão editorial.');
  if (q.tipo !== 'REAL' || q.origem !== 'PROVA_REAL_IDENTIFICADA') add('Origem e tipo devem indicar prova real identificada.');
  if (!/^Q-REAL-INF-\d{2}-\d{3}-[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(q.id ?? '')) add('ID fora do padrão Q-REAL-INF-XX-YYY-IDENTIFICADOR.');
  const module = modules.find(m => m.id === q.moduleId && m.area === 'INF');
  if (!module) add('Módulo ausente do catálogo de Informática.');
  else if (!module.subtopics.some(t => t.id === q.subtopicId)) add('Subtópico não pertence ao módulo informado.');
  if (typeof q.id === 'string' && typeof q.subtopicId === 'string' && !q.id.startsWith('Q-REAL-' + q.subtopicId + '-')) add('ID da questão não corresponde ao subtópico.');
  if (!nonempty(q.topic)) add('Assunto da questão ausente.');
  if (!REAL_TYPES.includes(q.type)) add('Formato incompatível com o motor.');
  if (!['media', 'dificil', 'facil'].includes(q.difficulty)) add('Dificuldade inválida.');
  if (!nonempty(q.stem) || q.stem.trim().length < 30) add('Enunciado inexistente ou insuficiente.');
  const opts = q.options;
  if (!Array.isArray(opts) || opts.length < 2 || opts.length > 5 || opts.some(x => !nonempty(x))) add('Alternativas inválidas: esperado array de 2 a 5 textos.');
  else {
    if (q.type === 'ce' && (opts.length !== 2 || opts[0] !== 'CERTO' || opts[1] !== 'ERRADO')) add('C/E deve manter CERTO e ERRADO nesta ordem.');
    if (q.type !== 'ce' && opts.length < 3) add('Formato não C/E exige pelo menos três alternativas.');
    if (new Set(opts.map(normalize)).size !== opts.length) add('Há alternativas textualmente duplicadas.');
  }
  if (!Number.isInteger(q.answer) || !Array.isArray(opts) || q.answer < 0 || q.answer >= opts.length) add('Índice de resposta inválido.');
  if (!Array.isArray(q.optionComments) || !Array.isArray(opts) || q.optionComments.length !== opts.length || q.optionComments.some(x => !nonempty(x) || x.length < 25)) add('Comentários individualizados ausentes ou incompletos.');
  for (const field of ['explanation','concept','trap','examTip','newExample','challenge']) if (!nonempty(q[field]) || q[field].length < 35) add('Campo pedagógico insuficiente: ' + field + '.');
  if (Array.isArray(q.optionComments) && q.type !== 'ce' && new Set(q.optionComments.map(normalize)).size !== q.optionComments.length) add('Comentários de alternativas duplicados.');
  const f = q.fonte;
  if (!object(f)) add('Fonte identificável não informada.');
  else {
    for (const field of ['banca','orgao','cargo','prova','documentoProva','numeroQuestao']) if (!nonempty(f[field])) add('Fonte sem ' + field + '.');
    if (!Number.isInteger(f.ano) || f.ano < 1980 || f.ano > 2100) add('Ano da prova inválido.');
    if (!Number.isInteger(f.pagina) || f.pagina < 1) add('Página de origem inválida.');
    if (!object(f.direitos) || f.direitos.status !== 'REPRODUCAO_AUTORIZADA' || !nonempty(f.direitos.evidencia)) add('Reprodução do enunciado exige autorização/licença verificável; caso contrário produzir questão AUTORAL, não REAL.');
  }
  const g = q.gabaritoAuditado;
  if (!object(g) || !REAL_GABARITO_TYPES.includes(g.tipo)) add('Proveniência do gabarito não registrada.');
  else {
    if (!nonempty(g.fundamento) || g.fundamento.length < 40) add('Fundamentação da resposta insuficiente.');
    if (!Array.isArray(g.resolucoesIndependentes) || g.resolucoesIndependentes.length < 2 || g.resolucoesIndependentes.some(r => !object(r) || r.answer !== q.answer || !nonempty(r.justificativa) || r.justificativa.length < 40)) add('São exigidos dois registros de resolução técnica com índice e justificativa.');
    if (g.tipo === 'OFICIAL_CONFERIDO' && (!nonempty(g.documentoOficial) || !nonempty(g.evidenciaConferencia))) add('Gabarito oficial requer documento e registro de conferência.');
    if (g.tipo === 'TECNICO_REVISADO' && (!nonempty(g.avisoNaoOficial) || !/n[aã]o oficial/i.test(g.avisoNaoOficial))) add('Gabarito técnico deve ser explicitamente marcado como NÃO OFICIAL.');
  }
  if (!object(q.revisao) || q.revisao.aprovada !== true || !nonempty(q.revisao.registro)) add('Registro de revisão editorial não aprovado.');
  if (object(f) && f.ano < 2015) warn.push('Prova antiga: verificar contexto e versões da época.');
  if (q.difficulty === 'facil') warn.push('A dificuldade baixa é válida, mas a matriz inicial prioriza médias e difíceis.');
  return {ok:errors.length === 0,errors,warnings:warn};
}

export function validateRealBatch(items, {modules=[],existingQuestions=[]}={}) {
  if (!Array.isArray(items)) return {ok:false,approved:[],pending:[],errors:[{id:'LOTE',message:'O lote precisa ser um array de questões.'}],warnings:[],summary:{total:0,approved:0,pending:0}};
  const approved=[],pending=[],errors=[],warnings=[];
  const usedIds=new Set(existingQuestions.map(q=>q.id));
  const usedSources=new Set(existingQuestions.filter(q=>q?.tipo==='REAL' && object(q.fonte)).map(k));
  const usedPrints=new Set(existingQuestions.map(realQuestionFingerprint));
  for (const [i,q] of items.entries()) {
    const ref=nonempty(q?.id)?q.id:`ITEM-${i+1}`;
    if (q?.situacaoEditorial !== 'APROVADA') {
      pending.push({id:ref,motivo:q?.motivoPendencia || 'Aguardando aprovação e comprovação documental.'});
      continue;
    }
    const check=validateRealQuestion(q,modules);
    for (const e of check.errors) errors.push({id:ref,message:e});
    for (const e of check.warnings) warnings.push({id:ref,message:e});
    const duplicate=[];
    if (usedIds.has(q.id)) duplicate.push('ID duplicado no banco ou no lote.');
    const src=k(q),fp=realQuestionFingerprint(q);
    if (usedSources.has(src)) duplicate.push('Questão já cadastrada com a mesma identificação de prova.');
    if (usedPrints.has(fp)) duplicate.push('Enunciado e alternativas duplicados.');
    for (const e of duplicate) errors.push({id:ref,message:e});
    usedIds.add(q.id);usedSources.add(src);usedPrints.add(fp);
    if (check.ok && duplicate.length === 0) approved.push(q);
  }
  return {ok:errors.length===0,approved,pending,errors,warnings,summary:{total:items.length,approved:approved.length,pending:pending.length,rejected:items.length-approved.length-pending.length}};
}

/** Os mecanismos de exercício, banco e simulado usam o próprio stem.
 * O aviso acompanha a questão em TODOS esses fluxos, inclusive revisões.
 * Não modifica ID, opções, answer ou comentários.
 */
export function makeRealQuestionVisible(q) {
  const label=q?.gabaritoAuditado?.tipo==='OFICIAL_CONFERIDO'
    ? '[QUESTÃO DE PROVA — GABARITO OFICIAL CONFERIDO]'
    : '[QUESTÃO DE PROVA — GABARITO TÉCNICO REVISADO, NÃO OFICIAL]';
  return {...q,stem:`${label} ${q.stem}`};
}

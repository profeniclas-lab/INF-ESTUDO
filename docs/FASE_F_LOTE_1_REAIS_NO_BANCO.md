# Fase F — Lote 1 substitutivo: 33 questões REAIS no Banco

## Decisão confirmada

- **Nenhuma questão autoral nova**. Preserva as 652 questões autorais anteriores, sem excluí-las ou mudar gabaritos.
- Adiciona **33 questões REAIS**, provenientes de 5 provas de 2026, ao Banco de Questões. Total: **685**.
- Acrescenta **Origem: Todas / Reais / Autorais** aos filtros do Banco.
- As questões reais aparecem na prática com número de prova, cargo, banca, ano, tema e indicação da página original.
- Ao responder, as letras originais **A–D ou A–E são fixas**, sem embaralhar. A correção e as estatísticas usam os **mesmos mecanismos do Banco** (inclusive histórico, revisão e Banco de Erros) por ID estável.
- As questões reais não são itens autorais: seu `tipo` é `REAL` e sua proveniência documental é registrada.

## Como resolver

1. Banco de Questões → Origem → **Reais** → iniciar.
2. Clique em **Abrir PDF da prova** e consulte a página indicada (quando há URL direta).
3. Para os documentos IPAM e CRA-MG, o link externo leva à página da prova e pode exigir acesso ao serviço; se necessário, **selecione o PDF original no próprio dispositivo** e clique em Abrir PDF selecionado.
4. Leia o enunciado e as alternativas originais no PDF. Escolha a letra correspondente no aplicativo.
5. Veja a correção com o gabarito do **caderno correspondente**, fundamento e registro de tentativa.

**Importante:** por não haver autorização comprovada para reprodução integral, os enunciados e textos das alternativas **não estão copiados no aplicativo**. Assim, a experiência exige o documento original aberto ao lado; o programa permite responder e registrar normalmente. O selecionador de arquivo local não envia PDFs para terceiros nem os sincroniza; após recarregar a página é preciso selecionar o arquivo novamente, caso não haja URL direta acessível.

## Conteúdo da entrega

Arquivos para **substituir**:
- `js/data/questions.js` (importa as 33 reais sem alterar as 652 já existentes)
- `js/features/banco-questoes.js` (filtro Origem, fonte e PDF local)

Arquivo para **adicionar**:
- `js/data/informatica/fase-f-lote1-reais.js` (33 itens reais e seus gabaritos)
- `js/data/informatica/fase-f-lote1-referencias.js` (metadados e rastreio; opcional para auditoria)
- `tests/inf-fase-f-reais-no-banco.test.mjs`
- `docs/FASE_F_LOTE_1_REAIS_NO_BANCO.md`
- `docs/FASE_F_LOTE_1_REAIS_METADADOS.json`
- `docs/FASE_F_LOTE_1_RESULTADO_TESTES.md`
- `scripts/inf-fase-e-auditoria.mjs` e testes históricos da Fase D/E (continuam aferindo apenas as 652 questões curriculares).

**Não envie o ZIP anterior da Fase F!** Este pacote é um substituto que parte da Fase E/D e não importa o arquivo `fase-f-lote1-autorais.js` anterior. Não exige alterar `index.html`. Não sobrescreve `js/features/exercises.js` porque o original publicado já exclui `tipo === 'REAL'` das sessões de aprendizagem (dessa forma os 652 itens curriculares permanecem na mesma proporção).

## Testes históricos

A nova coleção aumenta o Banco global, mas a Fase D ainda deve ser aferida **separadamente** como 652 questões. Os testes antigos e o auditor da Fase E receberam um recorte explícito `tipo === AUTORAL`, evitando reprovar indevidamente módulos que agora contêm questões REAL adicionais.

## Origem e ressalvas

- CAU-SP/VUNESP, prova 001: 11 referências, sendo 10 de Informática e uma interdisciplinar; gabarito correspondente ao caderno, sem declaração de definitivo.
- CRA-PR/Instituto Consulplan, Tipo 1 Branca: 5 referências; gabarito preliminar.
- IPAM/Fundatec, cargo 10: 4 referências; gabarito definitivo.
- CRA-MG/FUMARC, caderno 1: 6 referências, incluindo uma interdisciplinar; gabarito oficial após recursos.
- IFPI/CSEP, Assistente em Administração, classe D: 7 referências interdisciplinares; documento correspondente ao cargo.

Essas quantidades totalizam 33. Os itens interdisciplinares podem ser selecionados por módulo/subtópico, ou pela Origem REAIS.

## Limitações de homologação

Os testes no ZIP verificam a integridade do banco, gabaritos, filtros e preservação da ordem das letras. O funcionamento efetivo do seletor de PDF e da interface completa depende de teste no navegador, nas versões publicadas do GitHub Pages. **Não foi feita autorização de cópia integral das provas**, nem se garante que os links externos continuem online.

O Banco atualmente registra a resposta imediatamente; a autoavaliação detalhada após cada item é um recurso dos exercícios pós-aula e não foi adicionada nesta revisão. Simulados/revisões que dependem do enunciado incorporado devem ser ajustados em lote próprio para trabalhar com consulta externa; esta entrega garante a resolução **no Banco de Questões**.

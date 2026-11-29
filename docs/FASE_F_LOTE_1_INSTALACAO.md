# Fase F — Lote 1 revisado — Instruções de instalação

Este ZIP **SUBSTITUI** o Lote 1 anterior, que o usuário não instalou. Não instale o lote antigo nem o Lote 0 separadamente.

## Substituir no repositório INF-ESTUDO, branch nova-arquitetura

- `index.html` — acrescenta no menu lateral o link **Questões reais (catálogo)**, sem alterar as rotas existentes.

- `js/data/questions.js` — importa 30 novos exercícios AUTORAIS e mantém os 652 objetos curriculares.
- `js/features/exercises.js` — impede que os complementos da Fase F alterem os exercícios pós-aula.
- Se já houve instalação experimental desta fase, substitua os arquivos da pasta `js/data/informatica/fase-f-lote1-*` e `js/data/informatica/real-questions.js`.

## Adicionar

- `js/data/informatica/fase-f-lote1-autorais.js`: 30 exercícios inteiramente AUTORAIS.
- `js/data/informatica/fase-f-lote1-referencias.js` e `.json`: 33 referências de questões de prova **REAIS** (24 de Informática + 9 interdisciplinares), sem enunciados originais.
- `js/data/informatica/real-questions.js`: arquivo de itens originais interativos (vazio neste lote porque direitos de reprodução não foram comprovados).
- `js/core/real-question-quality.js`: validador para futuras questões cuja reprodução esteja autorizada.
- `tests/inf-fase-f-lote01-revisado.test.mjs`: testes específicos.
- Documentos `docs/FASE_F_LOTE_1_*`: relatório, catálogo HTML, CSV, auditoria de fontes e instruções.

## Navegar pelo catálogo

O arquivo `docs/FASE_F_LOTE_1_CATALOGO_REAL.html` pode ser aberto localmente ou no GitHub Pages, no caminho `/INF-ESTUDO/docs/FASE_F_LOTE_1_CATALOGO_REAL.html`. Ele permite filtrar por tipo de prova e pesquisar módulos. O `index.html` deste pacote acrescenta um link simples que abre o catálogo em nova aba, sem modificar o roteador do aplicativo.

## Não modifica

Não altere qualquer arquivo de armazenamento, configurações do Google Drive, dados locais, backup ou OAuth. Não altere os 652 identificadores existentes.

## Homologação manual

1. Abra Módulos e confira os 27 módulos.
2. No Banco global, filtre INF-22 e veja os complementos de colaboração.
3. Inicie sessões com alternativas embaralhadas, verificando os comentários após responder.
4. Abra um exercício pós-aula dos módulos INF-04, INF-22 e INF-27 e confirme que mantém exatamente `2 x subtópicos + 6` itens.
5. Gere simulado, conclua-o e confira histórico, revisão e estatísticas.
6. Exporte/importa backup (após backup de segurança) e confirme progresso intacto.

**Importante:** os itens REAL do catálogo são metadados documentais, não questões de prova reproduzidas na sessão do Banco. Os 30 objetos praticáveis são AUTORAIS.

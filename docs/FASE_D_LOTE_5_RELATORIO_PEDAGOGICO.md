# INF-ESTUDO — Fase D / Lote 5 — Relatório pedagógico

## Escopo

Lote incremental, sem modificação do motor de progresso, persistência, backup, revisão ou regras de interface. Os cinco módulos novos possuem um cartão diagnóstico e uma aula por subtópico, quatro questões autorais por subtópico (duas médias, incluindo C/E, e duas difíceis). O aplicativo preserva as sessões com todas as médias mais seis difíceis distintas.

| Módulo | Tema | Subtópicos | Aulas | Diagnósticos | Questões | Sessão pós-aula |
|---|---|---:|---:|---:|---:|---:|
| INF-21 | Backup, recuperação e armazenamento em nuvem | 6 | 6 | 6 | 24 | 18 (12+6) |
| INF-22 | Colaboração digital: Workspace e Microsoft 365 | 6 | 6 | 6 | 24 | 18 (12+6) |
| INF-23 | PDF, digitalização e documentos eletrônicos | 6 | 6 | 6 | 24 | 18 (12+6) |
| INF-24 | Proteção de dados e cidadania digital no serviço público | 6 | 6 | 6 | 24 | 18 (12+6) |
| INF-25 | Produtividade e resolução de problemas cotidianos | 6 | 6 | 6 | 24 | 18 (12+6) |
| **Total** | | **30** | **30** | **30** | **120** | — |

Após esta instalação: 27 módulos planejados; **25 disponíveis**, 2 em preparação, **153 aulas, 153 diagnósticos e 612 questões** acumuladas. Os módulos INF-26 e INF-27 continuarão fora do motor até publicações posteriores.

## Contrato pedagógico preservado

- Cada aula contém `id`, `objective`, `introduction`, `concept`, `explanation`, `differences`, `example`, `examTip`, `commonMistakes`, `summary`, `reviewQuestion`, `reviewAnswer`. A interface da Fase D 1-R apresenta leitura por subtópico, verificação mental, conclusão e autoavaliação.
- Cada diagnóstico contém `subtopicId`, `front`, `back`, com a pergunta de aplicação na frente e resposta comentada no verso.
- As 120 questões usam os campos técnicos reconhecidos, sete formatos `ce`, `vf`, `afirmacoes`, `associacao`, `lacunas`, `classica`, `exceto`; estudos de caso foram expressos dentro dos formatos, sem novo `type`.
- Todas as alternativas têm comentários específicos e armazenam o índice original. C/E permanece `CERTO`, `ERRADO`, em ordem fixa.
- Cada questão inclui exemplo e desafio autorais distintos; não se cadastrou nenhuma questão real nem banca inventada.

## Assuntos por módulo

### INF-21 — Backup, recuperação e armazenamento em nuvem

**Objetivo:** Diferenciar cópias de segurança, sincronização e compartilhamento

- `INF-21-001` — Backup completo, incremental e diferencial
- `INF-21-002` — Cópia local, externa e em nuvem
- `INF-21-003` — Sincronização não equivale a backup
- `INF-21-004` — Versionamento, restauração e testes de recuperação
- `INF-21-005` — Serviços de nuvem, armazenamento e compartilhamento
- `INF-21-006` — Permissões, acesso e riscos em documentos compartilhados

### INF-22 — Colaboração digital: Workspace e Microsoft 365

**Objetivo:** Utilizar noções de colaboração e produtividade em nuvem

- `INF-22-001` — Google Drive, Docs, Sheets e Slides: noções
- `INF-22-002` — OneDrive, Word, Excel e PowerPoint na Web
- `INF-22-003` — Compartilhamento, permissões e acesso por link
- `INF-22-004` — Coautoria, comentários e histórico de versões
- `INF-22-005` — Calendários, reuniões e organização de atividades
- `INF-22-006` — Sincronização, edição offline e conflitos de versões

### INF-23 — PDF, digitalização e documentos eletrônicos

**Objetivo:** Compreender fluxos básicos de documentos digitais e sua acessibilidade

- `INF-23-001` — PDF: finalidade, leitura, exportação e impressão
- `INF-23-002` — Digitalização, OCR e características de imagem
- `INF-23-003` — Assinaturas eletrônicas e conceitos de verificação
- `INF-23-004` — Metadados, propriedades e organização documental
- `INF-23-005` — Acessibilidade digital: texto alternativo e estrutura
- `INF-23-006` — Proteção, compartilhamento e cuidados com informações

### INF-24 — Proteção de dados e cidadania digital no serviço público

**Objetivo:** Reconhecer boas práticas de tratamento de dados e uso responsável de serviços digitais

- `INF-24-001` — Dados pessoais, dados sensíveis e finalidade do tratamento
- `INF-24-002` — Princípios básicos da LGPD em rotinas administrativas
- `INF-24-003` — Compartilhamento seguro e minimização de dados
- `INF-24-004` — Transparência, sigilo, acesso e registro de operações
- `INF-24-005` — Serviços públicos digitais, gov.br e autenticação
- `INF-24-006` — Cuidados com dados em e-mails, planilhas e arquivos

### INF-25 — Produtividade e resolução de problemas cotidianos

**Objetivo:** Resolver situações administrativas comuns relacionadas a informática

- `INF-25-001` — Atalhos de produtividade e gerenciamento de janelas
- `INF-25-002` — Compatibilidade de formatos, impressoras e drivers
- `INF-25-003` — Falhas comuns de acesso, rede e impressão
- `INF-25-004` — Organização de pastas, versões e nomes de arquivos
- `INF-25-005` — Diagnóstico básico de erros sem alterar dados importantes
- `INF-25-006` — Boas práticas de ergonomia, acessibilidade e organização

## Validação das questões

`FASE_D_LOTE_5_BASE_EDITORIAL.json` registra o conjunto de proposições, distinções, caso, solução e erros plausíveis para cada subtópico. `FASE_D_LOTE_5_GABARITOS_120.json` apresenta, por ID, formato, nível, resposta determinada pelo conteúdo, alternativa gravada, comparação e fundamento.

Os testes do lote reconstruíram o gabarito textual das 120 questões sem utilizar `q.answer` para determinar o texto esperado: C/E e EXCETO usam proposições de controle; assertivas e V/F reclassificam proposições; associação reconstitui colunas; lacunas conferem definições; casos reavaliam a providência editorial. As permutações preservam comentário/alternativa original. **Essa é uma verificação cruzada dentro do mesmo processo autoral, NÃO uma revisão semântica humana independente.**

## Qualidade e limitações

Aulas são progressivas, com comparação de conceitos próximos, erro comum, contexto de servidor, exemplo e recuperação ativa. Foram incluídas questões legais com distinções explícitas (LGPD, assinatura simples/avançada/qualificada, gov.br), e ferramentas dependentes de conta, versão e política são qualificadas. As referências oficiais estão em `FASE_D_LOTE_5_FONTES_OFICIAIS.md`.

**Pendências:** verificação independente de cada item por outro revisor; homologação em navegador GitHub Pages; uso real de login, backup/Google Drive; testes visuais com tela e armazenamento de produção. Não declarar certificação pedagógica externa apenas com testes estruturais. O ZIP não contém nem altera registros de progresso local.

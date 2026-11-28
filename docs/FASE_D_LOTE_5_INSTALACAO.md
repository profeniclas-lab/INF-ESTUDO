# INF-ESTUDO — Fase D / Lote 5 — Instalação

**Repositório:** https://github.com/profeniclas-lab/INF-ESTUDO  
**Branch:** `nova-arquitetura`  
**Commit-base conferido:** `84220560be522479a084ee24bc05d79d5c9afecc` (28/11/2026).  
**Dependência:** Fase C, Fase D lotes 1-R, 2, 3 e **4 já instalados**.

O ZIP **não inclui** arquivos de progresso, OAuth ou backup. Não instale o Lote 5 isoladamente sobre uma versão anterior ao Lote 4: seus adaptadores importam INF-01 a INF-25, e arquivos ausentes podem impedir inicialização.

## Arquivos a substituir

1. `js/data/modules.js` — muda status apenas de INF-21 a INF-25 para `disponivel`.
2. `js/data/diagnostics.js` — adiciona imports/registro de diagnósticos INF-21 a INF-25.
3. `js/data/lessons.js` — adiciona imports/registro das aulas INF-21 a INF-25.
4. `js/data/questions.js` — adiciona imports/registro das questões INF-21 a INF-25.
5. `tests/inf-curriculo-fase-c.test.mjs` — atualiza expectativa de publicação gradual.
6. `tests/inf-fase-d-lote01r-data.test.mjs` — atualiza contagem acumulada.
7. `tests/inf-fase-d-lote02-data.test.mjs` — atualiza contagem acumulada.
8. `tests/inf-fase-d-lote03-data.test.mjs` — atualiza contagem acumulada.
9. `tests/inf-fase-d-lote04-data.test.mjs` — atualiza contagem acumulada e escopo dos módulos anteriores.

## Arquivos novos

- Conteúdo pedagógico (15 arquivos): para cada módulo `INF-21`, `INF-22`, `INF-23`, `INF-24`, `INF-25`, adicionar os três caminhos `js/data/informatica/inf-XX-lessons.js`, `inf-XX-diagnostics.js`, `inf-XX-questions.js`.
- Testes do lote: `tests/inf-fase-d-lote05-data.test.mjs`, `tests/inf-fase-d-lote05-gabaritos.test.mjs` e `tests/inf-fase-d-lote05-integracao.test.mjs`.
- Documentos do lote: `docs/FASE_D_LOTE_5_*`.

## Instalação manual

1. Fazer cópia do repositório/branch e guardar backup do progresso de teste, quando houver.
2. Confirmar que `js/data/informatica/inf-16-questions.js` até `inf-20-questions.js` já existem na branch.
3. Extrair o ZIP e fazer upload para a pasta raiz do repositório preservando a estrutura. Substituir os caminhos existentes; não apagar arquivos de módulos anteriores.
4. Conferir que todos os 15 arquivos de INF-21 a INF-25 foram adicionados, antes de abrir a aplicação.
5. Commitar as alterações no GitHub pelo navegador, aguardar a publicação normal do GitHub Pages e homologar em perfil de teste.

## Teste local (quando disponível Node)

```bash
node --test tests/inf-curriculo-fase-c.test.mjs tests/inf-fase-d-lote01r-data.test.mjs tests/inf-fase-d-lote02-data.test.mjs tests/inf-fase-d-lote03-data.test.mjs tests/inf-fase-d-lote04-data.test.mjs tests/inf-fase-d-lote05-data.test.mjs tests/inf-fase-d-lote05-gabaritos.test.mjs tests/inf-fase-d-lote05-integracao.test.mjs
```

O aplicativo GitHub Pages segue HTML/CSS/JS estático, sem precisar de Node em produção.

## Homologação manual após instalar

- Módulos: 25 disponíveis, INF-26 e INF-27 em preparação, cada um dos cinco novos com seis subtópicos.
- Aulas/diagnósticos: abrir INF-21-001 e INF-25-006; virar flashcards e testar autoavaliação persistida após recarga.
- Exercícios: em cada novo módulo, sessão de 18 itens (12 médias + 6 difíceis); resposta do C/E em ordem fixa; comentários exibidos no índice correto depois do embaralhamento.
- Banco global: filtrar módulo INF-24, subtópico INF-24-004, formato C/E, Não respondidas e verificar resultado. Conferir métricas de cobertura versus aproveitamento.
- Simulado: realizar teste de 20 questões, com seleção equilibrada e correção completa.
- Revisão/Banco de erros: não duplicar a mesma questão; conferir histórico e avaliação da causa.
- Persistência/Drive: testar backup e restauração somente em perfil descartável; jamais importar backup PT/ADM.

## Limites

A montagem local anterior inclui dependências de revisão simuladas, **não integradas neste ZIP**. A auditoria de gabaritos reconstrói respostas a partir de uma base editorial preparada no mesmo processo e **não substitui revisão externa independente**. O ambiente GitHub Pages não foi automatizado nesta entrega.

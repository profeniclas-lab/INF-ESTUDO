# INF-ESTUDO — Fase D, Lote 6 — Instalação

## Base exigida

**BASE CONFIRMADA:** este ZIP é incremental sobre o **Lote 5**. Uma verificação inicial encontrou apenas módulos até INF-20, mas uma nova verificação da branch `nova-arquitetura` identificou os cinco arquivos de questões INF-21 a INF-25 no commit `851a5cd56126702026a8dcde91a7e9d4132c4886`. Portanto, na versão atual conferida, você pode instalar o Lote 6 diretamente. Se estiver trabalhando em um clone ou branch que ainda não recebeu o Lote 5, instale-o antes; do contrário, haverá importações inexistentes.

### Destino

https://github.com/profeniclas-lab/INF-ESTUDO/tree/nova-arquitetura

### Substituir (4 arquivos)

- `js/data/modules.js` — publica INF-26 e INF-27; mantém os demais 25 módulos.
- `js/data/diagnostics.js` — importa os diagnósticos INF-01 a INF-27.
- `js/data/lessons.js` — importa as aulas INF-01 a INF-27.
- `js/data/questions.js` — importa as questões INF-01 a INF-27.

### Adicionar (6 arquivos)

- `js/data/informatica/inf-26-diagnostics.js`
- `js/data/informatica/inf-26-lessons.js`
- `js/data/informatica/inf-26-questions.js`
- `js/data/informatica/inf-27-diagnostics.js`
- `js/data/informatica/inf-27-lessons.js`
- `js/data/informatica/inf-27-questions.js`

### Testes e documentos

Envie os arquivos incluídos em `tests/` e `docs/` mantendo seus caminhos. Testes antigos são atualizados somente nas expectativas do total de módulos/aulas/questões e não devem modificar registros do estudante.

### Homologação manual recomendada

1. Na página Módulos, confirme **27 disponíveis e 0 pendentes**.
2. Abra INF-26 e INF-27 e percorra os cinco flashcards de cada módulo; confirme frente/verso e gravação da autoavaliação.
3. Abra as cinco aulas de cada módulo, marque a conclusão e registre a avaliação sem perder o progresso.
4. Em cada módulo, inicie Exercícios de Aprendizagem: confirme **16 questões** (10 médias + 6 difíceis). Confirme ordem fixa CERTO/ERRADO e embaralhamento das demais alternativas.
5. Responda uma questão errada e registre o motivo; depois confirme a agenda de revisão e o Banco de Erros.
6. No Banco global, filtre módulo, subtópico, formato, dificuldade e **Não respondidas**; confirme índices e correção.
7. Gere um simulado de 20 questões, conclua, confira correção e histórico.
8. Feche e reabra o aplicativo no mesmo navegador; confira persistência, exportação/importação e **backup manual no Google Drive**.
9. Verifique que os módulos INF-01 a INF-25 mantêm suas questões e progresso.

O ZIP **não** altera `index.html`, `js/core/storage.js`, OAuth/Google Drive ou arquivos de estado. Não efetue alterações diretas sobre o aplicativo enquanto os testes estiverem em execução.

### Testes automatizados locais

```bash
node --test tests/inf-fase-d-lote06-data.test.mjs tests/inf-fase-d-lote06-gabaritos.test.mjs tests/inf-fase-d-lote06-integracao.test.mjs
```

A montagem local com testes de regressão é documentada em `FASE_D_LOTE_6_RESULTADO_TESTES.txt`. Algumas dependências externas de revisão foram simuladas **somente durante os testes**, não incluídas no ZIP.

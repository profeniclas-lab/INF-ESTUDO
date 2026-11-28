# Instalação — Fase E / Lote 1

## Pré-requisitos

Repositório: `https://github.com/profeniclas-lab/INF-ESTUDO`, branch `nova-arquitetura`. Base conferida no commit `81469a8fc3bf3e0f15f83290c6231069a4c15918`.

1. Antes de qualquer mudança, faça um backup manual do progresso dentro do aplicativo e guarde uma cópia local.
2. Extraia este ZIP e copie **somente os caminhos presentes no pacote** para a mesma branch. Não apague outros arquivos.
3. O ZIP contém arquivos completos de questões em `js/data/informatica/` (substituições), `scripts/` (novo auditor), `tests/` (novos testes) e `docs/` (relatórios).
4. Não é necessário reinstalar a Fase D nem alterar os quatro adaptadores `modules.js`, `lessons.js`, `diagnostics.js`, `questions.js`.
5. Se os arquivos da branch mudarem após o commit conferido, compare antes com `docs/FASE_E_LOTE_1_MANIFESTO.json`: o campo `antesGitBlobSHA1` indica a versão esperada de cada arquivo a substituir. Não substitua cegamente mudanças mais recentes.

## Comandos opcionais para validação local

A partir da raiz do repositório, com Node.js recente:

```bash
node --test tests/inf-fase-e-lote01.test.mjs tests/inf-fase-e-lote01-preservacao.test.mjs
node scripts/inf-fase-e-auditoria.mjs
node scripts/inf-fase-e-auditoria.mjs --json
```

A execução dos demais testes antigos deve ocorrer com **todo o repositório** e ser registrada separadamente. Não execute testes usando o progresso pessoal; prefira perfil de navegador de testes.

## Checklist manual resumido

Veja `docs/FASE_E_LOTE_1_CHECKLIST_HOMOLOGACAO.md`. As verificações de GitHub Pages, OAuth e restauração de backup não foram realizadas nesta entrega.

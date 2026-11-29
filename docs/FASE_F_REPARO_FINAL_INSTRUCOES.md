# Fase F — Reparação: texto integral das provas dentro do Banco

## O que esta correção faz

Ela substitui a experiência de consulta externa a PDF por enunciados e alternativas textuais em `js/data/informatica/fase-f-lote1-textos-locais.js`, lidos diretamente pelo aplicativo. O usuário pode responder na própria tela, com o gabarito, a correção e o histórico. **Não cria questões autorais novas.** Preserva os 33 IDs originais e as 652 questões curriculares já existentes.

**Importante:** o ZIP distribuído não contém cópias integrais dos textos protegidos das bancas. O conversor incluído lê os cinco PDFs que você já possui e gera esse arquivo diretamente no seu computador; só o arquivo gerado deverá ser enviado ao seu próprio repositório quando estiver revisado. Depois da conversão, o Banco não abre PDFs, nem usa imagens de páginas, nem redireciona para outro site.

## Passo a passo (Windows; sem Node.js)

1. Faça backup do progresso pelo botão do INF-ESTUDO. Não apague os dados.
2. Extraia o ZIP preservando as pastas.
3. Coloque na pasta `provas-originais` os **cinco PDFs de provas** (não é necessário colocar os PDFs de gabarito); use os mesmos nomes dos arquivos enviados. O conversor contém a lista exata em `docs/referencias_33.json`.
4. Clique duas vezes em `1_PREPARAR_QUESTOES.bat`. Ele usa Python 3 e a biblioteca gratuita PyMuPDF. Caso falte a biblioteca, tenta instalá-la automaticamente. **Nenhum conteúdo do PDF é enviado para serviços externos.** Se Python 3 não estiver instalado, será necessário instalá-lo uma vez.
5. Confira a mensagem `Questões identificadas: 33 de 33`, sem erros ou pendências. **Não faça upload se o conversor avisar sobre problemas.**
6. Faça upload para a branch `nova-arquitetura` dos **três arquivos atualizados**: `js/data/questions.js`, `js/features/banco-questoes.js` e `js/data/informatica/fase-f-lote1-textos-locais.js` (este último terá sido gerado pelo conversor).
7. Abra o Banco > Origem > **Reais**. O texto do enunciado aparecerá antes dos botões com alternativas escritas por extenso, e os gabaritos manterão as letras originais.
8. Abra uma sessão de 1–2 questões, registre uma resposta e verifique o histórico e as estatísticas. Depois, faça uma restauração de teste a partir de um backup de exemplo; não sobrescreva seu progresso sem conferir a compatibilidade.

## Sem alteração no index.html

Não alteramos `index.html`, os módulos, o Drive, os backups nem as questões curriculares antigas. O arquivo `fase-f-lote1-reais.js` já está no repositório, portanto não precisa ser substituído.

## Cuidado na leitura dos enunciados

O conversor usa texto de PDFs com leiaute diferente: algumas questões têm colunas e tabelas. As tabelas das questões 28 e 29 da VUNESP foram reconstruídas em formato de texto. Antes da publicação, compare especialmente as questões com fórmulas, símbolos, tabelas e textos que atravessam páginas. `auditadoTextualmente` refere-se a validações estruturais e não substitui revisão de leitura humana.

## Verificações executadas

O conversor foi testado com os cinco PDFs anexados, reconheceu 33 questões e produziu 33 enunciados e seus conjuntos A–D ou A–E, sem IDs duplicados. Os testes unitários do Banco confirmam texto presente, ordem original das alternativas e registro de resposta correta quando o arquivo gerado é usado.

## Situação dos comentários

A lógica de correção e os campos de fundamento existentes foram preservados. Nem todas as 33 explicações das alternativas incorretas são específicas: algumas se limitam a indicar que a alternativa não corresponde ao gabarito. Isso é uma **pendência pedagógica**, e não será declarado como revisão semântica completa.

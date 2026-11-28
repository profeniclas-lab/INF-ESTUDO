# Checklist de homologação integrada — INF-ESTUDO

**Documento de testes a executar, NÃO comprovante de execução.** Use perfil de navegador de testes e progresso fictício. Não compartilhe senhas, tokens ou arquivos com dados pessoais.

## 1. Inicialização e navegação
- [ ] Abrir o GitHub Pages sem erros no console JavaScript.
- [ ] Exibir 27 módulos e nenhum conteúdo POR/RED/ADM.
- [ ] Abrir pelo menos um módulo de cada lote e navegar entre aulas.
- [ ] Conferir visualização clara/escura e layout em tela pequena.

## 2. Ensino e correção
- [ ] Em cada módulo, o diagnóstico mostra um flashcard por subtópico e registra Sei/Dúvida/Não sei.
- [ ] As aulas mostram introdução, teoria, distinções, exemplos, erros comuns, resumo, recuperação ativa e autoavaliação.
- [ ] Exercícios por módulo: 2×subtópicos questões médias + 6 difíceis; nenhuma repetida.
- [ ] Correção detalha todas as alternativas e salva a marcação de confiança/causa do erro.
- [ ] Verificar especificamente os oito enunciados de lacunas corrigidos e os 40 comentários individualizados.

## 3. Banco, erros, simulados e estatísticas
- [ ] Banco de Questões filtra área, módulo, subtópico, formato, dificuldade e situação, incluindo Não respondidas.
- [ ] Reabrir questão respondida não muda a alternativa correta depois do embaralhamento.
- [ ] Revisão espaçada não duplica IDs; banco de erros preserva reincidências e tentativas anteriores.
- [ ] Simulado de 20 itens pode ser finalizado, apresenta gabarito e histórico.
- [ ] Aproveitamento de módulos considera 20% diagnóstico, 30% aulas, 30% exercícios, 20% banco.
- [ ] Ao atingir 75 pontos, módulo sai apenas de pendências do Dashboard, sem sumir do catálogo.

## 4. Persistência e backup
- [ ] Recarregar navegador preserva respostas, aulas, marcações e histórico.
- [ ] Exportar backup JSON, importar em **perfil de teste**, comparar registros antes/depois.
- [ ] Fazer backup manual no Drive com conta de testes; conferir pasta/arquivo INF-ESTUDO, autenticação e restauração.
- [ ] Tentar importar backup de PT/ADM no perfil de teste: deve rejeitar sem sobrescrever progresso INF.
- [ ] Conferir conflito entre abas e atualização de página durante gravação.

## 5. Revisão pedagógica independente
- [ ] Selecionar item por ID, resolvê-lo sem consultar `answer`, registrar justificativa/fonte e comparar com gabarito.
- [ ] Marcar ambiguidades ou versões dependentes do software; não publicar alterações de gabarito sem versionamento.
- [ ] Revisar os 163 campos trap repetidos e as 132 dicas de concurso repetidas, com prioridade para itens de alto impacto.

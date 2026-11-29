# Resultado de testes — Fase F, Lote 1 revisado

## Execuções realizadas

| Escopo | Resultado | Observações |
|---|---:|---|
| Nova suíte de referências, gabaritos por cargo, autorais, integridade (9 testes) | 9/9 aprovados | Testes específicos no pacote |
| 16 suítes selecionadas, incluindo regressão curricular histórica | 116/116 aprovados | Histórico restrito aos 652 itens da Fase D; novos itens testados separadamente |
| Suíte ampliada com todas as 23 entradas presentes na montagem local | 116 aprovados, 7 falhas de carregamento | As sete falhas ocorrem também na montagem base D+E, sem a Fase F; faltam dependências do motor e recursos não incluídos nos ZIPs incrementais |
| Sintaxe JS dos arquivos modificados | Aprovada | `node --check` |
| Auditoria da Fase E, restrita ao currículo original | 652 questões, 0 erros e 295 observações | Rodou sem alterar dados |
| Integridade dos 30 itens e 33 referências | Aprovada | IDs únicos, formatos, gabaritos e atributos de fonte |

**Limites:** não se declara homologação completa de navegador, backup, histórico, revisões, simulados e interface com GitHub Pages. O teste de consistência do catálogo e dos textos explicativos não é revisão semântica independente dos itens originais. O documento CRA-PR é preliminar. A interface HTML do catálogo não foi testada em todos os navegadores.

## Observação sobre sete falhas do teste ampliado

No ambiente de validação montado a partir de ZIPs anteriores, faltam arquivos do motor que não são distribuídos nesses ZIPs. As mesmas sete falhas foram reproduzidas na montagem de referência sem o novo lote, ou seja, **não são falhas causadas pela Fase F**. As 16 suítes executáveis passaram integralmente.

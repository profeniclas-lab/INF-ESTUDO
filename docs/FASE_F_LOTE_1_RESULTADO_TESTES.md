# Fase F — Lote 1: resultado de testes

Data: 29/11/2026. Base: branch `nova-arquitetura`, catálogo curricular Fases D/E com 652 itens.

- Testes específicos das 33 questões reais no Banco: **10/10 passaram**.
- Conjunto local geral de 124 entradas de teste: **117 aprovações, sete suítes bloqueadas** por dependências do motor ausentes da montagem parcial. Essas sete suítes não foram homologadas.
- Testes antigos atualizados: verificam apenas `tipo === 'AUTORAL'` (652 itens curriculares), enquanto o teste F verifica os 33 reais.
- Verificação estática: os 33 itens têm IDs distintos, módulo e subtópico válido, letra de gabarito válida e fonte consultável; as opções A–D/A–E permanecem na ordem original.
- Fluxo de interface testado com dependências locais simuladas: filtrar por origem REAL, selecionar a sessão de 33, abrir referência, registrar resposta, renderizar correção e preservar a tentativa depois do encerramento.

**Pendências:** teste real no navegador do GitHub Pages; disponibilidade futura dos links externos; seleção do PDF local em ambiente real; testes integrados de persistência/revisão com o motor original, de OAuth e de backup/restauração.

**Sem novos itens autorais**. As 652 questões autorais já existentes permanecem preservadas.

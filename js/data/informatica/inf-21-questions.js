/** INF-ESTUDO — Fase D/Lote 5: Backup, recuperação e armazenamento em nuvem. Material autoral. */
export const INF_21_QUESTIONS = [
  {
    "id": "Q-INF-21-001-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-001",
    "topic": "Backup completo, incremental e diferencial",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre backup completo, incremental e diferencial, julgue CERTO ou ERRADO: Para uma cadeia incremental típica, a restauração pode exigir o backup completo e incrementais subsequentes.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Marcar CERTO está adequado porque Cada incremento contém alterações em relação ao backup anterior da cadeia.",
      "Marcar ERRADO é inadequado porque Cada incremento contém alterações em relação ao backup anterior da cadeia. A proposição é compatível com o conteúdo."
    ],
    "explanation": "CERTO: Cada incremento contém alterações em relação ao backup anterior da cadeia. O conceito central exige diferenciar Backup completo, Backup incremental e Backup diferencial conforme suas funções. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado.",
    "concept": "Neste assunto, distinguem-se três elementos: Backup completo é cópia de todo o conjunto selecionado a cada execução. Backup incremental é cópia das alterações desde o último backup pertinente, completo ou incremental. Backup diferencial é cópia das alterações acumuladas desde o último backup completo. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental. O diferencial utiliza o último completo como referência, ao contrário do incremental. Uma cadeia incompleta impede recuperar o ponto pretendido apesar da presença de diversos arquivos de cópia.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
    "newExample": "Numa orientação nova sobre backup completo, incremental e diferencial, uma equipe compara duas afirmações: “Para restaurar com uma estratégia diferencial típica, usa-se a cópia completa e o diferencial escolhido.” e “O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental.”. A primeira é fundamentada por O diferencial acumula alterações desde o completo.",
    "challenge": "Reescreva a frase “O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-001-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-001",
    "topic": "Backup completo, incremental e diferencial",
    "type": "lacunas",
    "difficulty": "media",
    "stem": "Ao redigir o manual de formação da equipe, complete os três campos com o conceito correto: “cópia de todo o conjunto selecionado a cada execução.” corresponde a ____; “cópia das alterações desde o último backup pertinente, completo ou incremental.” corresponde a ____; e “cópia das alterações acumuladas desde o último backup completo.” corresponde a ____. Selecione o preenchimento na mesma ordem.",
    "options": [
      "Backup incremental / Backup completo / Backup diferencial",
      "Backup completo / Backup diferencial / Backup incremental",
      "Backup completo / Backup incremental / Backup diferencial",
      "Backup diferencial / Backup incremental / Backup completo"
    ],
    "answer": 2,
    "optionComments": [
      "A lacuna 1 pede “Backup completo”, porque cópia de todo o conjunto selecionado a cada execução. A opção usa “Backup incremental”, que corresponde a outro conceito e altera o sentido do documento.",
      "A lacuna 2 pede “Backup incremental”, porque cópia das alterações desde o último backup pertinente, completo ou incremental. A opção usa “Backup diferencial”, que corresponde a outro conceito e altera o sentido do documento.",
      "Combinação coerente com as definições: Backup completo — cópia de todo o conjunto selecionado a cada execução.; Backup incremental — cópia das alterações desde o último backup pertinente, completo ou incremental.; Backup diferencial — cópia das alterações acumuladas desde o último backup completo.",
      "A lacuna 1 pede “Backup completo”, porque cópia de todo o conjunto selecionado a cada execução. A opção usa “Backup diferencial”, que corresponde a outro conceito e altera o sentido do documento."
    ],
    "explanation": "Cada definição deve ser preenchida na ordem: Backup completo / Backup incremental / Backup diferencial. Backup completo: cópia de todo o conjunto selecionado a cada execução.; Backup incremental: cópia das alterações desde o último backup pertinente, completo ou incremental.; Backup diferencial: cópia das alterações acumuladas desde o último backup completo. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado.",
    "concept": "Neste assunto, distinguem-se três elementos: Backup completo é cópia de todo o conjunto selecionado a cada execução. Backup incremental é cópia das alterações desde o último backup pertinente, completo ou incremental. Backup diferencial é cópia das alterações acumuladas desde o último backup completo. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental. O diferencial utiliza o último completo como referência, ao contrário do incremental. Uma cadeia incompleta impede recuperar o ponto pretendido apesar da presença de diversos arquivos de cópia.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
    "newExample": "No manual do setor, foram anotados os termos Backup incremental e Backup diferencial; o primeiro significa cópia das alterações desde o último backup pertinente, completo ou incremental.",
    "challenge": "Construa uma tabela com Backup completo, Backup incremental e Backup diferencial e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-001-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-001",
    "topic": "Backup completo, incremental e diferencial",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Situação-problema: O setor arquiva centenas de formulários e pretende recuperar documentos de quarta-feira mantendo cópias completas de domingo e cópias sucessivas nos dias úteis.\nDurante uma revisão de procedimentos relativos a Backup completo e Backup incremental, quatro afirmações foram propostas. Assinale a alternativa que constitui a EXCEÇÃO (EXCETO): aquela que não é tecnicamente sustentada pelos conceitos estudados.",
    "options": [
      "Para uma cadeia incremental típica, a restauração pode exigir o backup completo e incrementais subsequentes.",
      "Para restaurar com uma estratégia diferencial típica, usa-se a cópia completa e o diferencial escolhido.",
      "Backup completo pode simplificar a recuperação, mas costuma copiar mais dados.",
      "O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental."
    ],
    "answer": 3,
    "optionComments": [
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. Cada incremento contém alterações em relação ao backup anterior da cadeia.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. O diferencial acumula alterações desde o completo.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
      "Esta é a EXCEÇÃO solicitada: O diferencial utiliza o último completo como referência, ao contrário do incremental. Assim, a proposição não pode ser tomada como regra correta."
    ],
    "explanation": "O comando pede a única proposição não sustentada. O diferencial utiliza o último completo como referência, ao contrário do incremental. As demais afirmações expressam regras tecnicamente válidas. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado.",
    "concept": "Neste assunto, distinguem-se três elementos: Backup completo é cópia de todo o conjunto selecionado a cada execução. Backup incremental é cópia das alterações desde o último backup pertinente, completo ou incremental. Backup diferencial é cópia das alterações acumuladas desde o último backup completo. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental. O diferencial utiliza o último completo como referência, ao contrário do incremental. Uma cadeia incompleta impede recuperar o ponto pretendido apesar da presença de diversos arquivos de cópia.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
    "newExample": "Outra unidade precisa resolver problema semelhante: O setor arquiva centenas de formulários e pretende recuperar documentos de quarta-feira mantendo cópias completas de domingo e cópias sucessivas nos dias úteis. Antes de agir, registra a justificativa: Na modalidade incremental, recuperar o completo e os incrementos sucessivos até a data é a regra geral.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Identificar a política adotada e reconstruir a cadeia de cópias necessária para a quarta-feira.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-001-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-001",
    "topic": "Backup completo, incremental e diferencial",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "No exame conjunto das proposições sobre Backup completo e conceitos relacionados, identifique quais assertivas estão tecnicamente corretas.\nI. O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental.\nII. Para uma cadeia incremental típica, a restauração pode exigir o backup completo e incrementais subsequentes.\nIII. Backup completo pode simplificar a recuperação, mas costuma copiar mais dados.",
    "options": [
      "Apenas II e III",
      "Apenas I e III",
      "Nenhuma das assertivas",
      "Apenas II"
    ],
    "answer": 0,
    "optionComments": [
      "Combinação correta. I: O diferencial utiliza o último completo como referência, ao contrário do incremental.; II: Cada incremento contém alterações em relação ao backup anterior da cadeia.; III: Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
      "A escolha classifica incorretamente a assertiva I. O diferencial utiliza o último completo como referência, ao contrário do incremental. A combinação das três proposições deve ser Apenas II e III.",
      "A escolha classifica incorretamente a assertiva II. Cada incremento contém alterações em relação ao backup anterior da cadeia. A combinação das três proposições deve ser Apenas II e III.",
      "A escolha classifica incorretamente a assertiva III. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução. A combinação das três proposições deve ser Apenas II e III."
    ],
    "explanation": "As assertivas verdadeiras são identificadas individualmente, produzindo Apenas II e III. O diferencial utiliza o último completo como referência, ao contrário do incremental. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado.",
    "concept": "Neste assunto, distinguem-se três elementos: Backup completo é cópia de todo o conjunto selecionado a cada execução. Backup incremental é cópia das alterações desde o último backup pertinente, completo ou incremental. Backup diferencial é cópia das alterações acumuladas desde o último backup completo. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: O backup diferencial copia apenas mudanças desde o último incremental, como se fosse o incremental. O diferencial utiliza o último completo como referência, ao contrário do incremental. Uma cadeia incompleta impede recuperar o ponto pretendido apesar da presença de diversos arquivos de cópia.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado. Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
    "newExample": "Em uma prova prática simulada sobre backup completo, incremental e diferencial, a equipe verifica que Backup completo pode simplificar a recuperação, mas costuma copiar mais dados. porque Copiar o conjunto integral tende a exigir mais espaço e tempo de execução.",
    "challenge": "Explique em quais condições a observação “Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-002-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-002",
    "topic": "Cópia local, externa e em nuvem",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre cópia local, externa e em nuvem, julgue CERTO ou ERRADO: Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Marcar CERTO é inadequado: Original e cópia podem ser perdidos simultaneamente no mesmo incidente. A afirmação não corresponde ao conceito.",
      "Marcar ERRADO está correto: Original e cópia podem ser perdidos simultaneamente no mesmo incidente. A afirmação contraria o fundamento técnico."
    ],
    "explanation": "ERRADO: Original e cópia podem ser perdidos simultaneamente no mesmo incidente. O conceito central exige diferenciar Cópia local, Cópia externa e Cópia em nuvem conforme suas funções. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
    "concept": "Neste assunto, distinguem-se três elementos: Cópia local é cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho. Cópia externa é cópia mantida em localização ou meio separado do ambiente principal. Cópia em nuvem é cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. Falta de separação entre original e cópia amplia o impacto de danos físicos e falhas administrativas.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional. Um incidente no mesmo prédio pode atingir original e cópia.",
    "newExample": "Numa orientação nova sobre cópia local, externa e em nuvem, uma equipe compara duas afirmações: “A nuvem requer controle de credenciais, permissões e disponibilidade de restauração.” e “Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento.”. A primeira é fundamentada por O armazenamento remoto não elimina responsabilidades de segurança.",
    "challenge": "Reescreva a frase “Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-002-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-002",
    "topic": "Cópia local, externa e em nuvem",
    "type": "vf",
    "difficulty": "media",
    "stem": "Ao examinar três declarações feitas durante a orientação de servidores sobre o tema, julgue cada afirmação como verdadeira (V) ou falsa (F) e selecione a sequência correta.\nI. Uma cópia externa reduz a exposição a incidentes que atingem fisicamente o local principal.\nII. Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento.\nIII. A nuvem requer controle de credenciais, permissões e disponibilidade de restauração.",
    "options": [
      "F – F – V",
      "V – F – V",
      "V – V – V",
      "V – F – F"
    ],
    "answer": 1,
    "optionComments": [
      "A proposição I foi classificada incorretamente nessa sequência. Separação de local protege contra eventos concentrados numa instalação. Por isso, seu valor deve ser V, e não F.",
      "Sequência fundamentada: I é V porque Separação de local protege contra eventos concentrados numa instalação.; II é F porque Original e cópia podem ser perdidos simultaneamente no mesmo incidente.; III é V porque O armazenamento remoto não elimina responsabilidades de segurança..",
      "A proposição II foi classificada incorretamente nessa sequência. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. Por isso, seu valor deve ser F, e não V.",
      "A proposição III foi classificada incorretamente nessa sequência. O armazenamento remoto não elimina responsabilidades de segurança. Por isso, seu valor deve ser V, e não F."
    ],
    "explanation": "A sequência é V – F – V: I=V; II=F; III=V. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
    "concept": "Neste assunto, distinguem-se três elementos: Cópia local é cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho. Cópia externa é cópia mantida em localização ou meio separado do ambiente principal. Cópia em nuvem é cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. Falta de separação entre original e cópia amplia o impacto de danos físicos e falhas administrativas.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional. Um incidente no mesmo prédio pode atingir original e cópia.",
    "newExample": "No manual do setor, foram anotados os termos Cópia em nuvem e Cópia local; o primeiro significa cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção.",
    "challenge": "Construa uma tabela com Cópia local, Cópia externa e Cópia em nuvem e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-002-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-002",
    "topic": "Cópia local, externa e em nuvem",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Situação-problema: Uma escola mantém planilhas no computador da secretaria e uma segunda cópia no mesmo disco, mas precisa preservar documentos após falha ou sinistro. A equipe deve manter a finalidade do serviço, evitar divulgações indevidas e justificar uma única providência. Qual das alternativas atende melhor ao problema descrito?",
    "options": [
      "Combinar cópia separada, protegida e com restauração testada, conforme a política do órgão.",
      "Manter duas pastas diferentes no mesmo disco como única proteção.",
      "Deixar mídia externa permanentemente conectada e gravável por todos.",
      "Usar conta pessoal de nuvem sem autorização e sem controle de acesso."
    ],
    "answer": 0,
    "optionComments": [
      "Esta medida responde ao caso específico: A separação reduz risco de perda simultânea e o teste confirma recuperabilidade. Antes de executar, deve-se confirmar: Inventariar localização, acesso, calendário, retenção, cópia isolada e ensaios de restauração em ambiente controlado.",
      "Esta decisão não atende às condições da situação: Ambas dependem do mesmo equipamento e podem falhar juntas. O cuidado necessário é A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
      "Esta decisão não atende às condições da situação: A cópia pode sofrer exclusão indevida ou o mesmo incidente do ambiente principal. O cuidado necessário é A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
      "Esta decisão não atende às condições da situação: A instituição perde governança sobre dados, acesso e retenção. O cuidado necessário é A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional."
    ],
    "explanation": "Conduta aplicável: Combinar cópia separada, protegida e com restauração testada, conforme a política do órgão. A separação reduz risco de perda simultânea e o teste confirma recuperabilidade. As outras condutas apresentam riscos específicos: Ambas dependem do mesmo equipamento e podem falhar juntas.; A cópia pode sofrer exclusão indevida ou o mesmo incidente do ambiente principal.; A instituição perde governança sobre dados, acesso e retenção.. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
    "concept": "Neste assunto, distinguem-se três elementos: Cópia local é cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho. Cópia externa é cópia mantida em localização ou meio separado do ambiente principal. Cópia em nuvem é cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. Falta de separação entre original e cópia amplia o impacto de danos físicos e falhas administrativas.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional. Um incidente no mesmo prédio pode atingir original e cópia.",
    "newExample": "Outra unidade precisa resolver problema semelhante: Uma escola mantém planilhas no computador da secretaria e uma segunda cópia no mesmo disco, mas precisa preservar documentos após falha ou sinistro. Antes de agir, registra a justificativa: A separação reduz risco de perda simultânea e o teste confirma recuperabilidade.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Combinar cópia separada, protegida e com restauração testada, conforme a política do órgão.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-002-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-002",
    "topic": "Cópia local, externa e em nuvem",
    "type": "associacao",
    "difficulty": "dificil",
    "stem": "Associe os itens da Coluna I às descrições da Coluna II, considerando a atividade administrativa.\nColuna I: 1. Cópia local; 2. Cópia externa; 3. Cópia em nuvem\nColuna II: A. cópia mantida em localização ou meio separado do ambiente principal.; B. cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção.; C. cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho.\nAssinale a sequência de correspondências correta.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "A associação do item 1 está incorreta: Cópia local significa “cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho.”, e não “cópia mantida em localização ou meio separado do ambiente principal.”. Por isso, o item 1 deve corresponder à letra C.",
      "A relação correta é 1-C, 2-A, 3-B: Cópia local significa cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho.; Cópia externa significa cópia mantida em localização ou meio separado do ambiente principal.; Cópia em nuvem significa cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção.",
      "A associação do item 1 está incorreta: Cópia local significa “cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho.”, e não “cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção.”. Por isso, o item 1 deve corresponder à letra C.",
      "A associação do item 2 está incorreta: Cópia externa significa “cópia mantida em localização ou meio separado do ambiente principal.”, e não “cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção.”. Por isso, o item 2 deve corresponder à letra A."
    ],
    "explanation": "Correspondências independentes de posição: 1-C, 2-A, 3-B. Cópia local: cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho.; Cópia externa: cópia mantida em localização ou meio separado do ambiente principal.; Cópia em nuvem: cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.",
    "concept": "Neste assunto, distinguem-se três elementos: Cópia local é cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho. Cópia externa é cópia mantida em localização ou meio separado do ambiente principal. Cópia em nuvem é cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Guardar o backup no mesmo computador elimina os riscos de defeito físico ou furto do equipamento. Original e cópia podem ser perdidos simultaneamente no mesmo incidente. Falta de separação entre original e cópia amplia o impacto de danos físicos e falhas administrativas.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional. Um incidente no mesmo prédio pode atingir original e cópia.",
    "newExample": "Em uma prova prática simulada sobre cópia local, externa e em nuvem, a equipe verifica que Uma cópia local pode acelerar restauração de rotina, mas compartilhar riscos com a origem. porque Um incidente no mesmo prédio pode atingir original e cópia.",
    "challenge": "Explique em quais condições a observação “A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-003-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-003",
    "topic": "Sincronização não equivale a backup",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre sincronização não equivale a backup, julgue CERTO ou ERRADO: Sincronizar uma pasta pode propagar exclusões acidentais a outros dispositivos.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Marcar CERTO está adequado porque O mecanismo replica mudanças, inclusive mudanças indesejadas.",
      "Marcar ERRADO é inadequado porque O mecanismo replica mudanças, inclusive mudanças indesejadas. A proposição é compatível com o conteúdo."
    ],
    "explanation": "CERTO: O mecanismo replica mudanças, inclusive mudanças indesejadas. O conceito central exige diferenciar Sincronização, Backup independente e Exclusão sincronizada conforme suas funções. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
    "concept": "Neste assunto, distinguem-se três elementos: Sincronização é propagação de alterações entre dispositivos ou repositórios conectados. Backup independente é cópia recuperável mantida com retenção e separação suficientes para recuperação. Exclusão sincronizada é remoção propagada a outras cópias sincronizadas segundo as regras do serviço. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Confundir sincronização com backup pode transformar uma única exclusão em perda disseminada.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas. Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
    "newExample": "Numa orientação nova sobre sincronização não equivale a backup, uma equipe compara duas afirmações: “Versionamento e retenção podem ajudar a recuperar arquivos, mas dependem das configurações.” e “Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável.”. A primeira é fundamentada por O histórico do serviço pode ter limites e prazos.",
    "challenge": "Reescreva a frase “Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-003-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-003",
    "topic": "Sincronização não equivale a backup",
    "type": "afirmacoes",
    "difficulty": "media",
    "stem": "No exame conjunto das proposições sobre Sincronização e conceitos relacionados, identifique quais assertivas estão tecnicamente corretas.\nI. Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável.\nII. Sincronizar uma pasta pode propagar exclusões acidentais a outros dispositivos.\nIII. Backup independente deve permitir recuperar uma versão mesmo após alteração indevida da origem.",
    "options": [
      "Apenas II e III",
      "Apenas I e III",
      "Nenhuma das assertivas",
      "Apenas II"
    ],
    "answer": 0,
    "optionComments": [
      "Combinação correta. I: A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada.; II: O mecanismo replica mudanças, inclusive mudanças indesejadas.; III: Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
      "A escolha classifica incorretamente a assertiva I. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. A combinação das três proposições deve ser Apenas II e III.",
      "A escolha classifica incorretamente a assertiva II. O mecanismo replica mudanças, inclusive mudanças indesejadas. A combinação das três proposições deve ser Apenas II e III.",
      "A escolha classifica incorretamente a assertiva III. Recuperação pressupõe disponibilidade de cópia útil além do estado atual. A combinação das três proposições deve ser Apenas II e III."
    ],
    "explanation": "As assertivas verdadeiras são identificadas individualmente, produzindo Apenas II e III. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
    "concept": "Neste assunto, distinguem-se três elementos: Sincronização é propagação de alterações entre dispositivos ou repositórios conectados. Backup independente é cópia recuperável mantida com retenção e separação suficientes para recuperação. Exclusão sincronizada é remoção propagada a outras cópias sincronizadas segundo as regras do serviço. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Confundir sincronização com backup pode transformar uma única exclusão em perda disseminada.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas. Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
    "newExample": "No manual do setor, foram anotados os termos Sincronização e Backup independente; o primeiro significa propagação de alterações entre dispositivos ou repositórios conectados.",
    "challenge": "Construa uma tabela com Sincronização, Backup independente e Exclusão sincronizada e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-003-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-003",
    "topic": "Sincronização não equivale a backup",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Situação-problema: Um atendente apaga por engano uma pasta sincronizada e percebe que o desaparecimento ocorreu também no segundo computador. A equipe deve manter a finalidade do serviço, evitar divulgações indevidas e justificar uma única providência. Qual das alternativas atende melhor ao problema descrito?",
    "options": [
      "Esperar que a segunda pasta sincronizada permaneça intacta sem verificar.",
      "Consultar o histórico ou a lixeira do serviço e restaurar de cópia independente, conforme procedimentos.",
      "Criar outro atalho para a pasta sincronizada e chamar isso de backup.",
      "Desligar o serviço e apagar a lixeira sem consultar a retenção."
    ],
    "answer": 1,
    "optionComments": [
      "Esta decisão não atende às condições da situação: A exclusão pode ter sido propagada antes da conferência. O cuidado necessário é Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
      "Esta medida responde ao caso específico: A duplicação sincronizada não garante cópia anterior recuperável. Antes de executar, deve-se confirmar: Identificar a origem, verificar lixeira e histórico, testar restauração controlada e instituir backup separado.",
      "Esta decisão não atende às condições da situação: Atalho não cria cópia independente dos dados. O cuidado necessário é Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
      "Esta decisão não atende às condições da situação: Isso pode eliminar vias de recuperação ainda disponíveis. O cuidado necessário é Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas."
    ],
    "explanation": "Conduta aplicável: Consultar o histórico ou a lixeira do serviço e restaurar de cópia independente, conforme procedimentos. A duplicação sincronizada não garante cópia anterior recuperável. As outras condutas apresentam riscos específicos: A exclusão pode ter sido propagada antes da conferência.; Atalho não cria cópia independente dos dados.; Isso pode eliminar vias de recuperação ainda disponíveis.. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
    "concept": "Neste assunto, distinguem-se três elementos: Sincronização é propagação de alterações entre dispositivos ou repositórios conectados. Backup independente é cópia recuperável mantida com retenção e separação suficientes para recuperação. Exclusão sincronizada é remoção propagada a outras cópias sincronizadas segundo as regras do serviço. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Confundir sincronização com backup pode transformar uma única exclusão em perda disseminada.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas. Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
    "newExample": "Outra unidade precisa resolver problema semelhante: Um atendente apaga por engano uma pasta sincronizada e percebe que o desaparecimento ocorreu também no segundo computador. Antes de agir, registra a justificativa: A duplicação sincronizada não garante cópia anterior recuperável.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Consultar o histórico ou a lixeira do serviço e restaurar de cópia independente, conforme procedimentos.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-003-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-003",
    "topic": "Sincronização não equivale a backup",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Durante uma revisão de procedimentos relativos a Sincronização e Backup independente, quatro afirmações foram propostas. Assinale a alternativa que constitui a EXCEÇÃO (EXCETO): aquela que não é tecnicamente sustentada pelos conceitos estudados.",
    "options": [
      "Sincronizar uma pasta pode propagar exclusões acidentais a outros dispositivos.",
      "Versionamento e retenção podem ajudar a recuperar arquivos, mas dependem das configurações.",
      "Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável.",
      "Backup independente deve permitir recuperar uma versão mesmo após alteração indevida da origem."
    ],
    "answer": 2,
    "optionComments": [
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. O mecanismo replica mudanças, inclusive mudanças indesejadas.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. O histórico do serviço pode ter limites e prazos.",
      "Esta é a EXCEÇÃO solicitada: A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Assim, a proposição não pode ser tomada como regra correta.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. Recuperação pressupõe disponibilidade de cópia útil além do estado atual."
    ],
    "explanation": "O comando pede a única proposição não sustentada. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. As demais afirmações expressam regras tecnicamente válidas. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.",
    "concept": "Neste assunto, distinguem-se três elementos: Sincronização é propagação de alterações entre dispositivos ou repositórios conectados. Backup independente é cópia recuperável mantida com retenção e separação suficientes para recuperação. Exclusão sincronizada é remoção propagada a outras cópias sincronizadas segundo as regras do serviço. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Uma pasta sincronizada em dois computadores equivale automaticamente a um backup isolado e imutável. A sincronização pode propagar corrupção ou exclusões, diferentemente de cópia preservada. Confundir sincronização com backup pode transformar uma única exclusão em perda disseminada.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas. Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
    "newExample": "Em uma prova prática simulada sobre sincronização não equivale a backup, a equipe verifica que Backup independente deve permitir recuperar uma versão mesmo após alteração indevida da origem. porque Recuperação pressupõe disponibilidade de cópia útil além do estado atual.",
    "challenge": "Explique em quais condições a observação “Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-004-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-004",
    "topic": "Versionamento, restauração e testes de recuperação",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre versionamento, restauração e testes de recuperação, julgue CERTO ou ERRADO: A indicação de backup concluído significa que não se deve mais testar a recuperação.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Marcar CERTO é inadequado: Sucesso da gravação e sucesso da restauração são verificações diferentes. A afirmação não corresponde ao conceito.",
      "Marcar ERRADO está correto: Sucesso da gravação e sucesso da restauração são verificações diferentes. A afirmação contraria o fundamento técnico."
    ],
    "explanation": "ERRADO: Sucesso da gravação e sucesso da restauração são verificações diferentes. O conceito central exige diferenciar Versionamento, Restauração e Teste de recuperação conforme suas funções. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes.",
    "concept": "Neste assunto, distinguem-se três elementos: Versionamento é manutenção de estados anteriores de um arquivo ou conjunto de dados. Restauração é procedimento de recuperar versão ou conteúdo a partir de cópia preservada. Teste de recuperação é ensaio controlado que verifica se a cópia realmente pode ser utilizada. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: A indicação de backup concluído significa que não se deve mais testar a recuperação. Sucesso da gravação e sucesso da restauração são verificações diferentes. Restauração não testada pode falhar no momento em que um documento essencial estiver indisponível.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes. É necessário verificar leitura, integridade e dados relevantes.",
    "newExample": "Numa orientação nova sobre versionamento, restauração e testes de recuperação, uma equipe compara duas afirmações: “Cópia existente não comprova restauração bem-sucedida.” e “A indicação de backup concluído significa que não se deve mais testar a recuperação.”. A primeira é fundamentada por É possível haver arquivos incompletos, inacessíveis ou incompatíveis.",
    "challenge": "Reescreva a frase “A indicação de backup concluído significa que não se deve mais testar a recuperação.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-004-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-004",
    "topic": "Versionamento, restauração e testes de recuperação",
    "type": "associacao",
    "difficulty": "media",
    "stem": "Associe os itens da Coluna I às descrições da Coluna II, considerando a atividade administrativa.\nColuna I: 1. Versionamento; 2. Restauração; 3. Teste de recuperação\nColuna II: A. procedimento de recuperar versão ou conteúdo a partir de cópia preservada.; B. ensaio controlado que verifica se a cópia realmente pode ser utilizada.; C. manutenção de estados anteriores de um arquivo ou conjunto de dados.\nAssinale a sequência de correspondências correta.",
    "options": [
      "1-A, 2-B, 3-C",
      "1-C, 2-A, 3-B",
      "1-B, 2-A, 3-C",
      "1-C, 2-B, 3-A"
    ],
    "answer": 1,
    "optionComments": [
      "A associação do item 1 está incorreta: Versionamento significa “manutenção de estados anteriores de um arquivo ou conjunto de dados.”, e não “procedimento de recuperar versão ou conteúdo a partir de cópia preservada.”. Por isso, o item 1 deve corresponder à letra C.",
      "A relação correta é 1-C, 2-A, 3-B: Versionamento significa manutenção de estados anteriores de um arquivo ou conjunto de dados.; Restauração significa procedimento de recuperar versão ou conteúdo a partir de cópia preservada.; Teste de recuperação significa ensaio controlado que verifica se a cópia realmente pode ser utilizada.",
      "A associação do item 1 está incorreta: Versionamento significa “manutenção de estados anteriores de um arquivo ou conjunto de dados.”, e não “ensaio controlado que verifica se a cópia realmente pode ser utilizada.”. Por isso, o item 1 deve corresponder à letra C.",
      "A associação do item 2 está incorreta: Restauração significa “procedimento de recuperar versão ou conteúdo a partir de cópia preservada.”, e não “ensaio controlado que verifica se a cópia realmente pode ser utilizada.”. Por isso, o item 2 deve corresponder à letra A."
    ],
    "explanation": "Correspondências independentes de posição: 1-C, 2-A, 3-B. Versionamento: manutenção de estados anteriores de um arquivo ou conjunto de dados.; Restauração: procedimento de recuperar versão ou conteúdo a partir de cópia preservada.; Teste de recuperação: ensaio controlado que verifica se a cópia realmente pode ser utilizada. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes.",
    "concept": "Neste assunto, distinguem-se três elementos: Versionamento é manutenção de estados anteriores de um arquivo ou conjunto de dados. Restauração é procedimento de recuperar versão ou conteúdo a partir de cópia preservada. Teste de recuperação é ensaio controlado que verifica se a cópia realmente pode ser utilizada. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: A indicação de backup concluído significa que não se deve mais testar a recuperação. Sucesso da gravação e sucesso da restauração são verificações diferentes. Restauração não testada pode falhar no momento em que um documento essencial estiver indisponível.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes. É necessário verificar leitura, integridade e dados relevantes.",
    "newExample": "No manual do setor, foram anotados os termos Restauração e Teste de recuperação; o primeiro significa procedimento de recuperar versão ou conteúdo a partir de cópia preservada.",
    "challenge": "Construa uma tabela com Versionamento, Restauração e Teste de recuperação e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-004-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-004",
    "topic": "Versionamento, restauração e testes de recuperação",
    "type": "exceto",
    "difficulty": "dificil",
    "stem": "Situação-problema: Após alterações indevidas em uma ata, o setor encontra um histórico de versões e precisa comprovar que a versão anterior está íntegra.\nDurante uma revisão de procedimentos relativos a Versionamento e Restauração, quatro afirmações foram propostas. Assinale a alternativa que constitui a EXCEÇÃO (EXCETO): aquela que não é tecnicamente sustentada pelos conceitos estudados.",
    "options": [
      "A indicação de backup concluído significa que não se deve mais testar a recuperação.",
      "Versionamento pode ajudar a recuperar um documento após edição incorreta.",
      "Cópia existente não comprova restauração bem-sucedida.",
      "O teste deve preservar a produção e confirmar conteúdo, não apenas presença de nome."
    ],
    "answer": 0,
    "optionComments": [
      "Esta é a EXCEÇÃO solicitada: Sucesso da gravação e sucesso da restauração são verificações diferentes. Assim, a proposição não pode ser tomada como regra correta.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. Versões anteriores permitem selecionar um estado passado quando retidas.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. É possível haver arquivos incompletos, inacessíveis ou incompatíveis.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. É necessário verificar leitura, integridade e dados relevantes."
    ],
    "explanation": "O comando pede a única proposição não sustentada. Sucesso da gravação e sucesso da restauração são verificações diferentes. As demais afirmações expressam regras tecnicamente válidas. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes.",
    "concept": "Neste assunto, distinguem-se três elementos: Versionamento é manutenção de estados anteriores de um arquivo ou conjunto de dados. Restauração é procedimento de recuperar versão ou conteúdo a partir de cópia preservada. Teste de recuperação é ensaio controlado que verifica se a cópia realmente pode ser utilizada. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: A indicação de backup concluído significa que não se deve mais testar a recuperação. Sucesso da gravação e sucesso da restauração são verificações diferentes. Restauração não testada pode falhar no momento em que um documento essencial estiver indisponível.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes. É necessário verificar leitura, integridade e dados relevantes.",
    "newExample": "Outra unidade precisa resolver problema semelhante: Após alterações indevidas em uma ata, o setor encontra um histórico de versões e precisa comprovar que a versão anterior está íntegra. Antes de agir, registra a justificativa: O teste evita sobrescrita precipitada e verifica o conteúdo recuperado.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Localizar a versão correta e restaurar uma cópia em área de testes antes de substituir o arquivo vigente.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-004-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-004",
    "topic": "Versionamento, restauração e testes de recuperação",
    "type": "lacunas",
    "difficulty": "dificil",
    "stem": "Ao redigir o manual de formação da equipe, complete os três campos com o conceito correto: “manutenção de estados anteriores de um arquivo ou conjunto de dados.” corresponde a ____; “procedimento de recuperar versão ou conteúdo a partir de cópia preservada.” corresponde a ____; e “ensaio controlado que verifica se a cópia realmente pode ser utilizada.” corresponde a ____. Selecione o preenchimento na mesma ordem.",
    "options": [
      "Restauração / Versionamento / Teste de recuperação",
      "Versionamento / Restauração / Teste de recuperação",
      "Versionamento / Teste de recuperação / Restauração",
      "Teste de recuperação / Restauração / Versionamento"
    ],
    "answer": 1,
    "optionComments": [
      "A lacuna 1 pede “Versionamento”, porque manutenção de estados anteriores de um arquivo ou conjunto de dados. A opção usa “Restauração”, que corresponde a outro conceito e altera o sentido do documento.",
      "Combinação coerente com as definições: Versionamento — manutenção de estados anteriores de um arquivo ou conjunto de dados.; Restauração — procedimento de recuperar versão ou conteúdo a partir de cópia preservada.; Teste de recuperação — ensaio controlado que verifica se a cópia realmente pode ser utilizada.",
      "A lacuna 2 pede “Restauração”, porque procedimento de recuperar versão ou conteúdo a partir de cópia preservada. A opção usa “Teste de recuperação”, que corresponde a outro conceito e altera o sentido do documento.",
      "A lacuna 1 pede “Versionamento”, porque manutenção de estados anteriores de um arquivo ou conjunto de dados. A opção usa “Teste de recuperação”, que corresponde a outro conceito e altera o sentido do documento."
    ],
    "explanation": "Cada definição deve ser preenchida na ordem: Versionamento / Restauração / Teste de recuperação. Versionamento: manutenção de estados anteriores de um arquivo ou conjunto de dados.; Restauração: procedimento de recuperar versão ou conteúdo a partir de cópia preservada.; Teste de recuperação: ensaio controlado que verifica se a cópia realmente pode ser utilizada. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes.",
    "concept": "Neste assunto, distinguem-se três elementos: Versionamento é manutenção de estados anteriores de um arquivo ou conjunto de dados. Restauração é procedimento de recuperar versão ou conteúdo a partir de cópia preservada. Teste de recuperação é ensaio controlado que verifica se a cópia realmente pode ser utilizada. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: A indicação de backup concluído significa que não se deve mais testar a recuperação. Sucesso da gravação e sucesso da restauração são verificações diferentes. Restauração não testada pode falhar no momento em que um documento essencial estiver indisponível.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes. É necessário verificar leitura, integridade e dados relevantes.",
    "newExample": "Em uma prova prática simulada sobre versionamento, restauração e testes de recuperação, a equipe verifica que O teste deve preservar a produção e confirmar conteúdo, não apenas presença de nome. porque É necessário verificar leitura, integridade e dados relevantes.",
    "challenge": "Explique em quais condições a observação “Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-005-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-005",
    "topic": "Serviços de nuvem, armazenamento e compartilhamento",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre serviços de nuvem, armazenamento e compartilhamento, julgue CERTO ou ERRADO: Salvar um arquivo na nuvem não o torna público por definição.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 0,
    "optionComments": [
      "Marcar CERTO está adequado porque A publicidade depende de permissões e escolhas de compartilhamento.",
      "Marcar ERRADO é inadequado porque A publicidade depende de permissões e escolhas de compartilhamento. A proposição é compatível com o conteúdo."
    ],
    "explanation": "CERTO: A publicidade depende de permissões e escolhas de compartilhamento. O conceito central exige diferenciar Armazenamento em nuvem, Compartilhamento e Disponibilidade de acesso conforme suas funções. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
    "concept": "Neste assunto, distinguem-se três elementos: Armazenamento em nuvem é uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Compartilhamento é concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas. Disponibilidade de acesso é possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões. Armazenamento remoto e publicação pública são decisões diferentes. Compartilhamento excessivo ou ausência de controle de versões pode comprometer integridade de informações.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados. Uma rede indisponível pode impedir uso imediato do serviço remoto.",
    "newExample": "Numa orientação nova sobre serviços de nuvem, armazenamento e compartilhamento, uma equipe compara duas afirmações: “Um link de nuvem pode exigir autenticação de identidade autorizada.” e “Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões.”. A primeira é fundamentada por A política do item pode impedir acesso por pessoas não convidadas.",
    "challenge": "Reescreva a frase “Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-005-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-005",
    "topic": "Serviços de nuvem, armazenamento e compartilhamento",
    "type": "classica",
    "difficulty": "media",
    "stem": "Um servidor precisa revisar um glossário técnico antes de operar sistemas institucionais. Em relação a Armazenamento em nuvem, Compartilhamento e Disponibilidade de acesso, qual alternativa associa corretamente o recurso ao seu significado? Avalie a correspondência conceitual, não apenas a familiaridade das palavras.",
    "options": [
      "Armazenamento em nuvem — concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas.",
      "Compartilhamento — possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões.",
      "Armazenamento em nuvem — uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas.",
      "Disponibilidade de acesso — uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta: a descrição atribuída a Armazenamento em nuvem pertence a Compartilhamento. A definição adequada de Armazenamento em nuvem é: uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas.",
      "Incorreta: a descrição atribuída a Compartilhamento pertence a Disponibilidade de acesso. A definição adequada de Compartilhamento é: concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas.",
      "Relação correta: Armazenamento em nuvem significa uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Esta é a definição específica do conceito apresentado.",
      "Incorreta: a descrição atribuída a Disponibilidade de acesso pertence a Armazenamento em nuvem. A definição adequada de Disponibilidade de acesso é: possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões."
    ],
    "explanation": "O termo Armazenamento em nuvem é definido como uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas., diferentemente dos outros dois conceitos listados. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
    "concept": "Neste assunto, distinguem-se três elementos: Armazenamento em nuvem é uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Compartilhamento é concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas. Disponibilidade de acesso é possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões. Armazenamento remoto e publicação pública são decisões diferentes. Compartilhamento excessivo ou ausência de controle de versões pode comprometer integridade de informações.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados. Uma rede indisponível pode impedir uso imediato do serviço remoto.",
    "newExample": "No manual do setor, foram anotados os termos Disponibilidade de acesso e Armazenamento em nuvem; o primeiro significa possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões.",
    "challenge": "Construa uma tabela com Armazenamento em nuvem, Compartilhamento e Disponibilidade de acesso e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-005-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-005",
    "topic": "Serviços de nuvem, armazenamento e compartilhamento",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Situação-problema: Uma equipe precisa consultar um manual atualizado em duas unidades e evitar diferentes anexos circulando por e-mail. A equipe deve manter a finalidade do serviço, evitar divulgações indevidas e justificar uma única providência. Qual das alternativas atende melhor ao problema descrito?",
    "options": [
      "Publicar o manual em conta particular sem aval institucional.",
      "Compartilhar senha de uma conta única para todos acessarem.",
      "Enviar anexos diferentes sem indicar versão ou data.",
      "Guardar o manual em repositório institucional e fornecer acesso adequado aos grupos autorizados."
    ],
    "answer": 3,
    "optionComments": [
      "Esta decisão não atende às condições da situação: A conta pessoal dificulta auditoria e controle de propriedade do arquivo. O cuidado necessário é Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
      "Esta decisão não atende às condições da situação: Credenciais compartilhadas enfraquecem rastreabilidade e controle. O cuidado necessário é Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
      "Esta decisão não atende às condições da situação: Cópias divergentes dificultam determinar o texto vigente. O cuidado necessário é Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
      "Esta medida responde ao caso específico: Um arquivo centralizado com permissões reduz confusão de versões e divulgação indevida. Antes de executar, deve-se confirmar: Conferir versão, dono institucional, permissões, acesso de perfil autorizado e plano de continuidade."
    ],
    "explanation": "Conduta aplicável: Guardar o manual em repositório institucional e fornecer acesso adequado aos grupos autorizados. Um arquivo centralizado com permissões reduz confusão de versões e divulgação indevida. As outras condutas apresentam riscos específicos: A conta pessoal dificulta auditoria e controle de propriedade do arquivo.; Credenciais compartilhadas enfraquecem rastreabilidade e controle.; Cópias divergentes dificultam determinar o texto vigente.. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
    "concept": "Neste assunto, distinguem-se três elementos: Armazenamento em nuvem é uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Compartilhamento é concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas. Disponibilidade de acesso é possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões. Armazenamento remoto e publicação pública são decisões diferentes. Compartilhamento excessivo ou ausência de controle de versões pode comprometer integridade de informações.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados. Uma rede indisponível pode impedir uso imediato do serviço remoto.",
    "newExample": "Outra unidade precisa resolver problema semelhante: Uma equipe precisa consultar um manual atualizado em duas unidades e evitar diferentes anexos circulando por e-mail. Antes de agir, registra a justificativa: Um arquivo centralizado com permissões reduz confusão de versões e divulgação indevida.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Guardar o manual em repositório institucional e fornecer acesso adequado aos grupos autorizados.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-005-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-005",
    "topic": "Serviços de nuvem, armazenamento e compartilhamento",
    "type": "vf",
    "difficulty": "dificil",
    "stem": "Ao examinar três declarações feitas durante a orientação de servidores sobre o tema, julgue cada afirmação como verdadeira (V) ou falsa (F) e selecione a sequência correta.\nI. Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões.\nII. Salvar um arquivo na nuvem não o torna público por definição.\nIII. Um link de nuvem pode exigir autenticação de identidade autorizada.",
    "options": [
      "F – V – V",
      "V – V – V",
      "F – F – V",
      "F – V – F"
    ],
    "answer": 0,
    "optionComments": [
      "Sequência fundamentada: I é F porque Armazenamento remoto e publicação pública são decisões diferentes.; II é V porque A publicidade depende de permissões e escolhas de compartilhamento.; III é V porque A política do item pode impedir acesso por pessoas não convidadas..",
      "A proposição I foi classificada incorretamente nessa sequência. Armazenamento remoto e publicação pública são decisões diferentes. Por isso, seu valor deve ser F, e não V.",
      "A proposição II foi classificada incorretamente nessa sequência. A publicidade depende de permissões e escolhas de compartilhamento. Por isso, seu valor deve ser V, e não F.",
      "A proposição III foi classificada incorretamente nessa sequência. A política do item pode impedir acesso por pessoas não convidadas. Por isso, seu valor deve ser V, e não F."
    ],
    "explanation": "A sequência é F – V – V: I=F; II=V; III=V. Armazenamento remoto e publicação pública são decisões diferentes. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.",
    "concept": "Neste assunto, distinguem-se três elementos: Armazenamento em nuvem é uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Compartilhamento é concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas. Disponibilidade de acesso é possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Todo arquivo armazenado na nuvem é visível a qualquer pessoa na Internet sem configurar permissões. Armazenamento remoto e publicação pública são decisões diferentes. Compartilhamento excessivo ou ausência de controle de versões pode comprometer integridade de informações.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados. Uma rede indisponível pode impedir uso imediato do serviço remoto.",
    "newExample": "Em uma prova prática simulada sobre serviços de nuvem, armazenamento e compartilhamento, a equipe verifica que Acesso remoto pode depender de conexão e políticas de disponibilidade. porque Uma rede indisponível pode impedir uso imediato do serviço remoto.",
    "challenge": "Explique em quais condições a observação “Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-006-01",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-006",
    "topic": "Permissões, acesso e riscos em documentos compartilhados",
    "type": "ce",
    "difficulty": "media",
    "stem": "Ao orientar servidores sobre permissões, acesso e riscos em documentos compartilhados, julgue CERTO ou ERRADO: Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original.",
    "options": [
      "CERTO",
      "ERRADO"
    ],
    "answer": 1,
    "optionComments": [
      "Marcar CERTO é inadequado: Visualização e edição são privilégios diferentes. A afirmação não corresponde ao conceito.",
      "Marcar ERRADO está correto: Visualização e edição são privilégios diferentes. A afirmação contraria o fundamento técnico."
    ],
    "explanation": "ERRADO: Visualização e edição são privilégios diferentes. O conceito central exige diferenciar Leitor, Comentador e Editor conforme suas funções. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
    "concept": "Neste assunto, distinguem-se três elementos: Leitor é permissão destinada à visualização do item conforme as regras do serviço. Comentador é permissão para inserir comentários sem edição integral de conteúdo, quando suportada. Editor é permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original. Visualização e edição são privilégios diferentes. Permissões excessivas expõem dados e permitem modificações difíceis de atribuir ou reverter.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança. O serviço pode aplicar regras do contêiner ao item compartilhado.",
    "newExample": "Numa orientação nova sobre permissões, acesso e riscos em documentos compartilhados, uma equipe compara duas afirmações: “Links públicos podem ser acessíveis a pessoas além dos destinatários pretendidos.” e “Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original.”. A primeira é fundamentada por Quem obtém o link pode conseguir abrir o item se a opção pública estiver ativa.",
    "challenge": "Reescreva a frase “Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original.” de forma tecnicamente defensável e identifique qual efeito incorreto ela teria em um processo do órgão.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-006-02",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-006",
    "topic": "Permissões, acesso e riscos em documentos compartilhados",
    "type": "exceto",
    "difficulty": "media",
    "stem": "Durante uma revisão de procedimentos relativos a Leitor e Comentador, quatro afirmações foram propostas. Assinale a alternativa que constitui a EXCEÇÃO (EXCETO): aquela que não é tecnicamente sustentada pelos conceitos estudados.",
    "options": [
      "Permissão de leitura não autoriza necessariamente alterar o arquivo original.",
      "Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original.",
      "Links públicos podem ser acessíveis a pessoas além dos destinatários pretendidos.",
      "Permissões herdadas de pastas podem influenciar o acesso a arquivos internos."
    ],
    "answer": 1,
    "optionComments": [
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. A capacidade de edição depende do papel concedido.",
      "Esta é a EXCEÇÃO solicitada: Visualização e edição são privilégios diferentes. Assim, a proposição não pode ser tomada como regra correta.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. Quem obtém o link pode conseguir abrir o item se a opção pública estiver ativa.",
      "A afirmação é tecnicamente sustentada e, portanto, NÃO atende ao comando EXCETO. O serviço pode aplicar regras do contêiner ao item compartilhado."
    ],
    "explanation": "O comando pede a única proposição não sustentada. Visualização e edição são privilégios diferentes. As demais afirmações expressam regras tecnicamente válidas. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
    "concept": "Neste assunto, distinguem-se três elementos: Leitor é permissão destinada à visualização do item conforme as regras do serviço. Comentador é permissão para inserir comentários sem edição integral de conteúdo, quando suportada. Editor é permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original. Visualização e edição são privilégios diferentes. Permissões excessivas expõem dados e permitem modificações difíceis de atribuir ou reverter.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança. O serviço pode aplicar regras do contêiner ao item compartilhado.",
    "newExample": "No manual do setor, foram anotados os termos Leitor e Comentador; o primeiro significa permissão destinada à visualização do item conforme as regras do serviço.",
    "challenge": "Construa uma tabela com Leitor, Comentador e Editor e explique uma tarefa que exige distinguir cada um.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-006-03",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-006",
    "topic": "Permissões, acesso e riscos em documentos compartilhados",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Situação-problema: Uma planilha com nomes de alunos deve ser consultada por fiscais internos sem permitir alterações ou compartilhamento amplo. A equipe deve manter a finalidade do serviço, evitar divulgações indevidas e justificar uma única providência. Qual das alternativas atende melhor ao problema descrito?",
    "options": [
      "Conceder acesso restrito e somente de leitura aos fiscais autorizados e revisar herança de pasta.",
      "Usar qualquer pessoa com link com permissão de edição.",
      "Conceder papel de editor a todos porque o arquivo será usado apenas uma vez.",
      "Confiar apenas no papel do arquivo sem verificar permissões herdadas da pasta."
    ],
    "answer": 0,
    "optionComments": [
      "Esta medida responde ao caso específico: O privilégio deve corresponder à tarefa e evitar edição ou exposição indevida. Antes de executar, deve-se confirmar: Verificar usuários e grupos, nível efetivo de acesso, herança e resultado com uma conta de teste autorizada.",
      "Esta decisão não atende às condições da situação: O link amplo aumenta exposição e alteração não autorizada. O cuidado necessário é A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
      "Esta decisão não atende às condições da situação: Duração curta não elimina risco de edições ou compartilhamento. O cuidado necessário é A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
      "Esta decisão não atende às condições da situação: Herança pode conceder acesso maior do que o pretendido. O cuidado necessário é A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança."
    ],
    "explanation": "Conduta aplicável: Conceder acesso restrito e somente de leitura aos fiscais autorizados e revisar herança de pasta. O privilégio deve corresponder à tarefa e evitar edição ou exposição indevida. As outras condutas apresentam riscos específicos: O link amplo aumenta exposição e alteração não autorizada.; Duração curta não elimina risco de edições ou compartilhamento.; Herança pode conceder acesso maior do que o pretendido.. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
    "concept": "Neste assunto, distinguem-se três elementos: Leitor é permissão destinada à visualização do item conforme as regras do serviço. Comentador é permissão para inserir comentários sem edição integral de conteúdo, quando suportada. Editor é permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original. Visualização e edição são privilégios diferentes. Permissões excessivas expõem dados e permitem modificações difíceis de atribuir ou reverter.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança. O serviço pode aplicar regras do contêiner ao item compartilhado.",
    "newExample": "Outra unidade precisa resolver problema semelhante: Uma planilha com nomes de alunos deve ser consultada por fiscais internos sem permitir alterações ou compartilhamento amplo. Antes de agir, registra a justificativa: O privilégio deve corresponder à tarefa e evitar edição ou exposição indevida.",
    "challenge": "Defina duas evidências que comprovem, sem acesso indevido, se a providência “Conceder acesso restrito e somente de leitura aos fiscais autorizados e revisar herança de pasta.” resolveu o caso.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-INF-21-006-04",
    "moduleId": "INF-21",
    "subtopicId": "INF-21-006",
    "topic": "Permissões, acesso e riscos em documentos compartilhados",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Um servidor precisa revisar um glossário técnico antes de operar sistemas institucionais. Em relação a Leitor, Comentador e Editor, qual alternativa associa corretamente o recurso ao seu significado? Avalie a correspondência conceitual, não apenas a familiaridade das palavras.",
    "options": [
      "Leitor — permissão para inserir comentários sem edição integral de conteúdo, quando suportada.",
      "Comentador — permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário.",
      "Editor — permissão destinada à visualização do item conforme as regras do serviço.",
      "Leitor — permissão destinada à visualização do item conforme as regras do serviço."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta: a descrição atribuída a Leitor pertence a Comentador. A definição adequada de Leitor é: permissão destinada à visualização do item conforme as regras do serviço.",
      "Incorreta: a descrição atribuída a Comentador pertence a Editor. A definição adequada de Comentador é: permissão para inserir comentários sem edição integral de conteúdo, quando suportada.",
      "Incorreta: a descrição atribuída a Editor pertence a Leitor. A definição adequada de Editor é: permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário.",
      "Relação correta: Leitor significa permissão destinada à visualização do item conforme as regras do serviço. Esta é a definição específica do conceito apresentado."
    ],
    "explanation": "O termo Leitor é definido como permissão destinada à visualização do item conforme as regras do serviço., diferentemente dos outros dois conceitos listados. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.",
    "concept": "Neste assunto, distinguem-se três elementos: Leitor é permissão destinada à visualização do item conforme as regras do serviço. Comentador é permissão para inserir comentários sem edição integral de conteúdo, quando suportada. Editor é permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário. Reconhecer a função de cada elemento é necessário antes de decidir como agir num sistema, dispositivo ou procedimento.",
    "trap": "Cuidado com a afirmação enganosa: Dar acesso de leitura a um usuário significa que ele poderá editar livremente o documento original. Visualização e edição são privilégios diferentes. Permissões excessivas expõem dados e permitem modificações difíceis de atribuir ou reverter.",
    "examTip": "Examine primeiro o contexto, a finalidade e a condição técnica. A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança. O serviço pode aplicar regras do contêiner ao item compartilhado.",
    "newExample": "Em uma prova prática simulada sobre permissões, acesso e riscos em documentos compartilhados, a equipe verifica que Permissões herdadas de pastas podem influenciar o acesso a arquivos internos. porque O serviço pode aplicar regras do contêiner ao item compartilhado.",
    "challenge": "Explique em quais condições a observação “A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança.” modifica a interpretação do item e como indicá-las no enunciado.",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
];

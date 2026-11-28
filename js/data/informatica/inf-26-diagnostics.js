/** INF-ESTUDO — Fase D/Lote 6: Sistemas de informação e dados: conceitos básicos. Material autoral. */
export const INF_26_DIAGNOSTICS = {
  "INF-26": [
    {
      "subtopicId": "INF-26-001",
      "front": "Uma secretaria registra horários, solicitações e respostas em uma plataforma; a gestão deseja avaliar atrasos sem confundir os dados brutos com os indicadores consolidados. Como distinguir Dados, Informação e Sistema de informação para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Dados — registros ou símbolos que podem ser armazenados e tratados, mesmo sem interpretação isolada. Informação — conteúdo obtido da organização e interpretação de dados em um contexto e com finalidade. Sistema de informação — conjunto coordenado de pessoas, processos, dados e recursos tecnológicos para produzir e usar informação. Neste caso, Identificar entradas, regras de processamento, pessoas responsáveis e relatórios gerados. porque Isso mostra como os registros passam a informação útil por meio do sistema de informação. Limitação: Os conceitos de dado e informação dependem do contexto: o mesmo registro pode ser dado bruto para um processo e informação para outro."
    },
    {
      "subtopicId": "INF-26-002",
      "front": "Uma planilha importada para um cadastro apresenta dois servidores chamados Maria, mas matrículas diferentes, e a equipe precisa evitar exclusão incorreta. Como distinguir Campo, Registro e Chave primária para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Campo — atributo ou coluna que registra uma característica de cada item em uma tabela relacional simples. Registro — linha ou conjunto de valores que descreve uma ocorrência de entidade em uma tabela. Chave primária — atributo ou conjunto de atributos usado para identificar unicamente cada registro de uma tabela. Neste caso, Conferir campos e registros e utilizar um identificador único definido no cadastro antes de decidir por deduplicação. porque A matrícula permite distinguir ocorrências quando sua unicidade for assegurada pela regra do sistema. Limitação: Uma tabela relacional pode possuir chave primária composta; um CSV isolado não aplica automaticamente as restrições de um banco de dados."
    },
    {
      "subtopicId": "INF-26-003",
      "front": "Uma unidade exporta a relação de protocolos com o campo “Natal, RN” e observa que a importação criou uma coluna extra quando a vírgula foi interpretada como separador. Como distinguir CSV, Delimitador e Qualificador de texto para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: CSV — formato de texto com registros e campos delimitados, com convenções de citação de valores. Delimitador — caractere que separa os campos de uma linha, como vírgula na convenção descrita no RFC 4180. Qualificador de texto — aspas usadas para envolver campos que contêm caracteres especiais, como delimitadores ou quebras de linha. Neste caso, Verificar o dialeto do CSV e delimitar corretamente campos com vírgula usando aspas quando necessário. porque Isso mantém o conteúdo textual dentro de um campo e evita deslocamento das demais colunas. Limitação: No Brasil, alguns programas exportam CSV com ponto e vírgula como variante; o separador precisa ser confirmado. O RFC 4180 descreve vírgulas e o escape com aspas duplas."
    },
    {
      "subtopicId": "INF-26-004",
      "front": "Duas repartições precisam integrar cadastros: uma utiliza “data_evento” no formato dia/mês/ano e outra espera ano-mês-dia no mesmo campo. Como distinguir Interoperabilidade, Formato aberto e API para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Interoperabilidade — capacidade de sistemas ou organizações trocarem e utilizarem informações de modo compreensível. Formato aberto — formato cuja especificação é publicamente acessível e utilizável conforme suas condições técnicas. API — interface documentada que permite programas solicitar operações ou dados de outro sistema segundo regras definidas. Neste caso, Documentar um esquema compartilhado com nomes, unidades, formatos e regras de validação antes da troca. porque A interoperabilidade exige compatibilidade sintática e semântica, não somente arquivo legível. Limitação: Formatos abertos e APIs podem coexistir; interoperabilidade envolve requisitos de estrutura, significado, processo e segurança."
    },
    {
      "subtopicId": "INF-26-005",
      "front": "Um relatório de matrículas tem todos os campos preenchidos, mas uma data impossível e dois códigos de setor contraditórios em registros relacionados. Como distinguir Completude, Consistência e Acurácia para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Completude — grau em que os dados necessários para determinado uso estão presentes. Consistência — ausência de contradições entre valores, regras ou registros que deveriam concordar. Acurácia — proximidade entre um dado e a realidade que ele pretende representar. Neste caso, Separar verificações de preenchimento, coerência entre tabelas e conferência com a fonte de referência. porque Cada dimensão de qualidade requer evidência própria; um único teste não verifica todas. Limitação: Dimensões de qualidade variam conforme finalidade; atualidade, unicidade e validade podem ser importantes além das três aqui trabalhadas."
    }
  ]
};

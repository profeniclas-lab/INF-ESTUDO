/** INF-ESTUDO — Fase D/Lote 5: PDF, digitalização e documentos eletrônicos. Material autoral. */
export const INF_23_DIAGNOSTICS = {
  "INF-23": [
    {
      "subtopicId": "INF-23-001",
      "front": "O setor deve enviar um edital com paginação consistente e conservar a versão de texto para correções futuras. Como distinguir PDF, Exportar para PDF e Imprimir para PDF para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: PDF — formato para apresentar documentos mantendo características de aparência e paginação. Exportar para PDF — gerar documento PDF a partir de arquivo editável de origem. Imprimir para PDF — criar saída PDF por recurso de impressão virtual, quando disponível. Neste caso, Guardar o arquivo-fonte sob controle de versão e exportar cópia em PDF para distribuição. porque O PDF facilita leitura estável sem sacrificar a edição autorizada no documento de origem. Limitação: PDF não é sinônimo de assinatura ou criptografia; exportação, bloqueio e autenticidade são atributos distintos."
    },
    {
      "subtopicId": "INF-23-002",
      "front": "Uma repartição precisa pesquisar pelo número do processo em arquivos digitalizados que hoje são imagens sem texto selecionável. Como distinguir Digitalização, OCR e Resolução de captura para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Digitalização — captura de documento físico como representação digital, frequentemente imagem. OCR — reconhecimento óptico de caracteres para obter texto a partir de imagem. Resolução de captura — nível de detalhe espacial que influencia legibilidade do material digitalizado. Neste caso, Aplicar OCR em cópia de trabalho e verificar campos relevantes com o documento original. porque O reconhecimento torna texto pesquisável, mas é necessário revisar possíveis erros de leitura. Limitação: A técnica e o idioma configurado no OCR variam por software; reconhecimento textual não substitui assinatura nem certificação de autenticidade."
    },
    {
      "subtopicId": "INF-23-003",
      "front": "O protocolo recebe PDF assinado e precisa verificar o tipo de assinatura exigido antes de incorporar o documento ao processo. Como distinguir Assinatura simples, Assinatura avançada e Assinatura qualificada para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Assinatura simples — assinatura eletrônica com identificação básica do signatário conforme hipóteses legais. Assinatura avançada — assinatura que atende requisitos adicionais de vínculo com signatário e detecção de alterações, nos termos legais. Assinatura qualificada — assinatura eletrônica que utiliza certificado digital ICP-Brasil, conforme a Lei 14.063/2020. Neste caso, Conferir requisito do ato, autoria, integridade e validação do mecanismo de assinatura adequado. porque Verificação considera o tipo exigido e evidências técnicas, não só aparência da rubrica. Limitação: Regras da Lei 14.063/2020 e do ente público determinam o nível aplicável; assinatura eletrônica não se confunde sempre com assinatura digital qualificada."
    },
    {
      "subtopicId": "INF-23-004",
      "front": "Uma instituição acumula versões de pareceres com nomes aleatórios e precisa localizar o documento final de cada processo. Como distinguir Metadados, Nome de arquivo e Classificação documental para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Metadados — informações estruturadas sobre características e contexto de um documento. Nome de arquivo — identificador escolhido para localizar e distinguir arquivos no sistema. Classificação documental — organização de documentos por função, assunto e regras institucionais. Neste caso, Adotar padrão de identificação, conferir propriedades e associar documentos à classificação institucional. porque O conjunto permite localizar registros com contexto, autoria e versão. Limitação: Metadados podem conter informações pessoais; sua exposição externa deve ser avaliada antes de compartilhar o arquivo."
    },
    {
      "subtopicId": "INF-23-005",
      "front": "Uma secretaria publica manual em PDF com fluxograma importante, mas usuários de leitor de tela não conseguem compreender o gráfico. Como distinguir Texto alternativo, Estrutura de títulos e Ordem de leitura para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Texto alternativo — descrição textual de imagem relevante para usuários de tecnologias assistivas. Estrutura de títulos — hierarquia semântica de cabeçalhos que auxilia navegação no documento. Ordem de leitura — sequência em que o conteúdo deve ser apresentado, inclusive por leitor de tela. Neste caso, Criar estrutura de títulos, ordem de leitura e descrição textual do fluxograma no arquivo-fonte e validar o PDF. porque A estrutura semântica e o equivalente textual favorecem navegação por tecnologias assistivas. Limitação: Em documentos complexos, tabelas, formulários e gráficos podem exigir verificações adicionais; não presumir acessibilidade automática na exportação."
    },
    {
      "subtopicId": "INF-23-006",
      "front": "Um setor deve enviar documento eletrônico com informações pessoais apenas à equipe do processo. Como distinguir Senha de abertura, Permissão de edição e Compartilhamento restrito para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Senha de abertura — restrição para abrir documento quando configurada e suportada pelo formato. Permissão de edição — regra ou mecanismo que controla alterações no documento ou serviço. Compartilhamento restrito — concessão de acesso apenas a pessoas autorizadas. Neste caso, Conferir dados e metadados, restringir destinatários e permissões, e usar proteção institucional adequada. porque A segurança exige controle de conteúdo, envio e acesso conforme a finalidade. Limitação: As proteções do PDF e do serviço de compartilhamento variam por software e configuração; acesso visual não equivale a sigilo institucional."
    }
  ]
};

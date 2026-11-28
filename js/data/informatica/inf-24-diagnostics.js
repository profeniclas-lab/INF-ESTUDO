/** INF-ESTUDO — Fase D/Lote 5: Proteção de dados e cidadania digital no serviço público. Material autoral. */
export const INF_24_DIAGNOSTICS = {
  "INF-24": [
    {
      "subtopicId": "INF-24-001",
      "front": "Uma planilha de atendimento inclui nome, telefone, justificativa médica e matrícula; o setor precisa separá-la de estatísticas públicas. Como distinguir Dado pessoal, Dado pessoal sensível e Anonimização para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Dado pessoal — informação relacionada a pessoa natural identificada ou identificável. Dado pessoal sensível — categoria legal que inclui, nas condições da LGPD, saúde, biometria vinculada e convicção religiosa. Anonimização — processo que busca impedir identificação do titular com meios razoáveis disponíveis ao tempo do tratamento. Neste caso, Restringir acesso aos dados identificáveis e produzir relatório agregado compatível com a finalidade e com avaliação de identificação. porque A presença de dados de saúde exige especial cuidado e agregação não é anonimização automática. Limitação: A categoria legal de dado sensível tem enumeração própria; um dado pessoal merece cuidado mesmo quando não sensível."
    },
    {
      "subtopicId": "INF-24-002",
      "front": "Para emitir comprovante simples, um formulário eletrônico pede religião, doença e dados bancários sem justificativa. Como distinguir Finalidade, Adequação e Necessidade para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Finalidade — princípio de tratar dados para propósitos legítimos, específicos, explícitos e informados. Adequação — compatibilidade do tratamento com as finalidades informadas e seu contexto. Necessidade — limitação do tratamento ao mínimo pertinente, proporcional e não excessivo. Neste caso, Rever o formulário e manter apenas os campos pertinentes à finalidade e às exigências legais. porque O princípio da necessidade evita coletar atributos excessivos ou incompatíveis. Limitação: Além dos princípios, há bases legais e regras próprias do poder público; não reduzir o sistema da LGPD à obtenção de consentimento."
    },
    {
      "subtopicId": "INF-24-003",
      "front": "Uma unidade precisa informar a quantidade mensal de atendimentos a outro setor sem enviar nomes nem CPFs. Como distinguir Minimização, Acesso por necessidade e Compartilhamento controlado para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Minimização — redução dos dados tratados ao necessário para finalidade justificada. Acesso por necessidade — permissão concedida conforme atribuições do servidor. Compartilhamento controlado — transmissão de dados com finalidade, destinatário e salvaguardas definidos. Neste caso, Transmitir dados consolidados e apenas detalhes individualizados quando necessários e autorizados. porque O recorte cumpre a finalidade estatística e reduz exposição pessoal. Limitação: Anonimização não é sinônimo de apagar só o nome; relatórios pequenos podem manter possibilidade de identificação indireta."
    },
    {
      "subtopicId": "INF-24-004",
      "front": "Uma pessoa solicita dados gerais de atendimento, enquanto a base do setor contém dados pessoais protegidos. Como distinguir Transparência, Sigilo protegido e Registro de operação para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Transparência — dever de informar de modo claro aspectos relevantes do tratamento, nos limites legais. Sigilo protegido — restrição de divulgação fundada em norma ou proteção legítima de informações. Registro de operação — evidência de acesso, compartilhamento ou outra atividade de tratamento quando aplicável. Neste caso, Disponibilizar informação pública pertinente sem expor identificadores desnecessários e registrar o tratamento. porque O órgão concilia transparência e proteção com resposta proporcional à solicitação. Limitação: A classificação de sigilo, prazos de retenção e hipóteses de publicidade dependem da legislação aplicável e do caso concreto."
    },
    {
      "subtopicId": "INF-24-005",
      "front": "Um cidadão não consegue usar serviço que exige identidade de nível superior ao de sua conta e pede ajuda ao atendente. Como distinguir Conta gov.br, Níveis bronze, prata e ouro e Autenticação em duas etapas para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Conta gov.br — identidade digital usada para autenticar acesso a serviços públicos compatíveis. Níveis bronze, prata e ouro — graus de confiabilidade de identificação que condicionam alguns acessos. Autenticação em duas etapas — controle adicional à credencial principal para reduzir risco de acesso indevido. Neste caso, Orientar a pessoa a consultar os meios oficiais de elevação do nível e manter controle exclusivo da própria conta. porque O requisito depende de validação da identidade, não de senha informada a servidor. Limitação: Meios de elevação de nível e requisitos de cada serviço podem mudar; consultar sempre canal oficial vigente."
    },
    {
      "subtopicId": "INF-24-006",
      "front": "Uma servidora precisa compartilhar relatório mensal de pagamentos por e-mail com responsáveis de áreas distintas. Como distinguir Cco, Proteção de planilha e Revisão de arquivo para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Cco — campo que oculta endereços de cópia aos demais destinatários de e-mail. Proteção de planilha — conjunto de permissões e controles de acesso para conteúdo tabular. Revisão de arquivo — conferência de campos visíveis, ocultos, comentários e metadados antes do envio. Neste caso, Criar versão com apenas campos necessários, revisar abas e destinatários e aplicar compartilhamento restrito. porque A seleção de dados e permissões protege mais do que apenas ocultar colunas. Limitação: Cco não substitui avaliação do conteúdo e a proteção de planilha não é necessariamente criptografia do arquivo."
    }
  ]
};

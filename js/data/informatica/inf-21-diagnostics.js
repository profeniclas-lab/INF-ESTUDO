/** INF-ESTUDO — Fase D/Lote 5: Backup, recuperação e armazenamento em nuvem. Material autoral. */
export const INF_21_DIAGNOSTICS = {
  "INF-21": [
    {
      "subtopicId": "INF-21-001",
      "front": "O setor arquiva centenas de formulários e pretende recuperar documentos de quarta-feira mantendo cópias completas de domingo e cópias sucessivas nos dias úteis. Como distinguir Backup completo, Backup incremental e Backup diferencial para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Backup completo — cópia de todo o conjunto selecionado a cada execução. Backup incremental — cópia das alterações desde o último backup pertinente, completo ou incremental. Backup diferencial — cópia das alterações acumuladas desde o último backup completo. Neste caso, Identificar a política adotada e reconstruir a cadeia de cópias necessária para a quarta-feira. porque Na modalidade incremental, recuperar o completo e os incrementos sucessivos até a data é a regra geral. Limitação: Estratégias de backup podem incorporar deduplicação, snapshots e políticas específicas; explique sempre o modelo simples considerado."
    },
    {
      "subtopicId": "INF-21-002",
      "front": "Uma escola mantém planilhas no computador da secretaria e uma segunda cópia no mesmo disco, mas precisa preservar documentos após falha ou sinistro. Como distinguir Cópia local, Cópia externa e Cópia em nuvem para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Cópia local — cópia mantida no mesmo ambiente ou infraestrutura próxima dos dados de trabalho. Cópia externa — cópia mantida em localização ou meio separado do ambiente principal. Cópia em nuvem — cópia armazenada em infraestrutura remota contratada e sujeita a políticas de acesso e retenção. Neste caso, Combinar cópia separada, protegida e com restauração testada, conforme a política do órgão. porque A separação reduz risco de perda simultânea e o teste confirma recuperabilidade. Limitação: A regra 3-2-1 é uma referência de boas práticas, não uma garantia matemática universal nem substitui a política institucional."
    },
    {
      "subtopicId": "INF-21-003",
      "front": "Um atendente apaga por engano uma pasta sincronizada e percebe que o desaparecimento ocorreu também no segundo computador. Como distinguir Sincronização, Backup independente e Exclusão sincronizada para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Sincronização — propagação de alterações entre dispositivos ou repositórios conectados. Backup independente — cópia recuperável mantida com retenção e separação suficientes para recuperação. Exclusão sincronizada — remoção propagada a outras cópias sincronizadas segundo as regras do serviço. Neste caso, Consultar o histórico ou a lixeira do serviço e restaurar de cópia independente, conforme procedimentos. porque A duplicação sincronizada não garante cópia anterior recuperável. Limitação: Alguns serviços possuem histórico e recuperação de exclusões; essas funcionalidades devem ser verificadas, não presumidas como infinitas."
    },
    {
      "subtopicId": "INF-21-004",
      "front": "Após alterações indevidas em uma ata, o setor encontra um histórico de versões e precisa comprovar que a versão anterior está íntegra. Como distinguir Versionamento, Restauração e Teste de recuperação para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Versionamento — manutenção de estados anteriores de um arquivo ou conjunto de dados. Restauração — procedimento de recuperar versão ou conteúdo a partir de cópia preservada. Teste de recuperação — ensaio controlado que verifica se a cópia realmente pode ser utilizada. Neste caso, Localizar a versão correta e restaurar uma cópia em área de testes antes de substituir o arquivo vigente. porque O teste evita sobrescrita precipitada e verifica o conteúdo recuperado. Limitação: Históricos variam por aplicativo, plano, política e prazo; backups de sistema e versões de arquivo não são necessariamente equivalentes."
    },
    {
      "subtopicId": "INF-21-005",
      "front": "Uma equipe precisa consultar um manual atualizado em duas unidades e evitar diferentes anexos circulando por e-mail. Como distinguir Armazenamento em nuvem, Compartilhamento e Disponibilidade de acesso para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Armazenamento em nuvem — uso de serviço remoto para guardar e recuperar arquivos por contas autorizadas. Compartilhamento — concessão de acesso a um arquivo ou pasta a pessoas ou identidades definidas. Disponibilidade de acesso — possibilidade efetiva de usar o serviço conforme conexão, autenticação e permissões. Neste caso, Guardar o manual em repositório institucional e fornecer acesso adequado aos grupos autorizados. porque Um arquivo centralizado com permissões reduz confusão de versões e divulgação indevida. Limitação: Nuvem não significa disponibilidade ininterrupta; também não dispensa backup, governança e política de dados."
    },
    {
      "subtopicId": "INF-21-006",
      "front": "Uma planilha com nomes de alunos deve ser consultada por fiscais internos sem permitir alterações ou compartilhamento amplo. Como distinguir Leitor, Comentador e Editor para justificar uma decisão segura sem depender apenas da aparência do comando?",
      "back": "Os conceitos são diferentes: Leitor — permissão destinada à visualização do item conforme as regras do serviço. Comentador — permissão para inserir comentários sem edição integral de conteúdo, quando suportada. Editor — permissão para alterar o conteúdo, sujeita a limites do serviço e do proprietário. Neste caso, Conceder acesso restrito e somente de leitura aos fiscais autorizados e revisar herança de pasta. porque O privilégio deve corresponder à tarefa e evitar edição ou exposição indevida. Limitação: A nomenclatura e os efeitos de papéis podem variar entre Drive, OneDrive e políticas de domínio; sempre observe herança."
    }
  ]
};

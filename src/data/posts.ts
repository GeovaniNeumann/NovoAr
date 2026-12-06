export type Block =
  | { t: 'h2'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }

export type Post = {
  slug: string
  title: string
  excerpt: string
  category: 'Manutenção' | 'Higiene do ar' | 'Meio ambiente'
  readMin: number
  image: string
  imageAlt: string
  /** mensagem pré-preenchida no WhatsApp ao final do artigo */
  quote: string
  content: Block[]
}

export const POSTS: Post[] = [
  {
    slug: 'troca-de-gas',
    title: 'Quando fazer a recarga de gás do ar condicionado do carro',
    excerpt:
      'O gás não "acaba" como combustível. Se o ar parou de gelar por falta de gás, existe um vazamento. Veja como identificar e como a recarga correta é feita.',
    category: 'Manutenção',
    readMin: 4,
    image: '/images/troca-de-gas.webp',
    imageAlt: 'Manômetros azul e vermelho conectados ao sistema de ar condicionado de um carro',
    quote: 'Olá! Li o artigo sobre recarga de gás e quero um orçamento para o meu veículo.',
    content: [
      {
        t: 'p',
        text: 'O gás do ar condicionado não é consumido como o combustível. O sistema é fechado e, em condições normais, o gás circula por anos sem precisar de reposição. Por isso, quando o ar deixa de gelar por falta de gás, existe uma perda em algum ponto do circuito.',
      },
      { t: 'h2', text: 'Sinais de que o sistema precisa de atenção' },
      {
        t: 'ul',
        items: [
          'O ar sai menos gelado do que antes, principalmente em dias quentes.',
          'O compressor liga e desliga com muita frequência.',
          'A cabine demora mais para esfriar.',
          'Há ruídos ao ligar o ar condicionado.',
          'Aparecem manchas de óleo em mangueiras, conexões ou no compressor.',
        ],
      },
      { t: 'h2', text: 'Por que só completar o gás não resolve' },
      {
        t: 'p',
        text: 'Completar o gás sem procurar o vazamento resolve por pouco tempo: o gás escapa de novo. Além disso, o óleo que lubrifica o compressor circula junto com o gás. Perder gás também pode significar perder lubrificação, e isso encurta a vida do compressor, que é a peça mais cara do sistema.',
      },
      { t: 'h2', text: 'Como a recarga correta é feita' },
      {
        t: 'ol',
        items: [
          'Recuperação do gás que ainda está no sistema, com máquina recicladora.',
          'Vácuo no circuito, para retirar ar e umidade.',
          'Teste de vazamento, para confirmar que o sistema está vedado.',
          'Carga do gás na quantidade indicada pelo fabricante, medida na própria máquina.',
          'Conferência das pressões e da temperatura do ar na saída.',
        ],
      },
      { t: 'h2', text: 'Qual gás o seu veículo usa' },
      {
        t: 'p',
        text: 'Cada veículo usa o gás indicado pelo fabricante, em geral informado numa etiqueta no cofre do motor. Os mais comuns são o R134a e, em veículos mais novos, o R1234yf. Os gases não devem ser misturados, e é por isso que a identificação correta vem antes da carga.',
      },
    ],
  },
  {
    slug: 'higienizacao',
    title: 'Higienização preventiva do ar condicionado: por que e quando fazer',
    excerpt:
      'O cheiro de mofo ao ligar o ar tem causa conhecida: umidade dentro do sistema. Entenda como evitar e quando fazer a limpeza.',
    category: 'Higiene do ar',
    readMin: 3,
    image: '/images/recicladora.webp',
    imageAlt: 'Técnico trabalhando no ar condicionado de um carro com o capô aberto',
    quote: 'Olá! Li o artigo sobre higienização e quero um orçamento para o meu veículo.',
    content: [
      { t: 'h2', text: 'O que acontece dentro do sistema' },
      {
        t: 'p',
        text: 'Para resfriar o ar, o evaporador (a peça que fica atrás do painel) condensa a umidade e fica molhado. Umidade, escuro e poeira favorecem o crescimento de fungos e bactérias. O resultado é o cheiro de mofo que muita gente sente nos primeiros segundos ao ligar o ar.',
      },
      { t: 'h2', text: 'Sinais de que está na hora' },
      {
        t: 'ul',
        items: [
          'Cheiro de mofo ou de ambiente fechado ao ligar o ar.',
          'Espirros, nariz entupido ou irritação nos olhos dentro do veículo.',
          'Fluxo de ar mais fraco nas saídas do painel.',
        ],
      },
      { t: 'h2', text: 'Como é feita' },
      {
        t: 'p',
        text: 'Um produto específico é aplicado no evaporador e nos dutos de ar, e o sistema é testado em seguida. A higienização costuma ser feita junto com a troca do filtro de cabine, porque um filtro velho contamina o sistema de novo.',
      },
      { t: 'h2', text: 'Como evitar o mofo no dia a dia' },
      {
        t: 'ul',
        items: [
          'Desligue o ar condicionado 2 a 3 minutos antes de chegar e deixe só a ventilação ligada. Isso seca o evaporador.',
          'Troque o filtro de cabine no prazo.',
          'Evite deixar o veículo parado e fechado por muito tempo com o ar em recirculação.',
        ],
      },
      { t: 'h2', text: 'Com que frequência' },
      {
        t: 'p',
        text: 'Uma vez por ano é uma referência comum. Veículos usados em ruas de terra, com muita poeira ou por muitas pessoas podem pedir um intervalo menor. Se o cheiro aparecer, não espere o prazo.',
      },
    ],
  },
  {
    slug: 'filtro-de-cabine',
    title: 'Filtro de cabine: por que trocar e quando',
    excerpt:
      'Ele fica escondido, mas decide a qualidade do ar que você respira e a força do ventilador. Saiba os sinais de que o filtro está saturado.',
    category: 'Manutenção',
    readMin: 3,
    image: '/images/filtro-cabine.webp',
    imageAlt: 'Mão retirando o filtro de cabine de trás do porta-luvas',
    quote: 'Olá! Li o artigo sobre filtro de cabine e quero um orçamento de troca.',
    content: [
      { t: 'h2', text: 'O que o filtro faz' },
      {
        t: 'p',
        text: 'O filtro de cabine fica no caminho do ar que entra no veículo e retém poeira, pólen e fuligem. Alguns modelos têm carvão ativado, que ajuda a reduzir odores vindos de fora.',
      },
      { t: 'h2', text: 'O que acontece quando ele satura' },
      {
        t: 'ul',
        items: [
          'O ar sai com menos força pelas saídas do painel, mesmo com o ventilador no máximo.',
          'O ventilador trabalha forçado e pode fazer mais barulho.',
          'Surge cheiro de ambiente fechado ou de poeira.',
          'O ar condicionado parece mais fraco, mesmo com o sistema em ordem.',
        ],
      },
      { t: 'h2', text: 'Quando trocar' },
      {
        t: 'p',
        text: 'O manual do veículo indica o intervalo. Como referência comum, a troca é anual. Em cidades com muito trânsito, poeira ou fumaça, vale trocar antes.',
      },
      { t: 'h2', text: 'Dá para limpar e reaproveitar?' },
      {
        t: 'p',
        text: 'Filtros de papel não devem ser lavados: a umidade danifica o material e ele perde a capacidade de filtrar. A solução correta é a troca por um filtro novo, adequado ao modelo do veículo.',
      },
      { t: 'h2', text: 'Troque junto com a higienização' },
      {
        t: 'p',
        text: 'Limpar o sistema e colocar um filtro velho desfaz o trabalho. Quando fizer a higienização, aproveite para trocar o filtro.',
      },
    ],
  },
  {
    slug: 'manutencao',
    title: 'Manutenção do ar condicionado: sinais de que é hora de revisar',
    excerpt:
      'Ar morno, ruídos, água no tapete e cheiro estranho. Veja o que cada sinal pode indicar e o que é verificado numa revisão.',
    category: 'Manutenção',
    readMin: 4,
    image: '/images/manutencao-ac.webp',
    imageAlt: 'Mãos de um técnico ajustando os manômetros do ar condicionado sob o capô',
    quote: 'Olá! Li o artigo sobre manutenção e quero agendar uma revisão do ar condicionado.',
    content: [
      {
        t: 'p',
        text: 'O ar condicionado costuma avisar antes de parar de funcionar. Quanto antes o problema é visto, menor tende a ser o reparo.',
      },
      { t: 'h2', text: 'Sinais para ficar atento' },
      {
        t: 'ul',
        items: [
          'O ar sai morno ou quente, ou gela menos que antes.',
          'O ar só gela com o veículo em movimento, o que pode indicar problema na ventoinha.',
          'Há barulho no compressor ou na ventilação.',
          'Pinga água dentro do veículo, geralmente no tapete do passageiro. Pode ser o dreno entupido.',
          'Aparece cheiro de mofo ou de queimado ao ligar o ar.',
          'Há manchas de óleo nas conexões ou mangueiras.',
        ],
      },
      { t: 'h2', text: 'O que é verificado numa revisão' },
      {
        t: 'ul',
        items: [
          'Leitura das pressões do sistema.',
          'Inspeção de mangueiras, conexões, compressor e condensador.',
          'Teste de vazamento.',
          'Condição do filtro de cabine e funcionamento das ventoinhas.',
          'Temperatura do ar na saída do painel.',
        ],
      },
      { t: 'h2', text: 'Revise antes do calor' },
      {
        t: 'p',
        text: 'Fazer a revisão antes dos dias mais quentes evita a fila e o aperto de descobrir o problema justamente quando o ar mais faz falta. Para frotas, ônibus e caminhões, a revisão preventiva evita veículo parado.',
      },
    ],
  },
  {
    slug: 'meio-ambiente',
    title: 'Meio ambiente: por que o gás do ar condicionado não pode ser solto no ar',
    excerpt:
      'Os gases refrigerantes agravam o efeito estufa. Entenda por que a recuperação do gás com máquina recicladora importa.',
    category: 'Meio ambiente',
    readMin: 3,
    image: '/images/meio-ambiente.webp',
    imageAlt: 'Copas de árvores vistas de baixo para cima',
    quote: 'Olá! Li o artigo sobre meio ambiente e quero um orçamento de manutenção do ar condicionado.',
    content: [
      { t: 'h2', text: 'O problema do gás liberado na atmosfera' },
      {
        t: 'p',
        text: 'Os gases refrigerantes usados em ar condicionado têm potencial de aquecimento global muito maior que o do CO₂. Gases mais antigos também danificavam a camada de ozônio e foram sendo eliminados. Hoje, soltar o gás no ar durante uma manutenção é prática inadequada e contribui para o aquecimento do planeta.',
      },
      { t: 'h2', text: 'O que a máquina recicladora faz' },
      {
        t: 'p',
        text: 'A recicladora retira o gás do sistema, separa o óleo e as impurezas e armazena o gás recuperado. Assim, nada vai para a atmosfera, e a carga nova é medida com precisão, sem desperdício.',
      },
      { t: 'h2', text: 'O que você pode fazer' },
      {
        t: 'ul',
        items: [
          'Escolha oficinas que usam máquina recicladora.',
          'Desconfie de quem esvazia o sistema sem equipamento.',
          'Resolva vazamentos em vez de apenas completar o gás várias vezes.',
          'Mantenha a revisão em dia: um sistema vedado não perde gás.',
        ],
      },
    ],
  },
]

export const getPost = (slug?: string) => POSTS.find((p) => p.slug === slug)
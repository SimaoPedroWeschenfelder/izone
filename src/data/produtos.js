// ============================================================
//  CATÁLOGO DE PRODUTOS (dados mockados)
//
//  >>> PONTO DE MIGRAÇÃO FUTURA <<<
//  Hoje os produtos vivem neste array, em memória.
//  Para plugar um banco/API real, basta trocar a origem dos
//  dados no ProductContext (src/context/ProductContext.jsx):
//  em vez de importar PRODUTOS daqui, faça um fetch() na sua
//  API e alimente o mesmo estado. O resto do site não muda.
//
//  Estrutura de cada produto:
//  - id............ identificador único (slug)
//  - nome.......... nome exibido
//  - categoria..... 'iphone' | 'playstation' | 'xbox' | 'acessorios'
//  - condicao...... 'novo' | 'seminovo'
//  - preco......... preço à vista (para iPhones, é calculado
//                   automaticamente a partir do menor armazenamento)
//  - cores......... opções de cor (opcional)
//  - armazenamentos [{ gb, preco }] — opcional (iPhones)
//  - descricao..... texto curto de venda
//  - especificacoes objeto { rótulo: valor }
//  - estoque....... quantidade (0 = esgotado)
//  - destaque...... aparece na Home
//  - imagem........ URL da foto real, ou null para usar o
//                   placeholder elegante gerado pelo site
// ============================================================

const IPHONES = [
  {
    id: 'iphone-11',
    nome: 'iPhone 11',
    condicao: 'seminovo',
    cores: ['Preto', 'Branco', 'Verde', 'Roxo'],
    armazenamentos: [
      { gb: 64, preco: 1599 },
      { gb: 128, preco: 1799 },
      { gb: 256, preco: 1999 },
    ],
    descricao:
      'A porta de entrada perfeita para o mundo Apple. Câmera dupla com modo Noite, tela Liquid Retina de 6,1" e bateria que atravessa o dia inteiro.',
    especificacoes: {
      Tela: 'Liquid Retina 6,1" LCD',
      Chip: 'A13 Bionic',
      Câmera: 'Dupla 12MP (grande-angular + ultra-angular)',
      Bateria: 'Até 17h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 6,
    destaque: false,
  },
  {
    id: 'iphone-11-pro',
    nome: 'iPhone 11 Pro',
    condicao: 'seminovo',
    cores: ['Verde-meia-noite', 'Cinza-espacial', 'Prateado', 'Dourado'],
    armazenamentos: [
      { gb: 64, preco: 2199 },
      { gb: 256, preco: 2499 },
    ],
    descricao:
      'O primeiro "Pro" da Apple: câmera tripla, tela Super Retina XDR e acabamento fosco premium num tamanho confortável de 5,8".',
    especificacoes: {
      Tela: 'Super Retina XDR 5,8" OLED',
      Chip: 'A13 Bionic',
      Câmera: 'Tripla 12MP (tele + grande + ultra-angular)',
      Bateria: 'Até 18h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-11-pro-max',
    nome: 'iPhone 11 Pro Max',
    condicao: 'seminovo',
    cores: ['Verde-meia-noite', 'Cinza-espacial', 'Prateado', 'Dourado'],
    armazenamentos: [
      { gb: 64, preco: 2499 },
      { gb: 256, preco: 2799 },
    ],
    descricao:
      'Tela grande de 6,5", câmera tripla e uma das melhores baterias da linha 11. Muito aparelho por um preço acessível.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,5" OLED',
      Chip: 'A13 Bionic',
      Câmera: 'Tripla 12MP (tele + grande + ultra-angular)',
      Bateria: 'Até 20h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'iphone-12-mini',
    nome: 'iPhone 12 mini',
    condicao: 'seminovo',
    cores: ['Preto', 'Branco', 'Azul', 'Verde', 'Roxo'],
    armazenamentos: [
      { gb: 64, preco: 1999 },
      { gb: 128, preco: 2199 },
    ],
    descricao:
      'Compacto de verdade, potente de verdade. Tela OLED de 5,4", 5G e o chip A14 num aparelho que cabe em qualquer bolso.',
    especificacoes: {
      Tela: 'Super Retina XDR 5,4" OLED',
      Chip: 'A14 Bionic',
      Câmera: 'Dupla 12MP com modo Noite',
      Conectividade: '5G',
      Resistência: 'IP68',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'iphone-12',
    nome: 'iPhone 12',
    condicao: 'seminovo',
    cores: ['Preto', 'Branco', 'Azul', 'Verde', 'Roxo'],
    armazenamentos: [
      { gb: 64, preco: 2199 },
      { gb: 128, preco: 2399 },
      { gb: 256, preco: 2599 },
    ],
    descricao:
      'Design de bordas retas, tela OLED brilhante e 5G. O iPhone que envelheceu bem — leve, rápido e com ótima câmera.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A14 Bionic',
      Câmera: 'Dupla 12MP com modo Noite',
      Conectividade: '5G',
      Resistência: 'IP68',
    },
    estoque: 5,
    destaque: false,
  },
  {
    id: 'iphone-12-pro',
    nome: 'iPhone 12 Pro',
    condicao: 'seminovo',
    cores: ['Grafite', 'Prateado', 'Dourado', 'Azul-Pacífico'],
    armazenamentos: [
      { gb: 128, preco: 2799 },
      { gb: 256, preco: 3099 },
    ],
    descricao:
      'Aço inoxidável, câmera tripla com LiDAR e fotos em ProRAW. Visual premium com desempenho que ainda impressiona.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A14 Bionic',
      Câmera: 'Tripla 12MP + scanner LiDAR',
      Conectividade: '5G',
      Resistência: 'IP68',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-12-pro-max',
    nome: 'iPhone 12 Pro Max',
    condicao: 'seminovo',
    cores: ['Grafite', 'Prateado', 'Dourado', 'Azul-Pacífico'],
    armazenamentos: [
      { gb: 128, preco: 3199 },
      { gb: 256, preco: 3499 },
    ],
    descricao:
      'O maior sensor de câmera da geração 12, tela de 6,7" e bateria de sobra. Para quem quer tela grande sem pagar preço de lançamento.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" OLED',
      Chip: 'A14 Bionic',
      Câmera: 'Tripla 12MP + LiDAR, estabilização por deslocamento de sensor',
      Conectividade: '5G',
      Resistência: 'IP68',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'iphone-13-mini',
    nome: 'iPhone 13 mini',
    condicao: 'seminovo',
    cores: ['Meia-noite', 'Estelar', 'Azul', 'Rosa', 'Verde'],
    armazenamentos: [
      { gb: 128, preco: 2699 },
      { gb: 256, preco: 2999 },
    ],
    descricao:
      'O último mini da Apple. Chip A15, ótima bateria para o tamanho e câmeras herdadas do 12 Pro Max. Peça rara e querida.',
    especificacoes: {
      Tela: 'Super Retina XDR 5,4" OLED',
      Chip: 'A15 Bionic',
      Câmera: 'Dupla 12MP com estabilização por sensor',
      Bateria: 'Até 17h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 1,
    destaque: false,
  },
  {
    id: 'iphone-13',
    nome: 'iPhone 13',
    condicao: 'seminovo',
    cores: ['Meia-noite', 'Estelar', 'Azul', 'Rosa', 'Verde'],
    armazenamentos: [
      { gb: 128, preco: 2899 },
      { gb: 256, preco: 3199 },
      { gb: 512, preco: 3599 },
    ],
    descricao:
      'O melhor custo-benefício da loja. Chip A15 rápido até hoje, bateria excelente e câmeras que rendem fotos lindas de dia e de noite.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A15 Bionic',
      Câmera: 'Dupla 12MP com modo Cinema',
      Bateria: 'Até 19h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 8,
    destaque: true,
  },
  {
    id: 'iphone-13-pro',
    nome: 'iPhone 13 Pro',
    condicao: 'seminovo',
    cores: ['Grafite', 'Prateado', 'Dourado', 'Azul-Sierra', 'Verde-alpino'],
    armazenamentos: [
      { gb: 128, preco: 3599 },
      { gb: 256, preco: 3899 },
      { gb: 512, preco: 4299 },
    ],
    descricao:
      'Tela ProMotion de 120Hz, câmera tripla com modo macro e desempenho de sobra. Experiência Pro completa por preço de intermediário.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" ProMotion 120Hz',
      Chip: 'A15 Bionic (GPU 5 núcleos)',
      Câmera: 'Tripla 12MP + macro + LiDAR',
      Bateria: 'Até 22h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 4,
    destaque: true,
  },
  {
    id: 'iphone-13-pro-max',
    nome: 'iPhone 13 Pro Max',
    condicao: 'seminovo',
    cores: ['Grafite', 'Prateado', 'Dourado', 'Azul-Sierra', 'Verde-alpino'],
    armazenamentos: [
      { gb: 128, preco: 3999 },
      { gb: 256, preco: 4399 },
      { gb: 512, preco: 4899 },
    ],
    descricao:
      'A lendária bateria do 13 Pro Max continua imbatível. Tela de 6,7" a 120Hz e conjunto de câmeras Pro completo.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" ProMotion 120Hz',
      Chip: 'A15 Bionic (GPU 5 núcleos)',
      Câmera: 'Tripla 12MP + macro + LiDAR',
      Bateria: 'Até 28h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-14',
    nome: 'iPhone 14',
    condicao: 'seminovo',
    cores: ['Meia-noite', 'Estelar', 'Azul', 'Roxo', 'Amarelo'],
    armazenamentos: [
      { gb: 128, preco: 3499 },
      { gb: 256, preco: 3799 },
      { gb: 512, preco: 4199 },
    ],
    descricao:
      'Refinamento em todos os detalhes: câmera principal maior, modo Ação para vídeos e detecção de acidentes. Confiável e completo.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A15 Bionic (GPU 5 núcleos)',
      Câmera: 'Dupla 12MP com Photonic Engine',
      Bateria: 'Até 20h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 5,
    destaque: false,
  },
  {
    id: 'iphone-14-plus',
    nome: 'iPhone 14 Plus',
    condicao: 'seminovo',
    cores: ['Meia-noite', 'Estelar', 'Azul', 'Roxo', 'Amarelo'],
    armazenamentos: [
      { gb: 128, preco: 3799 },
      { gb: 256, preco: 4099 },
    ],
    descricao:
      'Tela grande de 6,7" e bateria enorme sem o preço de um Pro Max. Ideal para quem vive de vídeo, leitura e redes sociais.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" OLED',
      Chip: 'A15 Bionic (GPU 5 núcleos)',
      Câmera: 'Dupla 12MP com Photonic Engine',
      Bateria: 'Até 26h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-14-pro',
    nome: 'iPhone 14 Pro',
    condicao: 'seminovo',
    cores: ['Preto-espacial', 'Prateado', 'Dourado', 'Roxo-profundo'],
    armazenamentos: [
      { gb: 128, preco: 4599 },
      { gb: 256, preco: 4999 },
      { gb: 512, preco: 5499 },
    ],
    descricao:
      'A geração que estreou a Dynamic Island e a câmera de 48MP. Tela sempre ativa e acabamento em aço que impressiona até hoje.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" ProMotion, sempre ativa',
      Chip: 'A16 Bionic',
      Câmera: 'Principal 48MP + ultra-angular + tele',
      Destaque: 'Dynamic Island',
      Resistência: 'IP68',
    },
    estoque: 4,
    destaque: true,
  },
  {
    id: 'iphone-14-pro-max',
    nome: 'iPhone 14 Pro Max',
    condicao: 'seminovo',
    cores: ['Preto-espacial', 'Prateado', 'Dourado', 'Roxo-profundo'],
    armazenamentos: [
      { gb: 128, preco: 5199 },
      { gb: 256, preco: 5599 },
      { gb: 512, preco: 6199 },
    ],
    descricao:
      'O topo de linha da geração 14: tela de 6,7" sempre ativa, câmera de 48MP e bateria para dias intensos.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" ProMotion, sempre ativa',
      Chip: 'A16 Bionic',
      Câmera: 'Principal 48MP + ultra-angular + tele',
      Bateria: 'Até 29h de reprodução de vídeo',
      Resistência: 'IP68',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'iphone-15',
    nome: 'iPhone 15',
    // Galeria: adicione quantas fotos quiser em `imagens`. Para foto POR COR,
    // use `imagensPorCor` — ao escolher a cor na página, a galeria troca:
    // imagensPorCor: { 'Azul': ['url-frente-azul', 'url-verso-azul'], 'Preto': 'url-preto' },
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/Apple_iPhone_15.jpg?width=900'],
    condicao: 'novo',
    cores: ['Preto', 'Azul', 'Verde', 'Amarelo', 'Rosa'],
    armazenamentos: [
      { gb: 128, preco: 4699 },
      { gb: 256, preco: 5099 },
      { gb: 512, preco: 5699 },
    ],
    descricao:
      'USB-C, Dynamic Island e câmera de 48MP chegando à linha padrão. Novo, lacrado e com um ano de garantia Apple.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A16 Bionic',
      Câmera: 'Principal 48MP com tele 2x por recorte',
      Conector: 'USB-C',
      Resistência: 'IP68',
    },
    estoque: 6,
    destaque: true,
  },
  {
    id: 'iphone-15-plus',
    nome: 'iPhone 15 Plus',
    condicao: 'novo',
    cores: ['Preto', 'Azul', 'Verde', 'Amarelo', 'Rosa'],
    armazenamentos: [
      { gb: 128, preco: 5299 },
      { gb: 256, preco: 5699 },
    ],
    descricao:
      'Todo o pacote do iPhone 15 numa tela de 6,7" com bateria gigante. Para quem não abre mão de espaço.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" OLED',
      Chip: 'A16 Bionic',
      Câmera: 'Principal 48MP com tele 2x por recorte',
      Conector: 'USB-C',
      Bateria: 'Até 26h de reprodução de vídeo',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-15-pro',
    nome: 'iPhone 15 Pro',
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/Apple_iPhone_15_Pro.jpg?width=900'],
    condicao: 'novo',
    cores: ['Titânio natural', 'Titânio azul', 'Titânio branco', 'Titânio preto'],
    armazenamentos: [
      { gb: 128, preco: 6499 },
      { gb: 256, preco: 6999 },
      { gb: 512, preco: 7799 },
    ],
    descricao:
      'Titânio leve, chip A17 Pro e o botão de Ação personalizável. O Pro que redefiniu a linha, novo e lacrado.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" ProMotion, sempre ativa',
      Chip: 'A17 Pro',
      Câmera: 'Principal 48MP + tele 3x + ultra-angular',
      Estrutura: 'Titânio grau aeroespacial',
      Conector: 'USB-C 3.0',
    },
    estoque: 4,
    destaque: false,
  },
  {
    id: 'iphone-15-pro-max',
    nome: 'iPhone 15 Pro Max',
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/IPhone_15_pro_max.png?width=900'],
    condicao: 'novo',
    cores: ['Titânio natural', 'Titânio azul', 'Titânio branco', 'Titânio preto'],
    armazenamentos: [
      { gb: 256, preco: 7299 },
      { gb: 512, preco: 8199 },
    ],
    descricao:
      'Zoom óptico de 5x, estrutura em titânio e a maior bateria da geração 15. Desempenho de console no bolso.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" ProMotion, sempre ativa',
      Chip: 'A17 Pro',
      Câmera: 'Principal 48MP + tele periscópica 5x',
      Estrutura: 'Titânio grau aeroespacial',
      Conector: 'USB-C 3.0',
    },
    estoque: 3,
    destaque: true,
  },
  {
    id: 'iphone-16',
    nome: 'iPhone 16',
    condicao: 'novo',
    cores: ['Preto', 'Branco', 'Ultramarino', 'Verde-acinzentado', 'Rosa'],
    armazenamentos: [
      { gb: 128, preco: 5799 },
      { gb: 256, preco: 6299 },
      { gb: 512, preco: 7099 },
    ],
    descricao:
      'O iPhone 16 traz o Controle da Câmera, chip A18 pronto para Apple Intelligence e cores vibrantes. Lacrado, com nota fiscal.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,1" OLED',
      Chip: 'A18',
      Câmera: 'Principal 48MP + ultra-angular com macro',
      Destaque: 'Botão Controle da Câmera',
      Conector: 'USB-C',
    },
    estoque: 7,
    destaque: true,
  },
  {
    id: 'iphone-16-plus',
    nome: 'iPhone 16 Plus',
    condicao: 'novo',
    cores: ['Preto', 'Branco', 'Ultramarino', 'Verde-acinzentado', 'Rosa'],
    armazenamentos: [
      { gb: 128, preco: 6499 },
      { gb: 256, preco: 6999 },
    ],
    descricao:
      'A experiência completa do iPhone 16 em tela de 6,7", com bateria que dura de sobra. Novo e lacrado.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,7" OLED',
      Chip: 'A18',
      Câmera: 'Principal 48MP + ultra-angular com macro',
      Bateria: 'Até 27h de reprodução de vídeo',
      Conector: 'USB-C',
    },
    estoque: 3,
    destaque: false,
  },
  {
    id: 'iphone-16-pro',
    nome: 'iPhone 16 Pro',
    condicao: 'novo',
    cores: ['Titânio-deserto', 'Titânio natural', 'Titânio branco', 'Titânio preto'],
    armazenamentos: [
      { gb: 128, preco: 7999 },
      { gb: 256, preco: 8599 },
      { gb: 512, preco: 9599 },
    ],
    descricao:
      'Tela maior de 6,3", chip A18 Pro e gravação 4K a 120fps. O Pro mais completo que a Apple já fez, novo e lacrado.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,3" ProMotion, sempre ativa',
      Chip: 'A18 Pro',
      Câmera: 'Principal 48MP + tele 5x + ultra-angular 48MP',
      Vídeo: '4K Dolby Vision a 120fps',
      Estrutura: 'Titânio',
    },
    estoque: 4,
    destaque: true,
  },
  {
    id: 'iphone-16-pro-max',
    nome: 'iPhone 16 Pro Max',
    condicao: 'novo',
    cores: ['Titânio-deserto', 'Titânio natural', 'Titânio branco', 'Titânio preto'],
    armazenamentos: [
      { gb: 256, preco: 9199 },
      { gb: 512, preco: 10199 },
    ],
    descricao:
      'O ápice da linha iPhone: tela de 6,9", a melhor bateria já colocada num iPhone e câmeras de nível profissional.',
    especificacoes: {
      Tela: 'Super Retina XDR 6,9" ProMotion, sempre ativa',
      Chip: 'A18 Pro',
      Câmera: 'Principal 48MP + tele 5x + ultra-angular 48MP',
      Bateria: 'Até 33h de reprodução de vídeo',
      Estrutura: 'Titânio',
    },
    estoque: 2,
    destaque: true,
  },
].map((p) => ({ ...p, categoria: 'iphone' }));

const PLAYSTATION = [
  {
    id: 'ps4-slim-1tb',
    nome: 'PlayStation 4 Slim 1TB',
    condicao: 'seminovo',
    preco: 1699,
    descricao:
      'O console com a maior biblioteca da geração passada. Revisado, testado e acompanhado de um controle DualShock 4 original.',
    especificacoes: {
      Armazenamento: '1TB',
      Resolução: 'Full HD 1080p',
      Acompanha: '1 controle DualShock 4 + cabos',
      Garantia: '90 dias da loja',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'ps5-standard',
    nome: 'PlayStation 5 (com leitor de disco)',
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/Playstation_5_base_edition_with_controller_%28original%29.jpg?width=900'],
    condicao: 'seminovo',
    preco: 3299,
    descricao:
      'O PS5 original com leitor de disco: jogue mídia física e digital. Revisado, com controle DualSense e todos os cabos.',
    especificacoes: {
      Armazenamento: 'SSD 825GB',
      Resolução: 'Até 4K 120fps',
      Leitor: 'Blu-ray Ultra HD',
      Acompanha: '1 controle DualSense + cabos',
      Garantia: '90 dias da loja',
    },
    estoque: 3,
    destaque: true,
  },
  {
    id: 'ps5-slim',
    nome: 'PlayStation 5 Slim',
    condicao: 'novo',
    preco: 3799,
    descricao:
      'O PS5 repaginado: menor, mais leve e com 1TB de SSD. Novo, lacrado, com garantia Sony de 1 ano.',
    especificacoes: {
      Armazenamento: 'SSD 1TB',
      Resolução: 'Até 4K 120fps',
      Leitor: 'Blu-ray Ultra HD (removível)',
      Acompanha: '1 controle DualSense',
      Garantia: '1 ano Sony',
    },
    estoque: 4,
    destaque: true,
  },
  {
    id: 'ps5-pro',
    nome: 'PlayStation 5 Pro',
    condicao: 'novo',
    preco: 5999,
    descricao:
      'O console mais potente da Sony: GPU 45% mais rápida, ray tracing avançado e upscaling PSSR. Para quem quer o máximo em 4K.',
    especificacoes: {
      Armazenamento: 'SSD 2TB',
      Resolução: '4K com ray tracing avançado',
      Tecnologia: 'PSSR (upscaling por IA)',
      Acompanha: '1 controle DualSense',
      Garantia: '1 ano Sony',
    },
    estoque: 2,
    destaque: true,
  },
].map((p) => ({ ...p, categoria: 'playstation' }));

const XBOX = [
  {
    id: 'xbox-one-s-1tb',
    nome: 'Xbox One S 1TB',
    condicao: 'seminovo',
    preco: 1399,
    descricao:
      'Compacto, silencioso e com leitor Blu-ray 4K. Ótima porta de entrada para o Game Pass. Revisado e testado.',
    especificacoes: {
      Armazenamento: '1TB',
      Resolução: 'Jogos em 1080p, mídia em 4K HDR',
      Leitor: 'Blu-ray Ultra HD',
      Acompanha: '1 controle + cabos',
      Garantia: '90 dias da loja',
    },
    estoque: 2,
    destaque: false,
  },
  {
    id: 'xbox-series-s',
    nome: 'Xbox Series S 512GB',
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/Xbox_Series_S.png?width=900'],
    condicao: 'novo',
    preco: 2399,
    descricao:
      'O console de nova geração mais acessível. Totalmente digital, rápido e perfeito com Game Pass. Novo e lacrado.',
    especificacoes: {
      Armazenamento: 'SSD 512GB',
      Resolução: 'Até 1440p 120fps',
      Formato: '100% digital',
      Acompanha: '1 controle sem fio',
      Garantia: '1 ano Microsoft',
    },
    estoque: 5,
    destaque: true,
  },
  {
    id: 'xbox-series-x',
    nome: 'Xbox Series X 1TB',
    imagens: ['https://commons.wikimedia.org/wiki/Special:FilePath/Xbox_Series_X.png?width=900'],
    condicao: 'novo',
    preco: 3999,
    descricao:
      'O Xbox mais potente já feito: 12 teraflops, 4K nativo a até 120fps e leitor de disco. Novo, lacrado, com garantia.',
    especificacoes: {
      Armazenamento: 'SSD 1TB',
      Resolução: '4K nativo até 120fps',
      Leitor: 'Blu-ray Ultra HD',
      Acompanha: '1 controle sem fio',
      Garantia: '1 ano Microsoft',
    },
    estoque: 3,
    destaque: false,
  },
].map((p) => ({ ...p, categoria: 'xbox' }));

const ACESSORIOS = [
  {
    id: 'controle-dualsense',
    nome: 'Controle DualSense (PS5)',
    condicao: 'novo',
    preco: 449,
    cores: ['Branco', 'Preto', 'Azul-cósmico', 'Vermelho'],
    descricao:
      'Gatilhos adaptáveis e resposta tátil que transformam cada jogo. Original Sony, novo e lacrado.',
    especificacoes: {
      Compatibilidade: 'PS5 e PC',
      Conexão: 'Sem fio / USB-C',
      Destaque: 'Gatilhos adaptáveis + resposta tátil',
      Garantia: '1 ano Sony',
    },
    estoque: 10,
    destaque: false,
  },
  {
    id: 'controle-dualshock-4',
    nome: 'Controle DualShock 4 (PS4)',
    condicao: 'seminovo',
    preco: 249,
    cores: ['Preto', 'Branco'],
    descricao:
      'Controle original Sony revisado, com analógicos testados e bateria saudável. Pronto para jogar.',
    especificacoes: {
      Compatibilidade: 'PS4 e PC',
      Conexão: 'Sem fio / micro-USB',
      Garantia: '90 dias da loja',
    },
    estoque: 6,
    destaque: false,
  },
  {
    id: 'controle-xbox-series',
    nome: 'Controle Xbox Series',
    condicao: 'novo',
    preco: 399,
    cores: ['Carbon Black', 'Robot White', 'Shock Blue'],
    descricao:
      'Ergonomia refinada, D-pad híbrido e compartilhamento com um toque. Funciona no Series X|S, One e PC.',
    especificacoes: {
      Compatibilidade: 'Xbox Series X|S, Xbox One e PC',
      Conexão: 'Sem fio / USB-C',
      Garantia: '1 ano Microsoft',
    },
    estoque: 8,
    destaque: false,
  },
  {
    id: 'headset-pulse-3d',
    nome: 'Headset Pulse 3D (PS5)',
    condicao: 'novo',
    preco: 549,
    descricao:
      'Projetado para o áudio 3D do PS5: som posicional preciso, microfones duplos e conforto para longas sessões.',
    especificacoes: {
      Compatibilidade: 'PS5, PS4 e PC',
      Conexão: 'Sem fio (adaptador USB) / P3',
      Bateria: 'Até 12h',
      Garantia: '1 ano Sony',
    },
    estoque: 4,
    destaque: false,
  },
  {
    id: 'airpods-pro-2',
    nome: 'AirPods Pro 2 (USB-C)',
    condicao: 'novo',
    preco: 1699,
    descricao:
      'Cancelamento de ruído duas vezes mais eficaz, áudio adaptativo e estojo com USB-C. O par perfeito para o seu iPhone.',
    especificacoes: {
      Chip: 'H2',
      Destaque: 'Cancelamento ativo de ruído + áudio adaptativo',
      Bateria: 'Até 30h com o estojo',
      Conector: 'USB-C / MagSafe',
      Garantia: '1 ano Apple',
    },
    estoque: 5,
    destaque: true,
  },
  {
    id: 'airpods-4',
    nome: 'AirPods 4',
    condicao: 'novo',
    preco: 999,
    descricao:
      'O novo design aberto mais confortável da Apple, com chip H2 e áudio espacial personalizado.',
    especificacoes: {
      Chip: 'H2',
      Destaque: 'Áudio espacial personalizado',
      Bateria: 'Até 30h com o estojo',
      Conector: 'USB-C',
      Garantia: '1 ano Apple',
    },
    estoque: 6,
    destaque: false,
  },
  {
    id: 'carregador-magsafe',
    nome: 'Carregador MagSafe',
    condicao: 'novo',
    preco: 349,
    descricao:
      'Encaixe magnético perfeito e recarga sem fio de até 25W nos iPhones mais recentes. Original Apple.',
    especificacoes: {
      Potência: 'Até 25W (iPhone 16)',
      Compatibilidade: 'iPhone 12 ou posterior',
      Conector: 'USB-C',
      Garantia: '1 ano Apple',
    },
    estoque: 9,
    destaque: false,
  },
  {
    id: 'base-carregamento-dualsense',
    nome: 'Base de carregamento DualSense',
    condicao: 'novo',
    preco: 299,
    descricao:
      'Carregue dois controles DualSense ao mesmo tempo, sem ocupar as portas USB do console.',
    especificacoes: {
      Capacidade: '2 controles simultâneos',
      Compatibilidade: 'DualSense (PS5)',
      Garantia: '1 ano Sony',
    },
    estoque: 4,
    destaque: false,
  },
  {
    id: 'capa-magsafe-iphone',
    nome: 'Capa de silicone com MagSafe',
    condicao: 'novo',
    preco: 199,
    cores: ['Preto', 'Azul-tempestade', 'Rosa-claro', 'Verde'],
    descricao:
      'Toque sedoso por fora, forro de microfibra por dentro e ímãs alinhados para MagSafe. Informe o modelo do seu iPhone no pedido.',
    especificacoes: {
      Material: 'Silicone com forro de microfibra',
      Compatibilidade: 'iPhone 12 ao 16 (todos os tamanhos)',
      Destaque: 'Ímãs MagSafe integrados',
    },
    estoque: 15,
    destaque: false,
  },
  {
    id: 'pelicula-vidro-3d',
    nome: 'Película de vidro 3D',
    condicao: 'novo',
    preco: 49,
    descricao:
      'Vidro temperado de cobertura total com aplicação inclusa na loja. Proteção de verdade para a sua tela.',
    especificacoes: {
      Material: 'Vidro temperado 9H',
      Cobertura: 'Borda a borda (3D)',
      Compatibilidade: 'Todos os iPhones do catálogo',
      Bônus: 'Aplicação gratuita na loja',
    },
    estoque: 30,
    destaque: false,
  },
].map((p) => ({ ...p, categoria: 'acessorios' }));

// Normaliza: garante `preco` (menor armazenamento) e `imagem` em todos
const PRODUTOS = [...IPHONES, ...PLAYSTATION, ...XBOX, ...ACESSORIOS].map((p) => ({
  imagem: null,
  cores: p.cores || null,
  armazenamentos: p.armazenamentos || null,
  preco: p.armazenamentos ? Math.min(...p.armazenamentos.map((a) => a.preco)) : p.preco,
  ...p,
  // preco sempre reflete o menor armazenamento quando houver variações
  ...(p.armazenamentos
    ? { preco: Math.min(...p.armazenamentos.map((a) => a.preco)) }
    : {}),
}));

export const CATEGORIAS = [
  { id: 'iphone', nome: 'iPhone' },
  { id: 'playstation', nome: 'PlayStation' },
  { id: 'xbox', nome: 'Xbox' },
  { id: 'acessorios', nome: 'Acessórios' },
];

export default PRODUTOS;

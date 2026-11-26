import type { MenuItem } from '../types/restaurant';

export const MENU_ITEMS: MenuItem[] = [
  // Omakase
  {
    id: 'omakase-shokunin',
    name: 'Experiência Omakase Shokunin (10 Tempos)',
    kanji: '職人お任せ',
    category: 'omakase',
    description: 'Sequência exclusiva guiada pessoalmente pelo Itamae. Seleção dos peixes mais nobres do dia, 2 entradas sazonais, 7 niguiris especiais maturados e sobremesa artesanal com matchá cerimonial.',
    price: 360,
    isChefSpecial: true,
    allergens: ['Peixe', 'Crustáceos', 'Soja'],
    serves: 'Individual',
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'omakase-tsuki',
    name: 'Menu Kaiseki Tsuki (7 Tempos)',
    kanji: '月会席',
    category: 'omakase',
    description: 'Harmonização de texturas e temperaturas: Usuzukuri de Robalo, Chawanmushi com ovas de salmão, seleção de 5 niguiris nobres e dashi defumado.',
    price: 270,
    isChefSpecial: false,
    allergens: ['Peixe', 'Ovos', 'Glúten'],
    serves: 'Individual',
    imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=900&auto=format&fit=crop'
  },

  // Sashimi
  {
    id: 'sashimi-otoro-truffle',
    name: 'Sashimi de Otoro com Flor de Sal e Trufas',
    kanji: '大トロトリュフ',
    category: 'sashimi',
    description: 'Barriga de Atum Bluefin de pesca sustentável, azeite de trufas brancas do Piemonte, lâminas de alho negro e flor de sal de Guérande.',
    price: 148,
    isChefSpecial: true,
    allergens: ['Peixe'],
    serves: '6 cortes nobres',
    imageUrl: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'sashimi-morowase',
    name: 'Sashimi Moriawase Kuroki (16 Peças)',
    kanji: '刺身盛り合わせ',
    category: 'sashimi',
    description: 'Cortes magistrais de Salmão Real, Atum Bluefin, Vieira fresca de Hokkaido e Peixe Branco curado em alga Konbu.',
    price: 185,
    isChefSpecial: false,
    allergens: ['Peixe', 'Moluscos'],
    serves: '2 pessoas',
    imageUrl: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'sashimi-vieiras',
    name: 'Hotate Yuzu Sashimi (Vieiras Frescas)',
    kanji: 'ホタテ柚子',
    category: 'sashimi',
    description: 'Vieiras canadenses seladas delicadamente no maçarico, raspas frescas de yuzu japonês e infusão de azeite de gergelim tostado artesanal.',
    price: 125,
    isChefSpecial: false,
    allergens: ['Moluscos', 'Gergelim'],
    serves: '5 unidades',
    imageUrl: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=900&auto=format&fit=crop'
  },

  // Nigiri
  {
    id: 'nigiri-wagyu-foie',
    name: 'Nigiri Wagyu A5 Miyazaki com Foie Gras',
    kanji: '和牛フォアグラ',
    category: 'nigiri',
    description: 'Carne bovina japonesa Wagyu A5 maçaricada sobre shari morno temperado com vinagre Akazu, finalizada com foie gras grelhado e tarê de rapadura e shoyu envelhecido.',
    price: 98,
    isChefSpecial: true,
    allergens: ['Glúten', 'Soja'],
    serves: 'Dupla (2 peças)',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'nigiri-unagi-sansho',
    name: 'Nigiri Unagi Kabayaki com Pimenta Sansho',
    kanji: '鰻蒲焼',
    category: 'nigiri',
    description: 'Enguia de água doce grelhada no carvão Binchotan, glaceada com molho kabayaki tradicional e toque cítrico de pimenta sansho.',
    price: 76,
    isChefSpecial: false,
    allergens: ['Peixe', 'Soja'],
    serves: 'Dupla (2 peças)',
    imageUrl: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'nigiri-salmao-brie',
    name: 'Nigiri Salmon Belly & Truffle Melt',
    kanji: 'サーモンハラス',
    category: 'nigiri',
    description: 'Barriga de salmão fresco levemente queimada, queijo brie maçaricado, gotas de azeite trufado e cebolinha francesa finamente picada.',
    price: 64,
    isChefSpecial: false,
    allergens: ['Peixe', 'Laticínios'],
    serves: 'Dupla (2 peças)',
    imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=900&auto=format&fit=crop'
  },

  // Pratos Quentes / Robata
  {
    id: 'quente-black-cod',
    name: 'Saikyo Miso Black Cod (Gindara)',
    kanji: '銀ダラ西京焼き',
    category: 'quentes',
    description: 'Merluza negra marinada por 72 horas em pasta de missô doce de Kyoto e mirin, assada na grelha até caramelizar a pele.',
    price: 168,
    isChefSpecial: true,
    allergens: ['Peixe', 'Soja'],
    serves: 'Individual',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'quente-gyoza-pato',
    name: 'Gyozas Artesanais de Pato Confitado',
    kanji: '鴨餃子',
    category: 'quentes',
    description: 'Massa ultrafina recheada com pato desfiado lentamente em especiarias orientais, servido com base crocante rendada e molho ponzu de yuzu.',
    price: 62,
    isChefSpecial: false,
    allergens: ['Glúten', 'Soja', 'Gergelim'],
    serves: '5 unidades',
    imageUrl: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=900&auto=format&fit=crop'
  },

  // Coqueteis & Bebidas
  {
    id: 'drink-tokyo-fog',
    name: 'Cocktail Tokyo Drift Smoke (Autoral)',
    kanji: '東京ドリフト',
    category: 'coqueteis',
    description: 'Uísque japonês Hibiki Japanese Harmony infusionado com chá Hojicha tostado, xarope de umeshu (ameixa japonesa), bitter de shiso e defumação de macieira sob campânula.',
    price: 58,
    isChefSpecial: true,
    allergens: ['Álcool'],
    serves: 'Copo baixo com gelo esculpido',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'drink-kyoto-garden',
    name: 'Kyoto Garden Gin & Tonic',
    kanji: '京都ガーデン',
    category: 'coqueteis',
    description: 'Roku Gin artesanal com botânicos florais de cerejeira, infusão de capim-limão, água tônica botânica e perfume de flor de laranjeira.',
    price: 48,
    isChefSpecial: false,
    allergens: ['Álcool'],
    serves: 'Taça balão',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=900&auto=format&fit=crop'
  }
];

export const RESTAURANT_INFO = {
  name: 'KUROKI',
  kanji: '黒木',
  subtitle: 'Culinária Japonesa Autoral & Omakase',
  phone: '12 97407-0207',
  phoneClean: '5512974070207',
  whatsappMessage: 'Olá! Gostaria de consultar reservas e informações sobre o cardápio do Restaurante Kuroki.',
  address: 'Av. Cassiano Ricardo, 1420 - Edifício Hyde Park, Jardim Alvorada',
  city: 'São José dos Campos - SP, CEP 12240-540',
  hours: [
    { days: 'Terça a Quinta-feira', time: '19h00 às 23h30' },
    { days: 'Sexta e Sábado', time: '19h00 às 00h30' },
    { days: 'Domingo', time: '12h30 às 16h00 (Almoço Omakase)' },
    { days: 'Segunda-feira', time: 'Fechado para curadoria de pescados' },
  ],
  stats: [
    { label: 'Anos de Tradição Shokunin', value: '14' },
    { label: 'Pescados com Maturação a Seco', value: '100%' },
    { label: 'Assentos Exclusivos no Balcão', value: '12' },
    { label: 'Avaliação dos Clientes', value: '4.9 ★' },
  ]
};

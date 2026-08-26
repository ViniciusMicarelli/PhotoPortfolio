export type Locale = 'pt' | 'en'

export type Photo = {
  src: string
  alt: string
  caption: string
  location?: string
}

export type Story = {
  index: string
  category: string
  title: string
  lead: string
  description: string
  momentsLabel: string
  moments: string[]
  count: string
  image: string
  position?: string
}

export type PortfolioContent = {
  locale: Locale
  meta: { title: string; description: string }
  brand: { name: string; descriptor: string }
  nav: Array<{ label: string; href: string }>
  languageLabel: string
  menuLabel: string
  closeLabel: string
  labels: {
    navigation: string
    cursorView: string
    cursorTop: string
    cursorScroll: string
    manifesto: string
    archiveCount: string
    filmStrip: string
    behindLens: string
    contactIndex: string
  }
  hero: {
    eyebrow: string
    focusWords: string
    nameLabel: string
    note: string
    cta: string
    frame: string
  }
  manifesto: {
    eyebrow: string
    lines: string[]
    copy: string
    imageAlt: string
    caption: string
  }
  camera: {
    eyebrow: string
    title: string[]
    copy: string
    fragments: string[]
    instruction: string
    caption: string
    loading: string
    failure: string
    retry: string
    aria: string
  }
  stories: {
    eyebrow: string
    title: string[]
    closing: string
    regionLabel: string
    items: Story[]
  }
  archive: {
    eyebrow: string
    title: string[]
    copy: string
    openLabel: string
    closeLabel: string
    previousLabel: string
    nextLabel: string
    navigationLabel: string
    items: Photo[]
  }
  featured: {
    eyebrow: string
    title: string[]
    copy: string
    items: Array<{ image: string; caption: string }>
  }
  process: {
    eyebrow: string
    title: string[]
    steps: Array<{ number: string; title: string; text: string }>
  }
  darkroom: {
    eyebrow: string
    title: string[]
    copy: string
    instruction: string
    imageAlt: string
  }
  about: {
    eyebrow: string
    title: string[]
    paragraphs: string[]
    portraitAlt: string
    quote: string
  }
  contact: {
    eyebrow: string
    title: string[]
    copy: string
    primary: string
    secondary: string
    availability: string
    instagramHandle: string
    instagramHref: string
  }
  footer: { note: string; back: string }
}

const images = {
  hero: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=2200&q=88',
  manifesto: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=86',
  portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=88',
  family: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1900&q=88',
  celebration: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1900&q=88',
  place: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=88',
  woman: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1800&q=88',
  hands: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1400&q=86',
  child: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=86',
  couple: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=86',
  nature: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=86',
  laugh: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1400&q=86',
  table: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=1400&q=86',
  darkroom: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1800&q=88',
  photographer: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1500&q=88',
}

const pt: PortfolioContent = {
  locale: 'pt',
  meta: {
    title: 'Adriana Freitas — Fotografia afetiva',
    description: 'O portfólio de Adriana Freitas: fotografia sobre luz, afeto e as histórias que merecem permanecer.',
  },
  brand: { name: 'Adriana Freitas', descriptor: 'Fotografia afetiva' },
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Histórias', href: '#historias' },
    { label: 'Arquivo', href: '#arquivo' },
    { label: 'Destaques', href: '#destaques' },
    { label: 'Processo', href: '#processo' },
    { label: 'Laboratório', href: '#laboratorio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ],
  languageLabel: 'Mudar idioma para inglês',
  menuLabel: 'Abrir menu',
  closeLabel: 'Fechar menu',
  labels: {
    navigation: 'Navegação principal', cursorView: 'ver', cursorTop: 'topo', cursorScroll: 'rolar',
    manifesto: 'Manifesto', archiveCount: '08 fotografias', filmStrip: 'Tira de filme fotográfico',
    behindLens: 'Retrato / Atrás da lente', contactIndex: 'Contato / 01',
  },
  hero: {
    eyebrow: 'Fotografia é a arte de perceber',
    focusWords: 'Luz. Pessoas. Histórias.',
    nameLabel: 'Um diário visual por',
    note: 'Retratos sinceros de afeto, presença e tudo aquilo que merece permanecer.',
    cta: 'Entrar nas histórias',
    frame: 'Quadro 01 / Abertura',
  },
  manifesto: {
    eyebrow: 'Manifesto / 01',
    lines: ['Há momentos que não pedem', 'para ser lembrados.', 'Pedem apenas que a gente perceba.'],
    copy: 'A luz que atravessa a janela. Uma mão procurando outra. O silêncio antes de um sorriso. Fotografar é estar presente quando o cotidiano revela o que tem de extraordinário.',
    imageAlt: 'Retrato feminino em luz natural suave',
    caption: 'Presença / luz da manhã',
  },
  camera: {
    eyebrow: 'Instrumento / Instinto',
    title: ['Toda imagem começa', 'com um jeito de olhar.'],
    copy: 'A câmera é só o começo. Paciência, curiosidade e proximidade transformam uma cena em memória.',
    fragments: ['esperar a luz', 'aproximar sem interromper', 'guardar o instante'],
    instruction: 'Mova o ponteiro ou arraste para explorar',
    caption: 'Objeto 01 / A câmera',
    loading: 'Preparando a câmera…',
    failure: 'Não foi possível carregar o modelo 3D.',
    retry: 'Tentar novamente',
    aria: 'Modelo tridimensional interativo de uma câmera fotográfica',
  },
  stories: {
    eyebrow: 'Histórias selecionadas',
    title: ['Toda fotografia', 'pode virar uma casa.'],
    closing: 'Três histórias sobre presença, pertencimento e a alegria que insiste em ficar.',
    regionLabel: 'Coleções fotográficas',
    items: [
      {
        index: '01', category: 'Retratos', title: 'Manhãs\nquietas',
        lead: 'Antes que o dia fique cheio de palavras.',
        description: 'A luz chega primeiro. Depois, o rosto relaxa, o silêncio ganha forma e um retrato aparece sem pedir pose. Esta história observa quem somos quando ninguém está tentando parecer alguma coisa.',
        momentsLabel: 'Pequenos sinais',
        moments: ['a luz que entra', 'o gesto que repousa', 'o olhar que permanece'],
        count: 'Capítulo 01 / 03', image: images.portrait,
      },
      {
        index: '02', category: 'Família', title: 'Entre\ngerações',
        lead: 'Uma casa guarda seus anos nas mãos de quem vive nela.',
        description: 'Os mais velhos reconhecem gestos que os mais novos ainda estão aprendendo. Entre uma conversa e outra, aparecem semelhanças, cuidados e risos que atravessam o tempo sem precisar de explicação.',
        momentsLabel: 'O que atravessa',
        moments: ['mãos que ensinam', 'risos herdados', 'presenças que continuam'],
        count: 'Capítulo 02 / 03', image: images.family, position: 'center 44%',
      },
      {
        index: '03', category: 'Celebração', title: 'Todo o\nbom barulho',
        lead: 'Quando a alegria deixa de caber no enquadramento.',
        description: 'Há abraços que chegam correndo, brindes fora de hora e gargalhadas que puxam outras gargalhadas. Esta história não procura organizar a festa — procura guardar a energia de estar junto.',
        momentsLabel: 'Ainda dá para ouvir',
        moments: ['o abraço que chega', 'a dança improvisada', 'o riso depois do clique'],
        count: 'Capítulo 03 / 03', image: images.celebration,
      },
    ],
  },
  archive: {
    eyebrow: 'Folha de contato / 2026',
    title: ['Um arquivo', 'de pequenos espantos.'],
    copy: 'Fragmentos de dias comuns que encontraram uma forma de continuar existindo.',
    openLabel: 'Abrir fotografia', closeLabel: 'Fechar fotografia', previousLabel: 'Fotografia anterior', nextLabel: 'Próxima fotografia',
    navigationLabel: 'Role, deslize ou use as setas',
    items: [
      { src: images.woman, alt: 'Mulher olhando diretamente para a câmera', caption: 'Serena', location: 'Retrato / 01' },
      { src: images.family, alt: 'Amigos reunidos ao ar livre', caption: 'Perto', location: 'Afeto / 02' },
      { src: images.hands, alt: 'Pessoa em um momento espontâneo', caption: 'Gesto', location: 'Cotidiano / 03' },
      { src: images.child, alt: 'Criança sorrindo em luz natural', caption: 'Descoberta', location: 'Infância / 04' },
      { src: images.couple, alt: 'Casal caminhando junto', caption: 'Caminho', location: 'Encontro / 05' },
      { src: images.nature, alt: 'Paisagem montanhosa refletida na água', caption: 'Respiro', location: 'Lugar / 06' },
      { src: images.laugh, alt: 'Retrato feminino espontâneo', caption: 'Riso', location: 'Retrato / 07' },
      { src: images.table, alt: 'Pessoas reunidas ao redor de uma mesa', caption: 'Casa', location: 'Família / 08' },
    ],
  },
  featured: {
    eyebrow: 'Sequência escolhida / 2026',
    title: ['Imagens que ficam', 'depois do olhar.'],
    copy: 'Uma seleção sobre confiança, pertencimento e os lugares onde a luz descansa.',
    items: [
      { image: images.woman, caption: 'Uma confiança quieta — Retratos, 2026' },
      { image: images.family, caption: 'As pessoas que guardamos — Juntos, 2026' },
      { image: images.place, caption: 'Onde a luz descansa — Lugares, 2026' },
    ],
  },
  process: {
    eyebrow: 'Como eu fotografo',
    title: ['Cuidado antes', 'do clique.'],
    steps: [
      { number: '01', title: 'Perceber', text: 'Toda fotografia importante começa antes da câmera subir: com atenção, paciência e escuta.' },
      { number: '02', title: 'Aproximar', text: 'Criar confiança para que a presença da câmera desapareça e o momento possa ser verdadeiro.' },
      { number: '03', title: 'Preservar', text: 'Editar com delicadeza para que a coleção pareça menos uma galeria e mais um reencontro.' },
    ],
  },
  darkroom: {
    eyebrow: 'Experimento 01 / Câmara escura',
    title: ['Algumas imagens', 'pedem para ser descobertas.'],
    copy: 'Nem toda memória chega pronta. Algumas aparecem aos poucos, entre grão, sombra e curiosidade.',
    instruction: 'Passe sobre a imagem para revelar',
    imageAlt: 'Retrato masculino revelado por efeito de meio-tom',
  },
  about: {
    eyebrow: 'Atrás da lente',
    title: ['Ela fotografa', 'como o amor se parece.'],
    paragraphs: [
      'Não a perfeição. A presença. O sorriso inesperado, a mão atravessando a mesa e a luz familiar que transforma um cômodo comum em memória.',
      'Este espaço nasceu como um convite para continuar olhando, criando e compartilhando as histórias que só ela sabe perceber.',
    ],
    portraitAlt: 'Fotógrafa segurando sua câmera em ambiente externo',
    quote: 'Fotografar é cuidar do que o tempo levaria.',
  },
  contact: {
    eyebrow: 'Vamos conversar',
    title: ['Vamos guardar', 'uma história juntos?'],
    copy: 'Retratos, famílias e celebrações fotografados com calma, afeto e presença.',
    primary: 'Contato em breve', secondary: 'Ver no Instagram',
    availability: 'Acompanhe novos olhares, retratos e histórias no Instagram.',
    instagramHandle: '@dkafreitas',
    instagramHref: 'https://www.instagram.com/dkafreitas/',
  },
  footer: { note: 'Feito para celebrar um jeito de olhar o mundo.', back: 'Voltar para a luz' },
}

const en: PortfolioContent = {
  ...pt,
  locale: 'en',
  meta: {
    title: 'Adriana Freitas — Intimate photography',
    description: 'Adriana Freitas’s portfolio: photography about light, affection, and the stories worth preserving.',
  },
  brand: { name: 'Adriana Freitas', descriptor: 'Intimate photography' },
  nav: [
    { label: 'Home', href: '#inicio' }, { label: 'Stories', href: '#historias' },
    { label: 'Archive', href: '#arquivo' }, { label: 'Highlights', href: '#destaques' },
    { label: 'Process', href: '#processo' }, { label: 'Darkroom', href: '#laboratorio' },
    { label: 'About', href: '#sobre' },
    { label: 'Contact', href: '#contato' },
  ],
  languageLabel: 'Change language to Portuguese', menuLabel: 'Open menu', closeLabel: 'Close menu',
  labels: {
    navigation: 'Primary navigation', cursorView: 'view', cursorTop: 'top', cursorScroll: 'scroll',
    manifesto: 'Manifesto', archiveCount: '08 photographs', filmStrip: 'Photographic film strip',
    behindLens: 'Portrait / Behind the lens', contactIndex: 'Contact / 01',
  },
  hero: {
    eyebrow: 'Photography is the art of noticing', focusWords: 'Light. People. Stories.',
    nameLabel: 'A visual journal by', note: 'Honest frames of affection, presence, and everything worth keeping.',
    cta: 'Enter the stories', frame: 'Frame 01 / Opening',
  },
  manifesto: {
    eyebrow: 'Manifesto / 01',
    lines: ['Some moments do not ask', 'to be remembered.', 'They simply ask us to notice.'],
    copy: 'Light crossing a window. One hand reaching for another. The silence before a smile. Photography means being present when ordinary life reveals the extraordinary.',
    imageAlt: 'Woman portrayed in soft natural light', caption: 'Presence / morning light',
  },
  camera: {
    eyebrow: 'Instrument / Instinct', title: ['Every image begins', 'with a way of seeing.'],
    copy: 'The camera is only the beginning. Patience, curiosity, and closeness turn a scene into a memory.',
    fragments: ['wait for the light', 'come close without interrupting', 'preserve the instant'],
    instruction: 'Move the pointer or drag to explore', caption: 'Object 01 / The camera',
    loading: 'Preparing the camera…', failure: 'The 3D model could not be loaded.', retry: 'Try again',
    aria: 'Interactive three-dimensional model of a photographic camera',
  },
  stories: {
    eyebrow: 'Selected stories', title: ['Every photograph', 'can become a home.'],
    closing: 'Three stories about presence, belonging, and the kind of joy that insists on staying.', regionLabel: 'Photography collections',
    items: [
      {
        index: '01', category: 'Portraits', title: 'Quiet\nmornings',
        lead: 'Before the day becomes full of words.',
        description: 'Light arrives first. Then the face relaxes, silence takes shape, and a portrait appears without asking for a pose. This story notices who we are when no one is trying to look like anything.',
        momentsLabel: 'Small signs', moments: ['the light coming in', 'the gesture at rest', 'the gaze that remains'],
        count: 'Chapter 01 / 03', image: images.portrait,
      },
      {
        index: '02', category: 'Family', title: 'Between\ngenerations',
        lead: 'A home keeps its years in the hands of those who live there.',
        description: 'The older ones recognize gestures the younger ones are still learning. Between one conversation and the next, likenesses, care, and laughter cross time without needing an explanation.',
        momentsLabel: 'What carries through', moments: ['hands that teach', 'inherited laughter', 'presences that continue'],
        count: 'Chapter 02 / 03', image: images.family, position: 'center 44%',
      },
      {
        index: '03', category: 'Celebration', title: 'All the\ngood noise',
        lead: 'When joy no longer fits inside the frame.',
        description: 'There are hugs that arrive running, toasts at the wrong moment, and laughter that pulls more laughter behind it. This story does not try to organize the party—it keeps the energy of being together.',
        momentsLabel: 'You can still hear', moments: ['the arriving embrace', 'the improvised dance', 'the laugh after the click'],
        count: 'Chapter 03 / 03', image: images.celebration,
      },
    ],
  },
  archive: {
    eyebrow: 'Contact sheet / 2026', title: ['An archive', 'of small wonders.'],
    copy: 'Fragments of ordinary days that found a way to keep existing.',
    openLabel: 'Open photograph', closeLabel: 'Close photograph', previousLabel: 'Previous photograph', nextLabel: 'Next photograph',
    navigationLabel: 'Scroll, swipe, or use the arrows',
    items: [
      { src: images.woman, alt: 'Woman looking directly into the camera', caption: 'Serene', location: 'Portrait / 01' },
      { src: images.family, alt: 'Friends gathered outside', caption: 'Close', location: 'Affection / 02' },
      { src: images.hands, alt: 'Person in a spontaneous moment', caption: 'Gesture', location: 'Everyday / 03' },
      { src: images.child, alt: 'Child smiling in natural light', caption: 'Discovery', location: 'Childhood / 04' },
      { src: images.couple, alt: 'Couple walking together', caption: 'Path', location: 'Encounter / 05' },
      { src: images.nature, alt: 'Mountain landscape reflected in water', caption: 'Breathe', location: 'Place / 06' },
      { src: images.laugh, alt: 'Spontaneous portrait of a woman', caption: 'Laughter', location: 'Portrait / 07' },
      { src: images.table, alt: 'People gathered around a table', caption: 'Home', location: 'Family / 08' },
    ],
  },
  featured: {
    eyebrow: 'Selected sequence / 2026', title: ['Images that remain', 'after looking.'],
    copy: 'A selection about confidence, belonging, and the places where light comes to rest.',
    items: [
      { image: images.woman, caption: 'A quiet confidence — Portraits, 2026' },
      { image: images.family, caption: 'The people we keep — Together, 2026' },
      { image: images.place, caption: 'Where the light rests — Places, 2026' },
    ],
  },
  process: {
    eyebrow: 'How I photograph', title: ['Care before', 'the click.'],
    steps: [
      { number: '01', title: 'Notice', text: 'Every meaningful photograph begins before the camera is raised—with attention, patience, and listening.' },
      { number: '02', title: 'Connect', text: 'Build enough trust for the camera to disappear and the moment to become honest.' },
      { number: '03', title: 'Preserve', text: 'Edit with care so the collection feels less like a gallery and more like returning.' },
    ],
  },
  darkroom: {
    eyebrow: 'Experiment 01 / Darkroom', title: ['Some images', 'ask to be discovered.'],
    copy: 'Not every memory arrives complete. Some emerge slowly through grain, shadow, and curiosity.',
    instruction: 'Move across the image to reveal it', imageAlt: 'Male portrait revealed through a halftone effect',
  },
  about: {
    eyebrow: 'Behind the lens', title: ['She photographs', 'what love looks like.'],
    paragraphs: [
      'Not perfection. Presence. The unplanned smile, the hand reaching across a table, and the familiar light that turns an ordinary room into memory.',
      'This space began as an invitation to keep looking, creating, and sharing the stories only she knows how to notice.',
    ],
    portraitAlt: 'Photographer holding her camera outdoors', quote: 'Photography is a way of caring for what time might carry away.',
  },
  contact: {
    eyebrow: 'Let’s talk', title: ['Shall we preserve', 'a story together?'],
    copy: 'Portraits, families, and celebrations photographed with calm, affection, and presence.',
    primary: 'Contact coming soon', secondary: 'See Instagram',
    availability: 'Follow new perspectives, portraits, and stories on Instagram.',
    instagramHandle: '@dkafreitas',
    instagramHref: 'https://www.instagram.com/dkafreitas/',
  },
  footer: { note: 'Made to celebrate a way of seeing the world.', back: 'Back to the light' },
}

export const portfolioContent: Record<Locale, PortfolioContent> = { pt, en }
export { images as portfolioImages }

import type { AdminRecord, Cifra, Course, Plan } from "@/types";

export const courses: Course[] = [
  {
    slug: "violao-start",
    title: "Violao START",
    instrument: "violao",
    level: "Do zero ao primeiro repertorio",
    summary:
      "Uma trilha direta para tirar o aluno do travamento inicial e colocar as primeiras musicas na mao.",
    promise: "Aprenda postura, acordes essenciais, ritmos base e repertorio inicial.",
    accent: "orange",
    modules: [
      {
        id: "v1",
        title: "Base sem atalhos ruins",
        summary: "Postura, afinacao, mao direita, mao esquerda e primeira rotina de estudo.",
        lessons: [
          {
            id: "v1-a1",
            title: "Como segurar o violao sem tensionar",
            duration: "08 min",
            summary: "Ajustes simples para tocar mais tempo com menos dor.",
            premium: false
          },
          {
            id: "v1-a2",
            title: "Primeiros acordes: Em, G, C e D",
            duration: "14 min",
            summary: "Formas essenciais com troca lenta e limpa.",
            premium: false
          }
        ]
      },
      {
        id: "v2",
        title: "Primeira levada",
        summary: "Ritmo 4/4, pulso, abafamento leve e acompanhamento de voz.",
        lessons: [
          {
            id: "v2-a1",
            title: "Batida pop simples em 4 tempos",
            duration: "11 min",
            summary: "Um padrao versatil para dezenas de musicas.",
            premium: false
          },
          {
            id: "v2-a2",
            title: "Trocas de acordes no tempo certo",
            duration: "12 min",
            summary: "Treino guiado para sair do atraso entre acordes.",
            premium: true
          }
        ]
      }
    ]
  },
  {
    slug: "guitarra-start",
    title: "Guitarra START",
    instrument: "guitarra",
    level: "Tecnica, timbre e riffs iniciais",
    summary:
      "Uma entrada moderna para guitarra com foco em palhetada, power chords e primeiros riffs.",
    promise: "Monte um som convincente e toque riffs simples com tempo e pegada.",
    accent: "violet",
    modules: [
      {
        id: "g1",
        title: "Setup e pegada",
        summary: "Afinacao, palheta, regulagem basica de timbre e postura.",
        lessons: [
          {
            id: "g1-a1",
            title: "Como tirar som limpo da guitarra",
            duration: "09 min",
            summary: "Controle de volume, ganho e ruido desde o inicio.",
            premium: false
          },
          {
            id: "g1-a2",
            title: "Palhetada alternada sem rigidez",
            duration: "13 min",
            summary: "Movimento pequeno, pulso regular e primeiras cordas soltas.",
            premium: false
          }
        ]
      },
      {
        id: "g2",
        title: "Power chords e riffs",
        summary: "Formas moveis, abafamento e riffs de estudo autorais.",
        lessons: [
          {
            id: "g2-a1",
            title: "Power chord de duas notas",
            duration: "10 min",
            summary: "A base mais rapida para tocar rock, worship e pop moderno.",
            premium: false
          },
          {
            id: "g2-a2",
            title: "Riff START com metronomo",
            duration: "15 min",
            summary: "Aplicacao em tempo real com controle de ruido.",
            premium: true
          }
        ]
      }
    ]
  }
];

export const cifras: Cifra[] = [
  {
    slug: "amanhecer-no-altar",
    title: "Amanhecer no Altar",
    artist: "Repertorio autoral START",
    genre: "Gospel / Worship",
    key: "G",
    bpm: 72,
    difficulty: 2,
    capo: "Opcional na casa 2 para voz mais aguda",
    chords: ["G", "D", "Em", "C"],
    starterTip: "Toque com batida simples para baixo no primeiro estudo.",
    lyrics: `[G]Quando o dia nasce eu volto a respirar
[D]Tua voz me chama para recomecar
[Em]Meu silencio encontra direcao
[C]No teu cuidado eu seguro a canção

[G]Leva meu medo, firma meu olhar
[D]Mesmo em passos lentos vou continuar
[Em]Cada acorde vira uma oracao
[C]Cada nota encontra o coracao`
  },
  {
    slug: "estrada-de-madeira",
    title: "Estrada de Madeira",
    artist: "Repertorio autoral START",
    genre: "MPB / Pop",
    key: "C",
    bpm: 84,
    difficulty: 3,
    chords: ["C", "G", "Am", "F"],
    starterTip: "Use F simplificado antes da pestana completa.",
    lyrics: `[C]Pela estrada de madeira eu fui
[G]Com o violao e a tarde azul
[Am]Cada curva trouxe uma razao
[F]Pra guardar teu riso na canção

[C]Se o vento muda, eu mudo tambem
[G]Levo saudade, mas sigo bem
[Am]No compasso do que aprendi
[F]Eu volto pra casa dentro de mim`
  },
  {
    slug: "riff-da-garagem",
    title: "Riff da Garagem",
    artist: "Repertorio autoral START",
    genre: "Rock",
    key: "E",
    bpm: 96,
    difficulty: 4,
    chords: ["E5", "G5", "A5", "C5"],
    starterTip: "Abafe as cordas graves com a palma e aumente o BPM aos poucos.",
    lyrics: `[E5]Luz acesa na garagem
[G5]Som rasgado na passagem
[A5]Pulso firme, pe no chao
[C5]Toda duvida vira som

[E5]Toca lento, toca certo
[G5]Cada erro fica perto
[A5]Do momento de entender
[C5]Que tecnica tambem e prazer`
  },
  {
    slug: "bossa-de-domingo",
    title: "Bossa de Domingo",
    artist: "Repertorio autoral START",
    genre: "Bossa / Samba leve",
    key: "D",
    bpm: 68,
    difficulty: 5,
    chords: ["D7M", "Bm7", "Em7", "A7"],
    starterTip: "Priorize o baixo no tempo forte e acordes leves nos contratempos.",
    lyrics: `[D7M]Domingo chegou sem pressa
[Bm7]Na janela o sol conversa
[Em7]Com o cafe, com o violao
[A7]E a cidade em suspensao

[D7M]Se a saudade pede espaco
[Bm7]Eu desenho outro compasso
[Em7]Pra lembrar sem me prender
[A7]E cantar ate chover`
  }
];

export const plans: Plan[] = [
  {
    code: "free",
    name: "Gratuito",
    price: "R$ 0",
    billing: "para comecar",
    paymentProvider: "manual",
    benefits: ["Aulas START abertas", "Cifras iniciais", "Metronomo e dicionario basico"]
  },
  {
    code: "premium_monthly",
    name: "Premium Mensal",
    price: "R$ 29",
    billing: "por mes",
    paymentProvider: "manual",
    externalCheckoutUrl: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_URL,
    benefits: ["Todos os cursos START", "Favoritos", "PDF das cifras", "Suporte manual"]
  },
  {
    code: "premium_yearly",
    name: "Premium Anual",
    price: "R$ 197",
    billing: "por ano",
    paymentProvider: "manual",
    featured: true,
    externalCheckoutUrl: process.env.NEXT_PUBLIC_MERCADO_PAGO_CHECKOUT_URL,
    benefits: ["Melhor custo-beneficio", "Acesso a novas fases", "Prioridade em conteudo"]
  },
  {
    code: "lifetime",
    name: "Vitalicio",
    price: "R$ 497",
    billing: "pagamento unico",
    paymentProvider: "manual",
    externalCheckoutUrl: process.env.NEXT_PUBLIC_STRIPE_CHECKOUT_URL,
    benefits: ["Acesso permanente", "Todas as fases START", "Preparado para upgrades futuros"]
  }
];

type AdminSeedKey = "cursos" | "cifras" | "planos" | "usuarios" | "configuracoes" | "featureFlags";

export const adminSeeds: Record<AdminSeedKey, AdminRecord[]> = {
  cursos: courses.map((course) => ({
    id: course.slug,
    title: course.title,
    status: "published" as const,
    updatedAt: "2026-06-08"
  })),
  cifras: cifras.map((cifra) => ({
    id: cifra.slug,
    title: cifra.title,
    status: "published" as const,
    updatedAt: "2026-06-08"
  })),
  planos: plans.map((plan) => ({
    id: plan.code,
    title: plan.name,
    status: "published" as const,
    updatedAt: "2026-06-08"
  })),
  usuarios: [
    {
      id: "demo-student",
      title: "Aluno START",
      status: "published" as const,
      updatedAt: "2026-06-08"
    }
  ],
  configuracoes: [
    {
      id: "home-copy",
      title: "Textos da home",
      status: "published" as const,
      updatedAt: "2026-06-08"
    }
  ],
  featureFlags: [
    {
      id: "future-modules",
      title: "Modulos futuros ocultos",
      status: "hidden" as const,
      updatedAt: "2026-06-08"
    }
  ]
};

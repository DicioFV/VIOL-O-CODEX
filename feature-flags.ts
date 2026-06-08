import type { FeatureFlag } from "@/types";

export const featureFlags: FeatureFlag[] = [
  {
    key: "ai_teacher",
    label: "IA Professor",
    description: "Chat especializado com plano de estudos e explicacoes personalizadas.",
    status: "hidden",
    phase: 5
  },
  {
    key: "audio_recognition",
    label: "Reconhecimento de audio",
    description: "Analise de execucao em tempo real com microfone.",
    status: "hidden",
    phase: 6
  },
  {
    key: "community",
    label: "Comunidade",
    description: "Forum, desafios semanais e moderacao.",
    status: "hidden",
    phase: 4
  },
  {
    key: "marketplace",
    label: "Marketplace",
    description: "Vitrine de professores, musicos e servicos.",
    status: "hidden",
    phase: 7
  },
  {
    key: "automatic_payments",
    label: "Pagamentos automaticos",
    description: "Checkout e webhooks para provedores externos.",
    status: "hidden",
    phase: 3
  },
  {
    key: "affiliates",
    label: "Afiliados",
    description: "Comissoes, cupons e rastreamento de indicacoes.",
    status: "hidden",
    phase: 8
  },
  {
    key: "advanced_gamification",
    label: "Gamificacao avancada",
    description: "Streaks, ranking global, conquistas e missoes avancadas.",
    status: "hidden",
    phase: 2
  },
  {
    key: "advanced_ear_training",
    label: "Treinamento auditivo avancado",
    description: "Intervalos, acordes, escalas e ditado ritmico.",
    status: "hidden",
    phase: 6
  },
  {
    key: "advanced_fretboard",
    label: "Braco virtual avancado",
    description: "Escalas, arpejos e visualizacao interativa de 24 trastes.",
    status: "hidden",
    phase: 6
  },
  {
    key: "white_label",
    label: "White label",
    description: "Instancias customizadas para escolas e professores.",
    status: "hidden",
    phase: 8
  },
  {
    key: "multi_tenant",
    label: "Multi-tenant",
    description: "Arquitetura SaaS com isolamento por organizacao.",
    status: "hidden",
    phase: 8
  },
  {
    key: "native_apps",
    label: "Apps nativos",
    description: "Aplicativos Android e iOS dedicados.",
    status: "hidden",
    phase: 8
  }
];

export function isFeatureVisible(key: string) {
  return featureFlags.some((flag) => flag.key === key && flag.status === "visible");
}

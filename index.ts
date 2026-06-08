export type UserRole = "student" | "admin";

export type PlanCode = "free" | "premium_monthly" | "premium_yearly" | "lifetime";

export type PaymentProvider =
  | "manual"
  | "hotmart"
  | "mercado_pago"
  | "kiwify"
  | "eduzz"
  | "stripe";

export type FeatureFlagStatus = "visible" | "hidden";

export type Difficulty = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface AppUser {
  id: string;
  email: string;
  role: UserRole;
  plan: PlanCode;
}

export interface FeatureFlag {
  key: string;
  label: string;
  description: string;
  status: FeatureFlagStatus;
  phase: number;
}

export interface Plan {
  code: PlanCode;
  name: string;
  price: string;
  billing: string;
  featured?: boolean;
  externalCheckoutUrl?: string;
  paymentProvider: PaymentProvider;
  benefits: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  premium: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface Course {
  slug: string;
  title: string;
  instrument: "violao" | "guitarra";
  level: string;
  summary: string;
  promise: string;
  accent: "orange" | "violet" | "emerald" | "gold";
  modules: CourseModule[];
}

export interface Cifra {
  slug: string;
  title: string;
  artist: string;
  genre: string;
  key: string;
  bpm: number;
  difficulty: Difficulty;
  capo?: string;
  chords: string[];
  lyrics: string;
  starterTip: string;
}

export interface ChordShape {
  name: string;
  instrument: "violao" | "guitarra";
  frets: Array<number | "x">;
  fingers: Array<number | "x">;
  baseFret: number;
  notes: string[];
  family: string;
}

export interface AdminRecord {
  id: string;
  title: string;
  status: "published" | "draft" | "hidden";
  updatedAt: string;
  deletedAt?: string;
}

export interface AuditEntry {
  id: string;
  action: "create" | "update" | "hide" | "soft_delete" | "restore";
  entity: string;
  entityId: string;
  message: string;
  createdAt: string;
}

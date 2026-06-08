import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gauge,
  Guitar,
  Library,
  Music2,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cifras, courses, plans } from "@/data/content";

const stats = [
  { label: "Trilhas START", value: "2" },
  { label: "Cifras autorais", value: cifras.length.toString() },
  { label: "Ferramentas", value: "3" },
  { label: "PWA", value: "100%" }
];

const quickAccess = [
  { href: "/cursos", label: "Cursos", icon: BookOpen, detail: "Violao e guitarra" },
  { href: "/cifras", label: "Cifras", icon: Library, detail: "Biblioteca START" },
  { href: "/ferramentas/metronomo", label: "Metronomo", icon: Gauge, detail: "Pulso e ritmo" },
  { href: "/ferramentas/afinador", label: "Afinador", icon: Music2, detail: "Microfone simples" }
];

export default function HomePage() {
  const featuredPlan = plans.find((plan) => plan.featured) ?? plans[1];

  return (
    <>
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        <Image
          src="/images/hero-studio.png"
          alt="Studio premium com violao, guitarra e tela de estudo musical"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#08080d_0%,rgba(8,8,13,0.9)_34%,rgba(8,8,13,0.44)_70%,rgba(8,8,13,0.8)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_72%,#08080d_100%)]" />

        <div className="container relative flex min-h-[calc(100vh-4rem)] items-center py-12">
          <div className="max-w-2xl">
            <Badge className="border-orange/30 bg-orange/12 text-orange">
              MVP START premium, vendavel e escalavel
            </Badge>
            <h1 className="mt-5 font-display text-4xl font-black leading-[1.04] text-white md:text-6xl">
              Curso Mestre de Violao e Guitarra
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300 md:text-lg">
              Uma plataforma enxuta para vender agora: cursos essenciais, cifras inteligentes,
              ferramentas musicais e PWA instalavel, com arquitetura pronta para IA, pagamentos e
              comunidade.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link className={buttonClasses({ size: "lg" })} href="/cadastro">
                Comecar gratis
                <ArrowRight size={18} />
              </Link>
              <Link className={buttonClasses({ variant: "secondary", size: "lg" })} href="/cursos">
                Ver trilhas
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/10 bg-black/28 p-4 backdrop-blur">
                  <p className="font-display text-2xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {courses.map((course) => (
            <Link key={course.slug} href={`/cursos/${course.slug}`}>
              <Card className="group h-full p-6 transition hover:-translate-y-1 hover:border-orange/40">
                <Guitar className={course.accent === "violet" ? "text-violet" : "text-orange"} size={30} />
                <h2 className="mt-5 font-display text-2xl font-black text-white">{course.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{course.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange">
                  Abrir curso <ArrowRight size={16} />
                </span>
              </Card>
            </Link>
          ))}

          <Link href="/cifras">
            <Card className="group h-full p-6 transition hover:-translate-y-1 hover:border-emerald/40">
              <Library className="text-emerald" size={30} />
              <h2 className="mt-5 font-display text-2xl font-black text-white">Cifras START</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Repertorio autoral, transpositor, favoritos e impressao em PDF sem risco de
                licenciamento.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald">
                Explorar cifras <ArrowRight size={16} />
              </span>
            </Card>
          </Link>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03] py-16">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Badge>Experiencia simples</Badge>
            <h2 className="mt-4 font-display text-3xl font-black text-white md:text-4xl">
              Poucos caminhos, muito valor percebido.
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              O START evita menus gigantes e entrega o que vende primeiro: aprender, tocar,
              salvar, imprimir e estudar com ferramentas essenciais.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {quickAccess.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="flex min-h-24 items-center gap-4 rounded-lg border border-white/10 bg-background/70 p-4 transition hover:border-orange/40">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-white/[0.08] text-orange">
                    <item.icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{item.label}</h3>
                    <p className="text-sm text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container grid gap-8 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <Badge className="border-emerald/30 bg-emerald/10 text-emerald">Base escalavel</Badge>
          <h2 className="mt-4 font-display text-3xl font-black text-white md:text-4xl">
            Os 90% futuros ficam guardados, nao misturados.
          </h2>
          <div className="mt-6 grid gap-3">
            {[
              "Feature flags para IA, comunidade, marketplace, pagamentos e audio.",
              "Supabase preparado com RLS, auditoria e exclusao logica.",
              "Conteudo START autoral para vender sem depender de catalogo licenciado.",
              "PWA instalavel com cache basico para estudo recorrente."
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald" size={20} />
                <p className="text-sm leading-6 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <Badge className="border-gold/30 bg-gold/10 text-gold">Plano destaque</Badge>
              <h3 className="mt-4 font-display text-3xl font-black text-white">{featuredPlan.name}</h3>
            </div>
            <Star className="text-gold" size={34} />
          </div>
          <p className="mt-4 text-4xl font-black text-white">
            {featuredPlan.price}
            <span className="ml-2 text-sm font-semibold text-zinc-400">{featuredPlan.billing}</span>
          </p>
          <div className="mt-5 grid gap-3">
            {featuredPlan.benefits.map((benefit) => (
              <p key={benefit} className="flex items-center gap-2 text-sm text-zinc-300">
                <ShieldCheck size={17} className="text-orange" />
                {benefit}
              </p>
            ))}
          </div>
          <Link className={buttonClasses({ className: "mt-6 w-full" })} href="/planos">
            Ver planos
          </Link>
        </Card>
      </section>

      <section className="container pb-20">
        <div className="rounded-lg border border-orange/20 bg-orange/10 p-6 md:p-8">
          <Sparkles className="text-orange" size={28} />
          <h2 className="mt-4 font-display text-3xl font-black text-white">Pronto para nascer vendendo.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-300">
            Comece com a versao START, valide a oferta e evolua por fases: conteudo, certificados,
            pagamentos, comunidade, IA, audio e marketplace.
          </p>
          <Link className={buttonClasses({ className: "mt-6" })} href="/cadastro">
            Criar minha conta
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import { AnimatedCounter } from "@/components/AnimatedCounter"
import { TextReveal } from "@/components/TextReveal"
import { MarqueeText } from "@/components/MarqueeText"

/**
 * Overview index for the Framer Motion micro-animation components added to Iara DS.
 *
 * - AnimatedCounter — counts up on viewport enter
 * - TextReveal — word/char staggered fade + slide-up
 * - MarqueeText — infinite horizontal loop
 *
 * Each component lives in its own folder under `src/components/<Name>/` and ships
 * with a dedicated `*.stories.tsx` documenting props in detail. This file is a
 * single-page gallery for quick visual review.
 */
const meta = {
  title: "DESIGN SYSTEM/Animations/Overview",
  parameters: {
    layout: "padded",
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        component:
          "Catálogo dos componentes animados criados com Framer Motion 12. Todos respeitam `prefers-reduced-motion` e seguem as cores e tipografia do Iara DS.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="border-b border-[#0B6377]/30 py-12 dark:border-[#35BDC8]/30">
      <header className="mb-8 flex flex-col gap-2">
        <h2
          className="text-3xl text-[#090E17] dark:text-[#DEF7F9]"
          style={{ fontFamily: "var(--heading)" }}
        >
          {title}
        </h2>
        <p className="max-w-2xl text-sm text-[#114F56] dark:text-[#92DCE2]">
          {description}
        </p>
      </header>
      <div className="flex min-h-[120px] items-center justify-center">
        {children}
      </div>
    </section>
  )
}

export const Overview: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl px-6">
      <Section
        title="AnimatedCounter"
        description="Conta de um valor inicial até o final ao entrar na viewport. Props: value, from, duration, decimals, prefix, suffix, format (pt-BR | en-US), replay."
      >
        <div
          className="grid grid-cols-3 gap-12"
          style={{ fontFamily: "var(--heading)" }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-5xl text-[#0B6377] dark:text-[#35BDC8]">
              <AnimatedCounter value={12000} suffix="+" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
              value=12000 · suffix=+
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-5xl text-[#0B6377] dark:text-[#35BDC8]">
              <AnimatedCounter value={99.9} decimals={1} suffix="%" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
              decimals=1 · suffix=%
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-4xl text-[#090E17] dark:text-[#DEF7F9]">
              <AnimatedCounter value={1450000} prefix="R$ " format="pt-BR" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
              prefix=R$ · format=pt-BR
            </span>
          </div>
        </div>
      </Section>

      <Section
        title="TextReveal"
        description="Aparição palavra-por-palavra ou letra-por-letra com fade + slide-up. Props: children, split, stagger, delay, duration, distance, as, replay."
      >
        <div
          className="flex flex-col items-center gap-8 text-center"
          style={{ fontFamily: "var(--heading)" }}
        >
          <TextReveal
            split="word"
            stagger={0.06}
            className="text-5xl text-[#090E17] dark:text-[#DEF7F9]"
          >
            Construa interfaces que importam
          </TextReveal>
          <TextReveal
            split="char"
            stagger={0.04}
            className="text-6xl text-[#0B6377] dark:text-[#35BDC8]"
          >
            Iara DS
          </TextReveal>
        </div>
      </Section>

      <Section
        title="MarqueeText"
        description="Loop horizontal infinito (seamless). Props: speed (px/s), direction (left | right), pauseOnHover."
      >
        <div className="w-full">
          <MarqueeText
            speed={40}
            className="bg-[#0B6377] py-4 font-mono text-sm uppercase tracking-wide text-white"
          >
            <span>Lançamento 2026</span>
            <span aria-hidden="true">★</span>
            <span>Acesso antecipado</span>
            <span aria-hidden="true">★</span>
            <span>Use o cupom IARA10</span>
            <span aria-hidden="true">★</span>
          </MarqueeText>
        </div>
      </Section>

    </div>
  ),
}

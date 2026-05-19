import type { Meta, StoryObj } from "@storybook/react-vite"
import { CosmicHeroSection } from "./CosmicHeroSection"

const meta = {
  title: "Design System/Sections/CosmicHeroSection",
  component: CosmicHeroSection,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "inline-radio" },
      options: ["dark", "light"],
    },
    title: { control: "text" },
    subtitle: { control: "text" },
    dragIndicator: { control: "text" },
  },
} satisfies Meta<typeof CosmicHeroSection>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default dark hero — the canonical "Welcome to Iara" composition with a
 * starry arc overhead, split title/subtitle, drag indicator, and three
 * polaroid cards (centre card emphasised).
 */
export const Dark: Story = {
  args: {
    variant: "dark",
    title: "Welcome to Iara",
    subtitle:
      "A living archive of works, voices and experiments — drift through the constellation and follow what calls you.",
    dragIndicator: "Drag to explore",
    cards: [
      {
        title: "Margem",
        username: "lara.azevedo",
        verified: true,
        gradient: "from-[#8B3D17] to-[#DD560D]",
      },
      {
        title: "Constellation No. 4",
        username: "iara.studio",
        verified: true,
        gradient: "from-[#114F56] to-[#0B363C]",
        emphasis: true,
      },
      {
        title: "Quiet Sun",
        username: "noor.kw",
        verified: false,
        gradient: "from-[#BF505C] to-[#C72211]",
      },
    ],
  },
}

/**
 * Light variant — same composition on a white canvas. Star colour shifts to
 * Iara teal at low opacity so the arc reads as ink, not glow.
 */
export const Light: Story = {
  args: {
    ...Dark.args,
    variant: "light",
  },
}

/**
 * Contemporary art gallery framing — three medium-themed cards
 * (painting / sculpture / performance) under a curator-style hero.
 */
export const ContemporanyArt: Story = {
  args: {
    variant: "dark",
    title: "Welcome to the gallery",
    subtitle:
      "Three rooms, fifteen artists, one question: what does it mean to make something now?",
    dragIndicator: "Drag to explore",
    cards: [
      {
        title: "Pintura",
        username: "atelier.norte",
        verified: true,
        gradient: "from-[#707C36] to-[#9B6C22]",
      },
      {
        title: "Escultura",
        username: "marina.objeto",
        verified: true,
        gradient: "from-[#0B6377] to-[#35BDC8]",
        emphasis: true,
      },
      {
        title: "Performance",
        username: "corpo.aberto",
        verified: false,
        gradient: "from-[#BF505C] to-[#C72211]",
      },
    ],
  },
}

/**
 * Editorial poetic framing in Portuguese — softer subtitle, cards titled
 * after literary movements rather than mediums.
 */
export const Poetico: Story = {
  args: {
    variant: "dark",
    title: "Bem-vindo ao espaço editorial",
    subtitle:
      "Um lugar para textos que pedem tempo. Arraste para encontrar o próximo poema, ensaio ou silêncio.",
    dragIndicator: "Arraste para explorar",
    cards: [
      {
        title: "Crônica das marés",
        username: "ana.lobato",
        verified: true,
        gradient: "from-[#114F56] to-[#0B363C]",
      },
      {
        title: "Carta ao Sul",
        username: "rui.peixe",
        verified: true,
        gradient: "from-[#8B3D17] to-[#DD560D]",
        emphasis: true,
      },
      {
        title: "Sete noites",
        username: "ines.cardoso",
        verified: false,
        gradient: "from-[#0B6377] to-[#35BDC8]",
      },
    ],
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"

import { ProgressGoalCard } from "@/components/dashboard/ProgressGoalCard"

const meta = {
  title: "Design System/Dashboard/ProgressGoalCard",
  component: ProgressGoalCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
    format: {
      control: "inline-radio",
      options: ["number", "brl", "usd", "percent"],
    },
    accent: { control: "color" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className="w-[460px] p-6"
        style={{
          background: ctx.args.variant === "dark" ? "#000000" : "#FFFFFF",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressGoalCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: "Meta do trimestre",
    subtitle: "Q2 · Receita por SKU",
    current: 4250,
    target: 6000,
    format: "brl",
    daysRemaining: 23,
    segments: [
      { label: "Plano Pro", value: 1200 },
      { label: "Plano Plus", value: 1800 },
      { label: "Enterprise", value: 1250 },
    ],
    accent: "#0B6377",
    variant: "light",
  },
}

export const PercentComplete: Story = {
  args: {
    title: "Cobertura de testes",
    subtitle: "Suite de unitários",
    current: 78.5,
    target: 90,
    format: "percent",
    daysRemaining: 14,
    accent: "#707C36",
    variant: "light",
  },
}

export const NumberWithUnit: Story = {
  args: {
    title: "Novos cadastros",
    subtitle: "Campanha de outono",
    current: 1840,
    target: 2500,
    unit: "leads",
    format: "number",
    daysRemaining: 9,
    segments: [
      { label: "Orgânico", value: 920 },
      { label: "Ads", value: 620 },
      { label: "Indicações", value: 300 },
    ],
    accent: "#8B3D17",
    variant: "light",
  },
}

export const NoSegments: Story = {
  args: {
    title: "Meta de assinaturas",
    subtitle: "MRR · maio",
    current: 32450,
    target: 50000,
    format: "brl",
    daysRemaining: 11,
    accent: "#9B6C22",
    variant: "light",
  },
}

export const Overachieving: Story = {
  args: {
    title: "Meta de vendas",
    subtitle: "Bateu antes do prazo",
    current: 78500,
    target: 60000,
    format: "brl",
    daysRemaining: 5,
    accent: "#707C36",
    variant: "light",
  },
}

export const Dark: Story = {
  args: {
    title: "Meta do trimestre",
    subtitle: "Q2 · Receita por SKU",
    current: 4250,
    target: 6000,
    format: "brl",
    daysRemaining: 23,
    segments: [
      { label: "Plano Pro", value: 1200 },
      { label: "Plano Plus", value: 1800 },
      { label: "Enterprise", value: 1250 },
    ],
    accent: "#35BDC8",
    variant: "dark",
  },
}

export const DarkPercent: Story = {
  args: {
    title: "Cobertura de testes",
    subtitle: "Suite de unitários",
    current: 78.5,
    target: 90,
    format: "percent",
    daysRemaining: 14,
    accent: "#DD560D",
    variant: "dark",
  },
}

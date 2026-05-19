import type { Meta, StoryObj } from "@storybook/react-vite"

import { DonutChartCard } from "@/components/dashboard/DonutChartCard"

const meta = {
  title: "Design System/Dashboard/DonutChartCard",
  component: DonutChartCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className="w-[480px] p-6"
        style={{
          background: ctx.args.variant === "dark" ? "#000000" : "#FFFFFF",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DonutChartCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: "Distribuição por categoria",
    subtitle: "Projetos ativos",
    segments: [
      { label: "Design", value: 45, color: "#0B6377" },
      { label: "Engenharia", value: 30, color: "#8B3D17" },
      { label: "Produto", value: 25, color: "#707C36" },
    ],
    total: "120",
    centerLabel: "Total",
    variant: "light",
  },
}

export const Traffic: Story = {
  args: {
    title: "Fontes de tráfego",
    subtitle: "Últimos 30 dias",
    segments: [
      { label: "Orgânico", value: 4200, color: "#0B6377" },
      { label: "Direto", value: 2800, color: "#9B6C22" },
      { label: "Social", value: 1900, color: "#BF505C" },
      { label: "Referral", value: 1100, color: "#707C36" },
    ],
    total: "10k",
    centerLabel: "Sessões",
    variant: "light",
  },
}

export const TwoSegments: Story = {
  args: {
    title: "Conversão de leads",
    segments: [
      { label: "Convertidos", value: 68, color: "#0B6377" },
      { label: "Em andamento", value: 32, color: "#DD560D" },
    ],
    total: "68%",
    centerLabel: "Conversão",
    variant: "light",
  },
}

export const FiveSegments: Story = {
  args: {
    title: "Receita por produto",
    subtitle: "Trimestre atual",
    segments: [
      { label: "Plano Pro", value: 124000, color: "#0B6377" },
      { label: "Plano Plus", value: 88000, color: "#8B3D17" },
      { label: "Plano Free+", value: 42000, color: "#9B6C22" },
      { label: "Enterprise", value: 156000, color: "#707C36" },
      { label: "Add-ons", value: 28000, color: "#BF505C" },
    ],
    total: "R$ 438k",
    centerLabel: "MRR",
    variant: "light",
  },
}

export const NoCenter: Story = {
  args: {
    title: "Status de tickets",
    segments: [
      { label: "Aberto", value: 12, color: "#DD560D" },
      { label: "Em progresso", value: 28, color: "#9B6C22" },
      { label: "Resolvido", value: 142, color: "#707C36" },
    ],
    variant: "light",
  },
}

export const Dark: Story = {
  args: {
    title: "Distribuição por categoria",
    subtitle: "Projetos ativos",
    segments: [
      { label: "Design", value: 45, color: "#35BDC8" },
      { label: "Engenharia", value: 30, color: "#DD560D" },
      { label: "Produto", value: 25, color: "#92DCE2" },
    ],
    total: "120",
    centerLabel: "Total",
    variant: "dark",
  },
}

export const DarkTraffic: Story = {
  args: {
    title: "Fontes de tráfego",
    subtitle: "Últimos 30 dias",
    segments: [
      { label: "Orgânico", value: 4200, color: "#35BDC8" },
      { label: "Direto", value: 2800, color: "#DD560D" },
      { label: "Social", value: 1900, color: "#BF505C" },
      { label: "Referral", value: 1100, color: "#92DCE2" },
    ],
    total: "10k",
    centerLabel: "Sessões",
    variant: "dark",
  },
}

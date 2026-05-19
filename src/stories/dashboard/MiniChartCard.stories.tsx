import type { Meta, StoryObj } from "@storybook/react-vite"

import { MiniChartCard } from "@/components/dashboard/MiniChartCard"

const meta = {
  title: "Design System/Dashboard/MiniChartCard",
  component: MiniChartCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
    accent: { control: "color" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className="w-[420px] p-6"
        style={{
          background: ctx.args.variant === "dark" ? "#000000" : "#FFFFFF",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MiniChartCard>

export default meta
type Story = StoryObj<typeof meta>

const weekData = [
  { label: "Seg", value: 32 },
  { label: "Ter", value: 45 },
  { label: "Qua", value: 38 },
  { label: "Qui", value: 61 },
  { label: "Sex", value: 58 },
  { label: "Sáb", value: 22 },
  { label: "Dom", value: 18 },
]

export const Default: Story = {
  args: {
    title: "Visitas por dia",
    subtitle: "Últimos 7 dias",
    total: "12,4k",
    data: weekData,
    accent: "#0B6377",
    variant: "light",
  },
}

export const Revenue: Story = {
  args: {
    title: "Receita por dia",
    subtitle: "Esta semana",
    total: "R$ 42,8k",
    data: [
      { label: "Seg", value: 4200 },
      { label: "Ter", value: 5800 },
      { label: "Qua", value: 4900 },
      { label: "Qui", value: 7200 },
      { label: "Sex", value: 8400 },
      { label: "Sáb", value: 6800 },
      { label: "Dom", value: 5500 },
    ],
    accent: "#8B3D17",
    variant: "light",
  },
}

export const TenDays: Story = {
  args: {
    title: "Pedidos",
    subtitle: "Últimos 10 dias",
    total: "1.842",
    data: [
      { label: "1", value: 145 },
      { label: "2", value: 178 },
      { label: "3", value: 162 },
      { label: "4", value: 198 },
      { label: "5", value: 215 },
      { label: "6", value: 187 },
      { label: "7", value: 224 },
      { label: "8", value: 251 },
      { label: "9", value: 198 },
      { label: "10", value: 232 },
    ],
    accent: "#707C36",
    variant: "light",
  },
}

export const NoTotal: Story = {
  args: {
    title: "Cliques por canal",
    subtitle: "Quinta-feira",
    data: weekData,
    accent: "#9B6C22",
    variant: "light",
  },
}

export const Dark: Story = {
  args: {
    title: "Visitas por dia",
    subtitle: "Últimos 7 dias",
    total: "12,4k",
    data: weekData,
    accent: "#35BDC8",
    variant: "dark",
  },
}

export const DarkRevenue: Story = {
  args: {
    title: "Receita por dia",
    subtitle: "Esta semana",
    total: "R$ 42,8k",
    data: [
      { label: "Seg", value: 4200 },
      { label: "Ter", value: 5800 },
      { label: "Qua", value: 4900 },
      { label: "Qui", value: 7200 },
      { label: "Sex", value: 8400 },
      { label: "Sáb", value: 6800 },
      { label: "Dom", value: 5500 },
    ],
    accent: "#DD560D",
    variant: "dark",
  },
}

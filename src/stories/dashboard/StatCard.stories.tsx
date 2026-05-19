import type { Meta, StoryObj } from "@storybook/react-vite"
import { DollarSign, Users, TrendingUp, ShoppingCart } from "lucide-react"

import { StatCard } from "@/components/dashboard/StatCard"

const meta = {
  title: "Design System/Dashboard/StatCard",
  component: StatCard,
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
        className="w-[340px] p-6"
        style={{
          background: ctx.args.variant === "dark" ? "#000000" : "#FFFFFF",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: "Receita mensal",
    value: "R$ 124,5k",
    change: { value: 12.4, direction: "up" },
    comparison: "vs mês anterior",
    sparkline: [12, 18, 15, 22, 19, 28, 25, 32, 30, 38],
    icon: DollarSign,
    accent: "#0B6377",
    variant: "light",
  },
}

export const Up: Story = {
  args: {
    label: "Novos usuários",
    value: "2.847",
    change: { value: 8.2, direction: "up" },
    comparison: "vs semana anterior",
    sparkline: [10, 14, 12, 18, 22, 25, 28, 31, 35, 42],
    icon: Users,
    accent: "#707C36",
    variant: "light",
  },
}

export const Down: Story = {
  args: {
    label: "Taxa de rejeição",
    value: "32,8%",
    change: { value: 4.1, direction: "down" },
    comparison: "vs últimos 30 dias",
    sparkline: [42, 39, 41, 38, 36, 33, 35, 32, 30, 28],
    icon: TrendingUp,
    accent: "#C72211",
    variant: "light",
  },
}

export const WithoutSparkline: Story = {
  args: {
    label: "Pedidos hoje",
    value: "184",
    change: { value: 22.5, direction: "up" },
    comparison: "vs ontem",
    icon: ShoppingCart,
    accent: "#8B3D17",
    variant: "light",
  },
}

export const Minimal: Story = {
  args: {
    label: "Sessões ativas",
    value: "1.249",
    accent: "#0B6377",
    variant: "light",
  },
}

export const Dark: Story = {
  args: {
    label: "Receita mensal",
    value: "R$ 124,5k",
    change: { value: 12.4, direction: "up" },
    comparison: "vs mês anterior",
    sparkline: [12, 18, 15, 22, 19, 28, 25, 32, 30, 38],
    icon: DollarSign,
    accent: "#35BDC8",
    variant: "dark",
  },
}

export const DarkDown: Story = {
  args: {
    label: "Conversão",
    value: "2,8%",
    change: { value: 1.2, direction: "down" },
    comparison: "vs trimestre anterior",
    sparkline: [38, 36, 34, 32, 30, 28, 26, 24, 22, 21],
    icon: TrendingUp,
    accent: "#DD560D",
    variant: "dark",
  },
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import { AnimatedCounter } from "./index"

const meta = {
  title: "DESIGN SYSTEM/AnimatedCounter",
  component: AnimatedCounter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    value: { control: { type: "number" } },
    from: { control: { type: "number" } },
    duration: { control: { type: "number", min: 0, step: 0.1 } },
    decimals: { control: { type: "number", min: 0, max: 4 } },
    prefix: { control: "text" },
    suffix: { control: "text" },
    format: { control: "inline-radio", options: ["pt-BR", "en-US"] },
    replay: { control: "boolean" },
  },
} satisfies Meta<typeof AnimatedCounter>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 12000,
    duration: 2,
    suffix: "+",
    className: "text-5xl text-[#0B6377] dark:text-[#35BDC8]",
  },
  render: (args) => (
    <span style={{ fontFamily: "var(--heading)" }}>
      <AnimatedCounter {...args} />
    </span>
  ),
}

export const Percentage: Story = {
  args: {
    value: 99.9,
    decimals: 1,
    duration: 2,
    suffix: "%",
    className: "text-5xl text-[#0B6377] dark:text-[#35BDC8]",
  },
  render: (args) => (
    <span style={{ fontFamily: "var(--heading)" }}>
      <AnimatedCounter {...args} />
    </span>
  ),
}

export const Currency: Story = {
  args: {
    value: 1450000,
    duration: 2.4,
    prefix: "R$ ",
    format: "pt-BR",
    className: "text-4xl text-[#090E17] dark:text-[#DEF7F9]",
  },
  render: (args) => (
    <span style={{ fontFamily: "var(--heading)" }}>
      <AnimatedCounter {...args} />
    </span>
  ),
}

export const Grid: Story = {
  args: { value: 0 },
  render: () => (
    <div
      className="grid grid-cols-3 gap-12"
      style={{ fontFamily: "var(--heading)" }}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-5xl text-[#0B6377] dark:text-[#35BDC8]">
          <AnimatedCounter value={2400} suffix="+" />
        </span>
        <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
          clientes
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-5xl text-[#0B6377] dark:text-[#35BDC8]">
          <AnimatedCounter value={99.9} decimals={1} suffix="%" />
        </span>
        <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
          uptime
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-5xl text-[#0B6377] dark:text-[#35BDC8]">
          <AnimatedCounter value={4.9} decimals={1} />
        </span>
        <span className="font-mono text-xs uppercase tracking-wide text-[#114F56] dark:text-[#92DCE2]">
          rating
        </span>
      </div>
    </div>
  ),
}

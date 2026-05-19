import type { Meta, StoryObj } from "@storybook/react-vite"
import { MarqueeText } from "./index"

const meta = {
  title: "DESIGN SYSTEM/MarqueeText",
  component: MarqueeText,
  parameters: {
    layout: "fullscreen",
    chromatic: { disableSnapshot: true },
  },
  tags: ["autodocs"],
  argTypes: {
    speed: { control: { type: "number", min: 10, max: 200 } },
    direction: { control: "inline-radio", options: ["left", "right"] },
    pauseOnHover: { control: "boolean" },
  },
} satisfies Meta<typeof MarqueeText>

export default meta
type Story = StoryObj<typeof meta>

const star = <span aria-hidden="true">★</span>

const defaultContent = (
  <>
    <span>Lançamento 2026</span>
    {star}
    <span>Acesso antecipado</span>
    {star}
    <span>Use o cupom IARA10</span>
    {star}
    <span>10% off no primeiro mês</span>
    {star}
  </>
)

export const Default: Story = {
  args: {
    speed: 40,
    direction: "left",
    className:
      "bg-[#0B6377] py-4 font-mono text-sm uppercase tracking-wide text-white",
    children: defaultContent,
  },
}

export const Reversed: Story = {
  args: {
    speed: 30,
    direction: "right",
    className:
      "bg-[#090E17] py-6 font-mono text-base uppercase tracking-wide text-[#DEF7F9]",
    children: (
      <>
        <span>Iara Design System</span>
        {star}
        <span>Open source</span>
        {star}
        <span>WCAG AAA</span>
        {star}
        <span>Built with React 19</span>
        {star}
      </>
    ),
  },
}

export const PauseOnHover: Story = {
  args: {
    speed: 60,
    direction: "left",
    pauseOnHover: true,
    className:
      "bg-[#DEF7F9] py-4 font-mono text-sm uppercase tracking-wide text-[#0B6377]",
    children: (
      <>
        <span>Passe o mouse para pausar</span>
        {star}
        <span>Hover to pause</span>
        {star}
        <span>Test interaction</span>
        {star}
      </>
    ),
  },
}

export const Large: Story = {
  args: {
    speed: 80,
    direction: "left",
    className: "bg-black py-12 text-[#35BDC8]",
    children: (
      <span className="text-7xl" style={{ fontFamily: "var(--heading)" }}>
        Iara DS — Pixels com propósito —
      </span>
    ),
  },
}

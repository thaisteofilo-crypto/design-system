import type { Meta, StoryObj } from "@storybook/react-vite"
import { TextReveal } from "./index"

const meta = {
  title: "DESIGN SYSTEM/TextReveal",
  component: TextReveal,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    split: { control: "inline-radio", options: ["word", "char"] },
    stagger: { control: { type: "number", step: 0.01 } },
    delay: { control: { type: "number", step: 0.05 } },
    duration: { control: { type: "number", step: 0.05 } },
    distance: { control: { type: "number" } },
    replay: { control: "boolean" },
  },
} satisfies Meta<typeof TextReveal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: "Construa interfaces que importam",
    split: "word",
    stagger: 0.06,
    className:
      "text-5xl text-[#090E17] dark:text-[#DEF7F9] max-w-2xl text-center",
  },
  render: (args) => (
    <div style={{ fontFamily: "var(--heading)" }}>
      <TextReveal {...args} />
    </div>
  ),
}

export const ByCharacter: Story = {
  args: {
    children: "Iara DS",
    split: "char",
    stagger: 0.04,
    className: "text-7xl text-[#0B6377] dark:text-[#35BDC8]",
  },
  render: (args) => (
    <div style={{ fontFamily: "var(--heading)" }}>
      <TextReveal {...args} />
    </div>
  ),
}

export const Paragraph: Story = {
  args: {
    children:
      "Um design system feito para times que valorizam acessibilidade, performance e identidade.",
    split: "word",
    stagger: 0.03,
    duration: 0.5,
    as: "p",
    className:
      "text-lg text-[#114F56] dark:text-[#92DCE2] max-w-xl text-center font-mono",
  },
}

export const Heading: Story = {
  args: {
    children: "Pixels com propósito",
    as: "h2",
    split: "word",
    stagger: 0.08,
    distance: 24,
    className:
      "text-6xl text-[#090E17] dark:text-[#DEF7F9]",
  },
  render: (args) => (
    <div style={{ fontFamily: "var(--heading)" }}>
      <TextReveal {...args} />
    </div>
  ),
}

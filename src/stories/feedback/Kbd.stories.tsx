import type { Meta, StoryObj } from "@storybook/react-vite"
import { Kbd } from "@/components/ui/kbd"

const meta = {
  title: "Design System/UI/Kbd",
  component: Kbd,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "radio" },
      options: ["sm", "default", "lg"],
    },
  },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: "K",
  },
}

export const WithShortcut: Story = {
  render: () => (
    <span className="inline-flex items-center gap-1 text-sm text-[#090E17] dark:text-[#DEF7F9]">
      Open command palette
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </span>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Kbd size="sm">Esc</Kbd>
      <Kbd size="default">⌘K</Kbd>
      <Kbd size="lg">Shift</Kbd>
    </div>
  ),
}

export const SpecialKeys: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Kbd>↑</Kbd>
      <Kbd>↓</Kbd>
      <Kbd>←</Kbd>
      <Kbd>→</Kbd>
      <Kbd>Tab</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  ),
}

export const Combo: Story = {
  render: () => (
    <div className="flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <span className="text-[#114F56] dark:text-[#92DCE2]">+</span>
      <Kbd>Shift</Kbd>
      <span className="text-[#114F56] dark:text-[#92DCE2]">+</span>
      <Kbd>P</Kbd>
    </div>
  ),
}

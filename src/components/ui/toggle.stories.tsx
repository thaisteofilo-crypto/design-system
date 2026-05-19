import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'

const meta: Meta<typeof Toggle> = {
  title: 'Design System/UI/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Toggle>

export const Default: Story = {
  render: () => <Toggle aria-label="Toggle bold">B</Toggle>,
}

export const WithIcon: Story = {
  render: () => (
    <Toggle aria-label="Toggle bold">
      <Bold />
    </Toggle>
  ),
}

export const Outline: Story = {
  render: () => (
    <Toggle variant="outline" aria-label="Toggle italic">
      <Italic />
    </Toggle>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Toggle bold — small">
        <Bold />
      </Toggle>
      <Toggle size="default" aria-label="Toggle bold — default">
        <Bold />
      </Toggle>
      <Toggle size="lg" aria-label="Toggle bold — large">
        <Bold />
      </Toggle>
    </div>
  ),
}

export const TextFormattingToolbar: Story = {
  render: () => (
    <div className="flex items-center gap-1 rounded-lg border p-1">
      <Toggle size="sm" aria-label="Bold">
        <Bold />
      </Toggle>
      <Toggle size="sm" aria-label="Italic">
        <Italic />
      </Toggle>
      <Toggle size="sm" aria-label="Underline">
        <Underline />
      </Toggle>
      <div className="mx-1 h-5 w-px bg-border" />
      <Toggle size="sm" aria-label="Align left">
        <AlignLeft />
      </Toggle>
      <Toggle size="sm" aria-label="Align center">
        <AlignCenter />
      </Toggle>
      <Toggle size="sm" aria-label="Align right">
        <AlignRight />
      </Toggle>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Toggle disabled aria-label="Disabled">
      <Bold />
    </Toggle>
  ),
}

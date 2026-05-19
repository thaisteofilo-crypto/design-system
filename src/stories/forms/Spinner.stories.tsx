import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from '@/components/ui/spinner'

const meta = {
  title: 'Design System/Forms/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['xs', 'sm', 'default', 'lg', 'xl'],
    },
    variant: {
      control: 'inline-radio',
      options: ['default', 'accent', 'muted', 'inverse'],
    },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="default" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
}

export const Variantes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner variant="default" size="lg" />
      <Spinner variant="accent" size="lg" />
      <Spinner variant="muted" size="lg" />
      <div className="rounded-md bg-[#090E17] p-3">
        <Spinner variant="inverse" size="lg" />
      </div>
    </div>
  ),
}

export const ComLabel: Story = {
  args: {
    label: 'Carregando...',
    size: 'lg',
  },
}

export const ComLabelMuted: Story = {
  args: {
    label: 'Salvando alterações',
    variant: 'muted',
    size: 'default',
  },
}

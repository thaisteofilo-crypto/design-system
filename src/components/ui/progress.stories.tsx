import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'

const meta: Meta<typeof Progress> = {
  title: 'Design System/UI/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 60,
    className: 'w-72',
    'aria-label': 'Progresso de carregamento',
  },
}

export const Empty: Story = {
  args: {
    value: 0,
    className: 'w-72',
    'aria-label': 'Progresso de carregamento',
  },
}

export const Full: Story = {
  args: {
    value: 100,
    className: 'w-72',
    'aria-label': 'Progresso de carregamento',
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="w-72">
      <Progress value={45} aria-label="Upload de arquivos">
        <ProgressLabel>Uploading files</ProgressLabel>
        <ProgressValue>{(_formattedValue: string | null, value: number | null) => `${value ?? 0}%`}</ProgressValue>
      </Progress>
    </div>
  ),
}

export const MultipleSteps: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      {[
        { label: 'Design', value: 100 },
        { label: 'Development', value: 72 },
        { label: 'Testing', value: 38 },
        { label: 'Deployment', value: 5 },
      ].map((item) => (
        <Progress key={item.label} value={item.value} aria-label={item.label}>
          <ProgressLabel>{item.label}</ProgressLabel>
          <ProgressValue>{(_formattedValue: string | null, value: number | null) => `${value ?? 0}%`}</ProgressValue>
        </Progress>
      ))}
    </div>
  ),
}

export const Indeterminate: Story = {
  args: {
    value: null,
    className: 'w-72',
    'aria-label': 'Carregando',
  },
}

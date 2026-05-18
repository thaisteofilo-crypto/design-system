import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from '@/components/ui/progress'

const meta = {
  title: 'Feedback/Progress',
  component: Progress,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    value: 50,
    'aria-label': 'Progresso',
  },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 50,
    'aria-label': 'Progresso',
  },
}

export const Zero: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex justify-between text-sm">
        <span id="progress-zero-label">Progresso</span>
        <span className="text-muted-foreground">0%</span>
      </div>
      <Progress value={0} aria-labelledby="progress-zero-label" />
    </div>
  ),
  args: { value: 0 },
}

export const TwentyFivePercent: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex justify-between text-sm">
        <span id="progress-25-label">Carregando...</span>
        <span className="text-muted-foreground">25%</span>
      </div>
      <Progress value={25} aria-labelledby="progress-25-label" />
    </div>
  ),
  args: { value: 25 },
}

export const FiftyPercent: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex justify-between text-sm">
        <span id="progress-50-label">Metade do caminho</span>
        <span className="text-muted-foreground">50%</span>
      </div>
      <Progress value={50} aria-labelledby="progress-50-label" />
    </div>
  ),
  args: { value: 50 },
}

export const SeventyFivePercent: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex justify-between text-sm">
        <span id="progress-75-label">Quase lá...</span>
        <span className="text-muted-foreground">75%</span>
      </div>
      <Progress value={75} aria-labelledby="progress-75-label" />
    </div>
  ),
  args: { value: 75 },
}

export const Complete: Story = {
  render: () => (
    <div className="flex flex-col gap-1 w-80">
      <div className="flex justify-between text-sm">
        <span id="progress-complete-label">Concluído!</span>
        <span className="text-muted-foreground">100%</span>
      </div>
      <Progress value={100} aria-labelledby="progress-complete-label" />
    </div>
  ),
  args: { value: 100 },
}

export const AllValues: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      {[
        { value: 0, label: 'Não iniciado' },
        { value: 25, label: 'Iniciado' },
        { value: 50, label: 'Em andamento' },
        { value: 75, label: 'Quase completo' },
        { value: 100, label: 'Concluído' },
      ].map(({ value, label }) => (
        <div key={value} className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{label}</span>
            <span>{value}%</span>
          </div>
          <Progress value={value} aria-label={label} />
        </div>
      ))}
    </div>
  ),
  args: { value: 50 },
}

export const Animated: Story = {
  render: () => {
    const [progress, setProgress] = React.useState(0)

    React.useEffect(() => {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer)
            return 100
          }
          return prev + 5
        })
      }, 200)
      return () => clearInterval(timer)
    }, [])

    return (
      <div className="flex flex-col gap-2 w-80">
        <div className="flex justify-between text-sm">
          <span id="progress-animated-label">Instalando pacotes...</span>
          <span className="text-muted-foreground">{progress}%</span>
        </div>
        <Progress value={progress} aria-labelledby="progress-animated-label" />
      </div>
    )
  },
  args: { value: 0 },
}

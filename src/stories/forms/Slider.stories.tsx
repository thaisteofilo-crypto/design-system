import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from '@/components/ui/slider'

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    'aria-label': 'Volume',
  },
}

export const WithInitialValue: Story = {
  args: {
    defaultValue: [25],
    min: 0,
    max: 100,
    'aria-label': 'Valor inicial',
  },
}

export const StepBy10: Story = {
  args: {
    defaultValue: [40],
    min: 0,
    max: 100,
    step: 10,
    'aria-label': 'Valor com passo de 10',
  },
}

export const Range: Story = {
  args: {
    defaultValue: [20, 80],
    min: 0,
    max: 100,
    'aria-label': 'Intervalo de valores',
  },
}

export const Disabled: Story = {
  args: {
    defaultValue: [60],
    disabled: true,
    'aria-label': 'Slider desabilitado',
  },
}

export const Interactive: Story = {
  render: () => {
    const [value, setValue] = React.useState([50])
    return (
      <div className="flex flex-col gap-4 w-80">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Volume</span>
          <span className="text-sm text-muted-foreground">{value[0]}%</span>
        </div>
        <Slider
          value={value}
          onValueChange={(val) => {
            if (Array.isArray(val)) {
              setValue(val as number[])
            }
          }}
          min={0}
          max={100}
          step={1}
          aria-label="Volume"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
    )
  },
}

export const InteractiveRange: Story = {
  render: () => {
    const [range, setRange] = React.useState([20, 80])
    return (
      <div className="flex flex-col gap-4 w-80">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Faixa de preço</span>
          <span className="text-sm text-muted-foreground">
            R$ {range[0]} – R$ {range[1]}
          </span>
        </div>
        <Slider
          value={range}
          onValueChange={(val) => {
            if (Array.isArray(val)) {
              setRange(val as number[])
            }
          }}
          min={0}
          max={200}
          step={5}
          aria-label="Faixa de preço"
        />
      </div>
    )
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { DatePicker } from '@/components/ui/date-picker'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Design System/Forms/DatePicker',
  component: DatePicker,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        value={date}
        onValueChange={setDate}
        placeholder="Selecione uma data"
      />
    )
  },
}

export const ComValor: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(new Date(2026, 4, 19))
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dp-pre">Data de nascimento</Label>
        <DatePicker
          id="dp-pre"
          value={date}
          onValueChange={setDate}
          locale="pt-BR"
        />
      </div>
    )
  },
}

export const EnUS: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(new Date(2026, 4, 19))
    return (
      <DatePicker
        value={date}
        onValueChange={setDate}
        placeholder="Pick a date"
        locale="en-US"
      />
    )
  },
}

export const ComMinMax: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null)
    const today = new Date()
    const min = new Date(today.getFullYear(), today.getMonth(), 1)
    const max = new Date(today.getFullYear(), today.getMonth() + 1, 15)
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dp-bounds">Data no mês corrente</Label>
        <DatePicker
          id="dp-bounds"
          value={date}
          onValueChange={setDate}
          minDate={min}
          maxDate={max}
          placeholder="Apenas dentro do intervalo"
        />
      </div>
    )
  },
}

export const SemFinsDeSemana: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <DatePicker
        value={date}
        onValueChange={setDate}
        disabledDate={(d) => d.getDay() === 0 || d.getDay() === 6}
        placeholder="Apenas dias úteis"
      />
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <DatePicker
      disabled
      value={new Date(2026, 4, 19)}
      placeholder="Selecione uma data"
    />
  ),
}

export const Erro: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null)
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dp-err">Data (obrigatório)</Label>
        <DatePicker
          id="dp-err"
          value={date}
          onValueChange={setDate}
          aria-invalid={true}
          placeholder="Selecione uma data"
        />
        <p className="text-xs text-[#C72211]">Data é obrigatória.</p>
      </div>
    )
  },
}

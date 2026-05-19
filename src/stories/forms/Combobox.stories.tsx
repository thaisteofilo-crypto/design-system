import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Combobox } from '@/components/ui/combobox'
import { Label } from '@/components/ui/label'

const FRUITS = [
  { label: 'Banana', value: 'banana' },
  { label: 'Maçã', value: 'maca' },
  { label: 'Manga', value: 'manga' },
  { label: 'Abacaxi', value: 'abacaxi' },
  { label: 'Goiaba', value: 'goiaba' },
  { label: 'Acerola', value: 'acerola' },
  { label: 'Caju', value: 'caju' },
  { label: 'Maracujá', value: 'maracuja' },
  { label: 'Cupuaçu', value: 'cupuacu' },
]

const meta: Meta<typeof Combobox> = {
  title: 'Design System/Forms/Combobox',
  component: Combobox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    options: FRUITS,
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Combobox>

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>()
    return (
      <Combobox
        options={FRUITS}
        value={value}
        onValueChange={setValue}
        placeholder="Selecione uma fruta..."
        searchPlaceholder="Buscar fruta..."
        emptyMessage="Nenhuma fruta encontrada."
      />
    )
  },
}

export const ComValor: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>('maracuja')
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="fruit-pre">Fruta favorita</Label>
        <Combobox
          id="fruit-pre"
          options={FRUITS}
          value={value}
          onValueChange={setValue}
          placeholder="Selecione uma fruta..."
        />
      </div>
    )
  },
}

export const ComItemDesabilitado: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>()
    const options = FRUITS.map((opt) =>
      opt.value === 'caju' || opt.value === 'cupuacu'
        ? { ...opt, disabled: true }
        : opt
    )
    return (
      <Combobox
        options={options}
        value={value}
        onValueChange={setValue}
        placeholder="Caju e Cupuaçu indisponíveis"
      />
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <Combobox
      options={FRUITS}
      disabled
      value="banana"
      placeholder="Selecione uma fruta..."
    />
  ),
}

export const Erro: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>()
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="fruit-err">Fruta (obrigatório)</Label>
        <Combobox
          id="fruit-err"
          options={FRUITS}
          value={value}
          onValueChange={setValue}
          aria-invalid={true}
          placeholder="Selecione uma fruta..."
        />
        <p className="text-xs text-[#C72211]">Este campo é obrigatório.</p>
      </div>
    )
  },
}

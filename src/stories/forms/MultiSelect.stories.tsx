import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { MultiSelect } from '@/components/ui/multi-select'
import { Label } from '@/components/ui/label'

const TAGS = [
  { label: 'Design', value: 'design' },
  { label: 'Engenharia', value: 'engenharia' },
  { label: 'Produto', value: 'produto' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Vendas', value: 'vendas' },
  { label: 'Suporte', value: 'suporte' },
  { label: 'Operações', value: 'operacoes' },
  { label: 'Financeiro', value: 'financeiro' },
  { label: 'Jurídico', value: 'juridico' },
]

const meta: Meta<typeof MultiSelect> = {
  title: 'Design System/Forms/MultiSelect',
  component: MultiSelect,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    options: TAGS,
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof MultiSelect>

export const Default: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>([])
    return (
      <MultiSelect
        options={TAGS}
        values={values}
        onValuesChange={setValues}
        placeholder="Selecione áreas..."
        searchPlaceholder="Buscar área..."
      />
    )
  },
}

export const ComSelecoes: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>([
      'design',
      'produto',
    ])
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ms-tags">Áreas de interesse</Label>
        <MultiSelect
          id="ms-tags"
          options={TAGS}
          values={values}
          onValuesChange={setValues}
          placeholder="Selecione áreas..."
        />
      </div>
    )
  },
}

export const MuitasSelecoes: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>([
      'design',
      'engenharia',
      'produto',
      'marketing',
      'vendas',
    ])
    return (
      <MultiSelect
        options={TAGS}
        values={values}
        onValuesChange={setValues}
        maxVisibleChips={3}
        placeholder="Selecione áreas..."
      />
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <MultiSelect
      options={TAGS}
      values={['design']}
      disabled
      placeholder="Selecione áreas..."
    />
  ),
}

export const Erro: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>([])
    return (
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="ms-err">Áreas (obrigatório)</Label>
        <MultiSelect
          id="ms-err"
          options={TAGS}
          values={values}
          onValuesChange={setValues}
          aria-invalid={true}
          placeholder="Selecione ao menos uma área..."
        />
        <p className="text-xs text-[#C72211]">Selecione ao menos uma área.</p>
      </div>
    )
  },
}

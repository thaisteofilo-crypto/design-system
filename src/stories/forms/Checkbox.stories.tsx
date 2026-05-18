import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="default" />
      <Label htmlFor="default">Aceitar termos e condições</Label>
    </div>
  ),
}

export const Checked: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="checked" defaultChecked />
      <Label htmlFor="checked">Opção selecionada</Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-unchecked" disabled />
        <Label htmlFor="disabled-unchecked" className="opacity-50">
          Desabilitado (desmarcado)
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="opacity-50">
          Desabilitado (marcado)
        </Label>
      </div>
    </div>
  ),
}

export const MultipleOptions: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">Selecione suas preferências:</p>
      {['Newsletter semanal', 'Alertas de novidades', 'Resumo mensal', 'Notificações push'].map(
        (label, i) => (
          <div key={i} className="flex items-center gap-2">
            <Checkbox id={`option-${i}`} defaultChecked={i === 0} />
            <Label htmlFor={`option-${i}`}>{label}</Label>
          </div>
        ),
      )}
    </div>
  ),
}

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false)
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Checkbox
            id="interactive"
            checked={checked}
            onCheckedChange={(val) => setChecked(Boolean(val))}
          />
          <Label htmlFor="interactive">
            Estado: {checked ? 'marcado' : 'desmarcado'}
          </Label>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChecked(true)}
            className="rounded border px-2 py-1 text-xs hover:bg-muted transition-colors"
          >
            Marcar
          </button>
          <button
            onClick={() => setChecked(false)}
            className="rounded border px-2 py-1 text-xs hover:bg-muted transition-colors"
          >
            Desmarcar
          </button>
        </div>
      </div>
    )
  },
}

export const SelectAll: Story = {
  render: () => {
    const items = ['Relatório mensal', 'Relatório semanal', 'Relatório diário']
    const [selected, setSelected] = React.useState<boolean[]>([false, false, false])

    const allChecked = selected.every(Boolean)

    const toggleAll = (val: boolean | 'indeterminate') => {
      setSelected(selected.map(() => Boolean(val)))
    }

    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 border-b pb-2">
          <Checkbox
            id="select-all"
            checked={allChecked}
            onCheckedChange={toggleAll}
          />
          <Label htmlFor="select-all" className="font-semibold">
            Selecionar todos
          </Label>
        </div>
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 pl-2">
            <Checkbox
              id={`item-${i}`}
              checked={selected[i]}
              onCheckedChange={(val) => {
                const next = [...selected]
                next[i] = Boolean(val)
                setSelected(next)
              }}
            />
            <Label htmlFor={`item-${i}`}>{item}</Label>
          </div>
        ))}
      </div>
    )
  },
}

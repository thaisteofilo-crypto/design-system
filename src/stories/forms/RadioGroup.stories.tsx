import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-1" id="r1" />
        <Label htmlFor="r1">Opção 1</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-2" id="r2" />
        <Label htmlFor="r2">Opção 2</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-3" id="r3" />
        <Label htmlFor="r3">Opção 3</Label>
      </div>
    </RadioGroup>
  ),
}

export const PaymentMethod: Story = {
  render: () => (
    <RadioGroup defaultValue="card">
      <p className="text-sm font-medium mb-2">Forma de pagamento</p>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="card" id="card" />
        <Label htmlFor="card">Cartão de crédito</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="pix" id="pix" />
        <Label htmlFor="pix">Pix</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="boleto" id="boleto" />
        <Label htmlFor="boleto">Boleto bancário</Label>
      </div>
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="sm" className="flex gap-4">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="sm" id="size-sm" />
        <Label htmlFor="size-sm">P</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="md" id="size-md" />
        <Label htmlFor="size-md">M</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="lg" id="size-lg" />
        <Label htmlFor="size-lg">G</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="xl" id="size-xl" />
        <Label htmlFor="size-xl">GG</Label>
      </div>
    </RadioGroup>
  ),
}

export const WithDisabledItem: Story = {
  render: () => (
    <RadioGroup defaultValue="starter">
      <p className="text-sm font-medium mb-2">Escolha seu plano</p>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="starter" id="plan-starter" />
        <Label htmlFor="plan-starter">Starter — Grátis</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="pro" id="plan-pro" />
        <Label htmlFor="plan-pro">Pro — R$ 49/mês</Label>
      </div>
      <div className="flex items-center gap-2 opacity-50">
        <RadioGroupItem value="enterprise" id="plan-enterprise" disabled />
        <Label htmlFor="plan-enterprise">Enterprise — Em breve</Label>
      </div>
    </RadioGroup>
  ),
}

export const Interactive: Story = {
  render: () => {
    const [selected, setSelected] = React.useState('option-1')
    return (
      <div className="flex flex-col gap-4">
        <RadioGroup value={selected} onValueChange={setSelected}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option-1" id="ri1" />
            <Label htmlFor="ri1">Opção A</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option-2" id="ri2" />
            <Label htmlFor="ri2">Opção B</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="option-3" id="ri3" />
            <Label htmlFor="ri3">Opção C</Label>
          </div>
        </RadioGroup>
        <p className="text-sm text-muted-foreground">
          Selecionado: <strong>{selected}</strong>
        </p>
      </div>
    )
  },
}

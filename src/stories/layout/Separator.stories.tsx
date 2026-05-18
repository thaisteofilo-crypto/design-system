import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from '@/components/ui/separator'

const meta = {
  title: 'Layout/Separator',
  component: Separator,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <div>
        <h4 className="text-sm font-medium">Seção A</h4>
        <p className="text-sm text-muted-foreground">Conteúdo da primeira seção.</p>
      </div>
      <Separator />
      <div>
        <h4 className="text-sm font-medium">Seção B</h4>
        <p className="text-sm text-muted-foreground">Conteúdo da segunda seção.</p>
      </div>
      <Separator />
      <div>
        <h4 className="text-sm font-medium">Seção C</h4>
        <p className="text-sm text-muted-foreground">Conteúdo da terceira seção.</p>
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center gap-4 h-8">
      <span className="text-sm">Início</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Sobre</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Projetos</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Contato</span>
    </div>
  ),
}

export const InCard: Story = {
  render: () => (
    <div className="w-72 rounded-lg border p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Subtotal</span>
        <span className="text-sm">R$ 89,90</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Frete</span>
        <span className="text-sm text-green-600">Grátis</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Desconto</span>
        <span className="text-sm text-red-500">- R$ 10,00</span>
      </div>
      <Separator />
      <div className="flex justify-between items-center">
        <span className="font-semibold">Total</span>
        <span className="font-semibold text-lg">R$ 79,90</span>
      </div>
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <p className="text-sm text-muted-foreground">Faça login com sua conta</p>
      <div className="relative">
        <Separator />
        <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-xs text-muted-foreground">
          ou
        </span>
      </div>
      <p className="text-sm text-muted-foreground text-center">
        Continue com Google ou Facebook
      </p>
    </div>
  ),
}

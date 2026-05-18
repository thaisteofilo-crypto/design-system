import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Overlays/Sheet',
  component: Sheet,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Right: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Abrir Sheet (direita)
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Configurações</SheetTitle>
          <SheetDescription>
            Ajuste suas preferências de conta. Clique em salvar quando terminar.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4 py-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-name">Nome</Label>
            <Input id="sheet-name" defaultValue="Maria Silva" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-email">E-mail</Label>
            <Input id="sheet-email" defaultValue="maria@exemplo.com" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-phone">Telefone</Label>
            <Input id="sheet-phone" placeholder="+55 (11) 99999-0000" />
          </div>
        </div>
        <SheetFooter>
          <Button className="w-full">Salvar alterações</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const Bottom: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Abrir Sheet (baixo)
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Compartilhar</SheetTitle>
          <SheetDescription>
            Escolha como deseja compartilhar este conteúdo.
          </SheetDescription>
        </SheetHeader>
        <div className="grid grid-cols-4 gap-4 px-4 py-4">
          {['WhatsApp', 'Telegram', 'E-mail', 'Copiar link'].map((option) => (
            <button
              key={option}
              className="flex flex-col items-center gap-2 rounded-lg p-3 hover:bg-muted transition-colors"
            >
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-lg">
                {option[0]}
              </div>
              <span className="text-xs text-muted-foreground">{option}</span>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  ),
}

export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Abrir Sheet (esquerda)
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu de navegação</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 py-2">
          {['Início', 'Sobre', 'Serviços', 'Portfólio', 'Contato'].map((item) => (
            <button
              key={item}
              className="flex items-center rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors text-left"
            >
              {item}
            </button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  ),
}

export const Top: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Abrir Sheet (topo)
      </SheetTrigger>
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>Busca global</SheetTitle>
          <SheetDescription>Pesquise por qualquer conteúdo do sistema</SheetDescription>
        </SheetHeader>
        <div className="px-4 py-2">
          <Input placeholder="Pesquisar..." className="w-full" />
        </div>
      </SheetContent>
    </Sheet>
  ),
}

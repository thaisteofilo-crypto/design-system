import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Abrir Popover
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Informações</PopoverTitle>
          <PopoverDescription>
            Este é o conteúdo do popover. Ele pode exibir qualquer informação
            contextual útil ao usuário.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Configurar dimensões
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensões</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="width">Largura</Label>
            <Input id="width" defaultValue="100%" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="height">Altura</Label>
            <Input id="height" defaultValue="auto" />
          </div>
          <Button size="sm">Aplicar</Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const SideTop: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Popover (topo)
      </PopoverTrigger>
      <PopoverContent side="top">
        <PopoverHeader>
          <PopoverTitle>Posição: topo</PopoverTitle>
          <PopoverDescription>
            Este popover aparece acima do elemento de ativação.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const SideRight: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Popover (direita)
      </PopoverTrigger>
      <PopoverContent side="right">
        <PopoverHeader>
          <PopoverTitle>Posição: direita</PopoverTitle>
          <PopoverDescription>
            Este popover aparece à direita do elemento de ativação.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const WithLinks: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon" />}>
        ?
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Precisa de ajuda?</PopoverTitle>
          <PopoverDescription>
            Consulte nossa documentação ou entre em contato com o suporte.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-1 pt-1">
          <button className="text-left text-sm text-primary hover:underline">
            Ver documentação
          </button>
          <button className="text-left text-sm text-primary hover:underline">
            Tutoriais em vídeo
          </button>
          <button className="text-left text-sm text-primary hover:underline">
            Falar com suporte
          </button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

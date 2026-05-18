import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { Info, Copy, Trash2, Edit, Share2 } from 'lucide-react'

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>
        Passe o mouse aqui
      </TooltipTrigger>
      <TooltipContent>
        Este é o conteúdo do tooltip
      </TooltipContent>
    </Tooltip>
  ),
}

export const OnIcon: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
        <Info className="h-4 w-4" />
        <span className="sr-only">Informação</span>
      </TooltipTrigger>
      <TooltipContent>
        Clique para mais informações
      </TooltipContent>
    </Tooltip>
  ),
}

export const SidePositions: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8 p-12">
      <div />
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-full" />}>
          Topo
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip no topo</TooltipContent>
      </Tooltip>
      <div />

      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-full" />}>
          Esquerda
        </TooltipTrigger>
        <TooltipContent side="left">Tooltip à esquerda</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-full" />}>
          Direita
        </TooltipTrigger>
        <TooltipContent side="right">Tooltip à direita</TooltipContent>
      </Tooltip>

      <div />
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-full" />}>
          Baixo
        </TooltipTrigger>
        <TooltipContent side="bottom">Tooltip abaixo</TooltipContent>
      </Tooltip>
      <div />
    </div>
  ),
}

export const ActionBar: Story = {
  render: () => (
    <div className="flex gap-1">
      {[
        { icon: <Edit className="h-4 w-4" />, label: 'Editar' },
        { icon: <Copy className="h-4 w-4" />, label: 'Copiar' },
        { icon: <Share2 className="h-4 w-4" />, label: 'Compartilhar' },
        { icon: <Trash2 className="h-4 w-4" />, label: 'Excluir' },
      ].map(({ icon, label }) => (
        <Tooltip key={label}>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={label === 'Excluir' ? 'text-destructive hover:text-destructive' : ''}
              />
            }
          >
            {icon}
            <span className="sr-only">{label}</span>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

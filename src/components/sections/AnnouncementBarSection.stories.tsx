import type { Meta, StoryObj } from '@storybook/react-vite'
import { Megaphone, PartyPopper, AlertCircle } from 'lucide-react'
import { AnnouncementBarSection } from './AnnouncementBarSection'

const meta = {
  title: 'Design System/Sections/AnnouncementBarSection',
  component: AnnouncementBarSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark', 'brand'] },
    dismissible: { control: 'boolean' },
  },
} satisfies Meta<typeof AnnouncementBarSection>

export default meta
type Story = StoryObj<typeof meta>

export const Brand: Story = {
  args: {
    highlight: 'Novo',
    message: 'Lançamos 5 seções novas no design system.',
    link: { label: 'Ver detalhes', href: '#' },
    variant: 'brand',
    dismissible: true,
  },
}

export const Light: Story = {
  args: {
    highlight: 'Atualização',
    message: 'A nova versão 3.0 já está disponível com melhorias de acessibilidade.',
    link: { label: 'Ler changelog', href: '#' },
    variant: 'light',
    dismissible: true,
  },
}

export const Dark: Story = {
  args: {
    highlight: 'Evento',
    message: 'Workshop ao vivo sobre design tokens em 15/06 às 19h.',
    link: { label: 'Inscrever-se', href: '#' },
    icon: PartyPopper,
    variant: 'dark',
    dismissible: true,
  },
}

export const NoHighlight: Story = {
  name: 'Brand — sem highlight',
  args: {
    message: 'O design system agora suporta WCAG AAA em todos os componentes.',
    link: { label: 'Saiba mais', href: '#' },
    variant: 'brand',
    dismissible: false,
  },
}

export const NoLink: Story = {
  name: 'Light — só mensagem (sem link)',
  args: {
    highlight: 'Manutenção',
    message: 'Sistema fora do ar de 02h às 04h (BRT) para atualizações.',
    icon: AlertCircle,
    variant: 'light',
    dismissible: true,
  },
}

export const Persistent: Story = {
  name: 'Brand — não dispensável',
  args: {
    highlight: 'Beta',
    message: 'Você está usando uma versão de pré-lançamento.',
    icon: Megaphone,
    variant: 'brand',
    dismissible: false,
  },
}

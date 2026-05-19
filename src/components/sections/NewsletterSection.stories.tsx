import type { Meta, StoryObj } from '@storybook/react-vite'
import { NewsletterSection } from './NewsletterSection'

const meta = {
  title: 'Design System/Sections/NewsletterSection',
  component: NewsletterSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark'] },
    align: { control: 'select', options: ['center', 'left'] },
  },
} satisfies Meta<typeof NewsletterSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultPerks = [
  'Uma edição por semana',
  'Sem spam, cancele quando quiser',
  'Conteúdo exclusivo para assinantes',
]

export const Light: Story = {
  args: {
    badge: 'Newsletter',
    title: 'Receba novidades direto na sua caixa',
    subtitle:
      'Insights semanais sobre design systems, acessibilidade e práticas de produto.',
    placeholder: 'voce@empresa.com',
    ctaLabel: 'Quero receber',
    perks: defaultPerks,
    variant: 'light',
    align: 'center',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Newsletter',
    title: 'Receba novidades direto na sua caixa',
    subtitle:
      'Insights semanais sobre design systems, acessibilidade e práticas de produto.',
    placeholder: 'voce@empresa.com',
    ctaLabel: 'Quero receber',
    perks: defaultPerks,
    variant: 'dark',
    align: 'center',
  },
}

export const LightLeft: Story = {
  name: 'Light — alinhado à esquerda',
  args: {
    badge: 'Atualizações',
    title: 'Acompanhe o roadmap do design system',
    subtitle: 'Novos componentes, padrões de acessibilidade e quebras de versão.',
    placeholder: 'voce@empresa.com',
    ctaLabel: 'Inscrever',
    perks: ['Mensal', 'Mudanças críticas em destaque'],
    variant: 'light',
    align: 'left',
  },
}

export const DarkLeft: Story = {
  name: 'Dark — alinhado à esquerda',
  args: {
    badge: 'Atualizações',
    title: 'Acompanhe o roadmap do design system',
    subtitle: 'Novos componentes, padrões de acessibilidade e quebras de versão.',
    placeholder: 'voce@empresa.com',
    ctaLabel: 'Inscrever',
    perks: ['Mensal', 'Mudanças críticas em destaque'],
    variant: 'dark',
    align: 'left',
  },
}

export const Minimal: Story = {
  name: 'Light — minimal (sem badge, sem perks)',
  args: {
    title: 'Fique por dentro',
    subtitle: 'Resumo mensal direto no seu e-mail.',
    ctaLabel: 'Assinar',
    variant: 'light',
    align: 'center',
  },
}

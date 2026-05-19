import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimelineSection } from './TimelineSection'

const meta = {
  title: 'Design System/Sections/TimelineSection',
  component: TimelineSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof TimelineSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultEvents = [
  {
    date: 'Jan 2023',
    title: 'Fundação do projeto',
    description:
      'Primeiros componentes criados: Button, Badge e Card. Tokens de cor definidos com base na paleta da marca.',
  },
  {
    date: 'Mar 2023',
    title: 'Sistema de tipografia',
    description:
      'Instrument Serif e Instrument Sans integrados. Escala tipográfica documentada no Storybook.',
  },
  {
    date: 'Jun 2023',
    title: 'Componentes de formulário',
    description:
      'Input, Textarea, Select, Checkbox, Switch e RadioGroup com acessibilidade WCAG AAA.',
  },
  {
    date: 'Set 2023',
    title: 'Seções de landing page',
    description:
      'HeroSection, FeatureSection, StatsSection e PricingSection disponíveis com variantes light e dark.',
  },
  {
    date: 'Dez 2023',
    title: 'Dark mode completo',
    description:
      'Suporte total a dark mode via tokens CSS. Contraste verificado em todos os componentes.',
  },
  {
    date: 'Mar 2024',
    title: 'Publicação como biblioteca',
    description:
      'Pacote configurado para instalação via npm. Exports tipados e tree-shaking habilitado.',
  },
]

export const Light: Story = {
  args: {
    badge: 'Jornada',
    title: 'Nossa linha do tempo',
    description:
      'Cada marco representa uma etapa da construção do design system — do primeiro token à biblioteca publicada.',
    link: { label: 'Ver changelog completo', href: '#' },
    events: defaultEvents,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Jornada',
    title: 'Nossa linha do tempo',
    description:
      'Cada marco representa uma etapa da construção do design system — do primeiro token à biblioteca publicada.',
    link: { label: 'Ver changelog completo', href: '#' },
    events: defaultEvents,
    variant: 'dark',
  },
}

export const NoBadgeNoLink: Story = {
  args: {
    title: 'Evolução do produto',
    description: 'Acompanhe as principais entregas desde o início do projeto.',
    events: defaultEvents,
    variant: 'light',
  },
}

export const Minimal: Story = {
  args: {
    badge: 'Histórico',
    title: 'Marcos recentes',
    events: defaultEvents.map(({ date, title }) => ({ date, title })),
    variant: 'dark',
  },
}

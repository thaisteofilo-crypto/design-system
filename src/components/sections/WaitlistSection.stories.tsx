import type { Meta, StoryObj } from '@storybook/react-vite'
import { WaitlistSection } from './WaitlistSection'

const meta = {
  title: 'Design System/Sections/WaitlistSection',
  component: WaitlistSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof WaitlistSection>

export default meta
type Story = StoryObj<typeof meta>

const avatars = [
  { initials: 'MS' },
  { initials: 'JP' },
  { initials: 'AR' },
  { initials: 'LC' },
  { initials: 'TF' },
]

const perks = [
  'Acesso antecipado',
  '50% de desconto vitalício',
  'Sem cartão de crédito',
]

export const Light: Story = {
  args: {
    badge: 'Em breve',
    title: 'Junte-se à lista de espera do',
    highlight: 'Iara 2.0',
    subtitle: 'Seja um dos primeiros a usar a próxima geração do nosso design system — com novos componentes, themer visual e geração de paletas por IA.',
    perks,
    signupCount: 1247,
    avatars,
    launchDate: 'Junho de 2026',
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Acesso antecipado',
    title: 'O futuro do design começa',
    highlight: 'aqui',
    subtitle: 'Entre na lista e seja o primeiro a saber quando lançarmos.',
    perks,
    signupCount: 1247,
    avatars,
    launchDate: 'Junho de 2026',
    variant: 'dark',
  },
}

export const Teal: Story = {
  args: {
    badge: 'Lista de espera',
    title: 'Reserve seu lugar na',
    highlight: 'beta privada',
    subtitle: 'Acesso limitado a 500 contas. Quem entra primeiro, sai primeiro.',
    perks: ['Suporte 1:1', 'Onboarding personalizado', 'Roadmap influence'],
    signupCount: 348,
    avatars: avatars.slice(0, 4),
    launchDate: 'Q3 2026',
    variant: 'teal',
  },
}

export const Minimal: Story = {
  args: {
    title: 'Receba primeiro',
    subtitle: 'Entre na lista de espera.',
    variant: 'light',
  },
}

export const SemContador: Story = {
  args: {
    badge: 'Pré-lançamento',
    title: 'Estamos quase lá',
    highlight: '✨',
    subtitle: 'Cadastre seu e-mail para receber novidades exclusivas do lançamento.',
    perks,
    launchDate: 'Setembro de 2026',
    variant: 'dark',
  },
}

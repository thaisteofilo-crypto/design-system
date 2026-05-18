import type { Meta, StoryObj } from '@storybook/react-vite'
import { PricingSection } from './PricingSection'

const meta = {
  title: 'Design System/Sections/PricingSection',
  component: PricingSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof PricingSection>

export default meta
type Story = StoryObj<typeof meta>

const threePlans = [
  {
    name: 'Gratuito',
    price: 'R$0',
    period: '/mês',
    description: 'Para projetos pessoais e prototipagem.',
    features: [
      'Até 3 projetos',
      '5 GB de armazenamento',
      'Deploy automático',
      'Domínio gratuito incluso',
      'Suporte via comunidade',
    ],
    cta: 'Criar conta grátis',
  },
  {
    name: 'Pro',
    price: 'R$149',
    period: '/mês',
    description: 'Para times que precisam de escala e suporte dedicado.',
    features: [
      'Projetos ilimitados',
      '100 GB de armazenamento',
      'Deploy com preview automático',
      'Domínios customizados',
      'Suporte prioritário 24/7',
      'Analytics avançado',
      'Integrações via API',
    ],
    cta: 'Começar 14 dias grátis',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Sob consulta',
    description: 'Para organizações com requisitos avançados de compliance.',
    features: [
      'Tudo do plano Pro',
      'SLA de 99.99%',
      'SSO / SAML',
      'Audit logs',
      'Suporte dedicado',
      'Onboarding personalizado',
    ],
    cta: 'Falar com vendas',
  },
]

const twoPlans = [
  {
    name: 'Starter',
    price: 'R$79',
    period: '/mês',
    description: 'Ideal para freelancers e pequenas equipes.',
    features: [
      'Até 10 projetos',
      '20 GB de armazenamento',
      'Deploy automático',
      'Domínios customizados',
      'Suporte via email',
    ],
    cta: 'Começar agora',
  },
  {
    name: 'Business',
    price: 'R$349',
    period: '/mês',
    description: 'Para times em crescimento com alta demanda.',
    features: [
      'Projetos ilimitados',
      '500 GB de armazenamento',
      'Preview deployments',
      'CI/CD avançado',
      'Suporte 24/7',
      'SSO incluso',
      'Relatórios de uso',
    ],
    cta: 'Assinar Business',
    featured: true,
  },
]

export const ThreePlansLight: Story = {
  args: {
    badge: 'Preços',
    title: 'Comece grátis, escale quando precisar',
    subtitle: 'Sem surpresas na fatura. Cancele a qualquer momento.',
    plans: threePlans,
    variant: 'light',
  },
}

export const ThreePlansDark: Story = {
  args: {
    badge: 'Preços',
    title: 'Investimento que se paga',
    subtitle: 'Reduza seu custo de infraestrutura em até 40% no primeiro mês.',
    plans: threePlans,
    variant: 'dark',
  },
}

export const TwoPlansLight: Story = {
  args: {
    badge: 'Planos',
    title: 'Escolha o plano ideal',
    plans: twoPlans,
    variant: 'light',
  },
}

export const TwoPlansDark: Story = {
  args: {
    badge: 'Planos',
    title: 'Escolha o plano ideal',
    plans: twoPlans,
    variant: 'dark',
  },
}

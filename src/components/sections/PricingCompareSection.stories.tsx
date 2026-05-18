import type { Meta, StoryObj } from '@storybook/react-vite'
import { PricingCompareSection } from './PricingCompareSection'

const meta = {
  title: 'Design System/Sections/PricingCompareSection',
  component: PricingCompareSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof PricingCompareSection>

export default meta
type Story = StoryObj<typeof meta>

const plans = [
  {
    name: 'Gratuito',
    price: 'R$0',
    period: '/mês',
    cta: 'Criar conta grátis',
  },
  {
    name: 'Pro',
    price: 'R$149',
    period: '/mês',
    featured: true,
    cta: 'Começar 14 dias grátis',
  },
  {
    name: 'Enterprise',
    price: 'Sob consulta',
    cta: 'Falar com vendas',
  },
]

const groups = [
  {
    category: 'Projetos & Armazenamento',
    rows: [
      { label: 'Número de projetos',       values: ['Até 3',      'Ilimitados',   'Ilimitados']   },
      { label: 'Armazenamento',            values: ['5 GB',       '100 GB',       '1 TB+']        },
      { label: 'Membros por workspace',    values: ['1',          'Até 20',       'Ilimitados']   },
      { label: 'Ambientes por projeto',    values: ['1',          'Até 5',        'Ilimitados']   },
    ],
  },
  {
    category: 'Deploy & CI/CD',
    rows: [
      { label: 'Deploy automático',        values: [true,         true,           true]           },
      { label: 'Preview deployments',      values: [false,        true,           true]           },
      { label: 'Rollback instantâneo',     values: [false,        true,           true]           },
      { label: 'CI/CD avançado',           values: [false,        true,           true]           },
      { label: 'Domínios customizados',    values: [false,        true,           true]           },
      { label: 'Edge functions',           values: [false,        true,           true]           },
    ],
  },
  {
    category: 'Segurança & Compliance',
    rows: [
      { label: 'SSL / HTTPS automático',   values: [true,         true,           true]           },
      { label: 'Autenticação em dois fatores', values: [false,    true,           true]           },
      { label: 'SSO / SAML',              values: [false,        false,          true]           },
      { label: 'Audit logs',              values: [false,        false,          true]           },
      { label: 'SLA garantido',           values: [false,        '99.9%',        '99.99%']       },
      { label: 'LGPD / GDPR compliant',   values: [false,        true,           true]           },
    ],
  },
  {
    category: 'Suporte',
    rows: [
      { label: 'Suporte via comunidade',  values: [true,         true,           true]           },
      { label: 'Suporte por email',       values: [false,        true,           true]           },
      { label: 'Suporte prioritário 24/7', values: [false,       true,           true]           },
      { label: 'Gerente de sucesso',      values: [false,        false,          true]           },
      { label: 'Onboarding personalizado', values: [false,       false,          true]           },
    ],
  },
]

export const Light: Story = {
  args: {
    badge: 'Comparativo de planos',
    title: 'Escolha o plano certo para seu time',
    subtitle:
      'Todos os planos incluem SSL gratuito, backups diários e acesso à nossa API. Sem custos ocultos.',
    plans,
    groups,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Comparativo de planos',
    title: 'Escolha o plano certo para seu time',
    subtitle:
      'Todos os planos incluem SSL gratuito, backups diários e acesso à nossa API. Sem custos ocultos.',
    plans,
    groups,
    variant: 'dark',
  },
}

export const TwoPlansLight: Story = {
  name: 'Dois planos — Light',
  args: {
    badge: 'Preços',
    title: 'Simples e transparente',
    plans: [
      {
        name: 'Starter',
        price: 'R$79',
        period: '/mês',
        cta: 'Começar agora',
      },
      {
        name: 'Business',
        price: 'R$349',
        period: '/mês',
        featured: true,
        cta: 'Assinar Business',
      },
    ],
    groups: [
      {
        category: 'Recursos',
        rows: [
          { label: 'Projetos',              values: ['Até 10',     'Ilimitados']  },
          { label: 'Armazenamento',         values: ['20 GB',      '500 GB']      },
          { label: 'Membros',               values: ['Até 5',      'Ilimitados']  },
          { label: 'Preview deployments',   values: [false,        true]          },
          { label: 'SSO incluso',           values: [false,        true]          },
          { label: 'Relatórios de uso',     values: [false,        true]          },
        ],
      },
      {
        category: 'Suporte',
        rows: [
          { label: 'Suporte via email',     values: [true,         true]          },
          { label: 'Suporte 24/7',          values: [false,        true]          },
        ],
      },
    ],
    variant: 'light',
  },
}

export const TwoPlansDark: Story = {
  name: 'Dois planos — Dark',
  args: {
    ...TwoPlansLight.args,
    variant: 'dark',
  },
}

export const WithoutHeaderLight: Story = {
  name: 'Sem header — Light',
  args: {
    plans,
    groups: groups.slice(0, 2),
    variant: 'light',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Zap,
  Shield,
  BarChart2,
  Layers,
  Globe,
  Lock,
  Code2,
  Cpu,
} from 'lucide-react'
import { FeatureSection } from './FeatureSection'

const meta = {
  title: 'Design System/Sections/FeatureSection',
  component: FeatureSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof FeatureSection>

export default meta
type Story = StoryObj<typeof meta>

const features3 = [
  {
    icon: Zap,
    title: 'Deploy em segundos',
    description:
      'Pipeline CI/CD automatizado com rollback instantâneo. Coloque sua feature em produção sem tocar no servidor.',
  },
  {
    icon: Shield,
    title: 'Segurança por padrão',
    description:
      'Autenticação, autorização e criptografia end-to-end configuradas desde o primeiro commit.',
  },
  {
    icon: BarChart2,
    title: 'Analytics em tempo real',
    description:
      'Dashboards de métricas de produto, erros e performance atualizados a cada segundo.',
  },
]

const features4 = [
  {
    icon: Zap,
    title: 'Alta performance',
    description: 'Tempo de resposta abaixo de 100ms para 99% das requisições.',
  },
  {
    icon: Shield,
    title: 'SOC 2 Type II',
    description: 'Conformidade com os principais frameworks de segurança.',
  },
  {
    icon: Globe,
    title: 'CDN global',
    description: 'Distribuição em 40+ regiões para latência mínima.',
  },
  {
    icon: Code2,
    title: 'API-first',
    description: 'Integre em qualquer stack com nossa API REST e SDKs oficiais.',
  },
]

const features6 = [
  ...features3,
  {
    icon: Layers,
    title: 'Multi-tenant',
    description:
      'Isole dados por cliente com workspaces dedicados e permissões granulares.',
  },
  {
    icon: Globe,
    title: 'Internacionalização',
    description: 'Suporte a 30 idiomas com detecção automática de locale.',
  },
  {
    icon: Cpu,
    title: 'Edge computing',
    description:
      'Execute lógica de negócio na borda da rede, mais perto do usuário.',
  },
]

export const CardsLight: Story = {
  args: {
    badge: 'Funcionalidades',
    title: 'Tudo que seu produto precisa',
    subtitle:
      'De infraestrutura a experiência do usuário, temos os blocos de construção certos para escalar com confiança.',
    features: features3,
    columns: 3,
    layout: 'cards',
    variant: 'light',
  },
}

export const CardsDark: Story = {
  args: {
    badge: 'Funcionalidades',
    title: 'Tudo que seu produto precisa',
    subtitle:
      'De infraestrutura a experiência do usuário, temos os blocos de construção certos para escalar com confiança.',
    features: features3,
    columns: 3,
    layout: 'cards',
    variant: 'dark',
  },
}

export const MinimalLight: Story = {
  args: {
    badge: 'Por que nos escolher',
    title: 'Simples de integrar, poderoso para crescer',
    features: features6,
    columns: 2,
    layout: 'minimal',
    variant: 'light',
  },
}

export const MinimalDark: Story = {
  args: {
    badge: 'Por que nos escolher',
    title: 'Simples de integrar, poderoso para crescer',
    features: features6,
    columns: 2,
    layout: 'minimal',
    variant: 'dark',
  },
}

export const NumberedLight: Story = {
  args: {
    title: 'Como funciona',
    subtitle: 'Três passos para colocar seu produto no ar.',
    features: [
      {
        icon: Code2,
        title: 'Conecte seu repositório',
        description:
          'Importe do GitHub, GitLab ou Bitbucket. Detectamos o framework automaticamente e configuramos o build.',
      },
      {
        icon: Zap,
        title: 'Configure em minutos',
        description:
          'Defina variáveis de ambiente, domínios e integrações pelo painel — sem YAML, sem dor de cabeça.',
      },
      {
        icon: BarChart2,
        title: 'Monitore e itere',
        description:
          'Acompanhe logs, métricas e alertas em tempo real. Faça rollback com um clique se algo der errado.',
      },
    ],
    columns: 3,
    layout: 'numbered',
    variant: 'light',
  },
}

export const NumberedDark: Story = {
  args: {
    title: 'Como funciona',
    subtitle: 'Três passos para colocar seu produto no ar.',
    features: [
      {
        icon: Code2,
        title: 'Conecte seu repositório',
        description:
          'Importe do GitHub, GitLab ou Bitbucket. Detectamos o framework automaticamente e configuramos o build.',
      },
      {
        icon: Zap,
        title: 'Configure em minutos',
        description:
          'Defina variáveis de ambiente, domínios e integrações pelo painel — sem YAML, sem dor de cabeça.',
      },
      {
        icon: BarChart2,
        title: 'Monitore e itere',
        description:
          'Acompanhe logs, métricas e alertas em tempo real. Faça rollback com um clique se algo der errado.',
      },
    ],
    columns: 3,
    layout: 'numbered',
    variant: 'dark',
  },
}

export const FourColumnsLight: Story = {
  args: {
    badge: 'Infraestrutura',
    title: 'Construído para escala',
    features: features4,
    columns: 4,
    layout: 'cards',
    variant: 'light',
  },
}

export const FourColumnsDark: Story = {
  args: {
    badge: 'Infraestrutura',
    title: 'Construído para escala',
    features: features4,
    columns: 4,
    layout: 'cards',
    variant: 'dark',
  },
}

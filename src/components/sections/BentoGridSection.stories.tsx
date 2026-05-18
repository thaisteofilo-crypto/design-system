import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Zap,
  Shield,
  BarChart2,
  Globe,
  Code2,
  Cpu,
  Users,
  Lock,
  Layers,
  TrendingUp,
  Activity,
  Database,
} from 'lucide-react'
import { BentoGridSection } from './BentoGridSection'

const meta = {
  title: 'Design System/Sections/BentoGridSection',
  component: BentoGridSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof BentoGridSection>

export default meta
type Story = StoryObj<typeof meta>

const items6 = [
  {
    title: '99.99% de uptime garantido',
    description:
      'Infraestrutura distribuída em múltiplas zonas de disponibilidade com failover automático.',
    icon: Activity,
    span: '2' as const,
    accentColor: '#0B6377',
    stat: '99.99%',
  },
  {
    title: 'Usuários ativos',
    description: 'Crescimento orgânico mês a mês sem investimento em paid.',
    icon: Users,
    span: '1' as const,
    accentColor: '#8B3D17',
    stat: '42k',
  },
  {
    title: 'Segurança por padrão',
    description:
      'Criptografia end-to-end, SOC 2 Type II e LGPD compliance desde o primeiro dia.',
    icon: Lock,
    span: '1' as const,
    accentColor: '#C72211',
  },
  {
    title: 'Deploy global em segundos',
    description:
      'Pipeline CI/CD com rollback instantâneo. Coloque sua feature em produção para 40+ regiões sem tocar no servidor.',
    icon: Globe,
    span: '2' as const,
    accentColor: '#707C36',
  },
  {
    title: 'Latência média',
    description: 'Tempo de resposta medido em produção no último trimestre.',
    icon: Zap,
    span: '1' as const,
    accentColor: '#9B6C22',
    stat: '<80ms',
  },
  {
    title: 'Dados processados por dia',
    description: 'Stream e batch unificados em um único pipeline.',
    icon: Database,
    span: '1' as const,
    accentColor: '#DD560D',
    stat: '4TB',
  },
  {
    title: 'Net Promoter Score',
    description: 'Medido com clientes ativos no último trimestre.',
    icon: TrendingUp,
    span: '1' as const,
    accentColor: '#BF505C',
    stat: '99',
  },
  {
    title: 'Plataforma completa',
    description:
      'API-first com SDKs para Node, Python, Go e Ruby. Integrações nativas com as principais ferramentas do mercado.',
    icon: Code2,
    span: 'full' as const,
    accentColor: '#0B6377',
  },
]

const itemsAlt = [
  {
    title: 'Receita anual recorrente',
    description: 'Crescimento de 3× ano sobre ano com churn abaixo de 2%.',
    icon: TrendingUp,
    span: '1' as const,
    accentColor: '#0B6377',
    stat: '$12M',
  },
  {
    title: 'Clientes enterprise',
    description: 'Fortune 500 processando dados críticos de negócio.',
    icon: Layers,
    span: '1' as const,
    accentColor: '#8B3D17',
    stat: '50+',
  },
  {
    title: 'Dados processados por dia',
    description: 'Pipeline de stream e batch unificados.',
    icon: Database,
    span: '1' as const,
    accentColor: '#9B6C22',
    stat: '4TB',
  },
  {
    title: 'Infraestrutura que escala automaticamente',
    description:
      'Auto-scaling reativo baseado em métricas customizadas. Zero configuração manual, zero surpresas na fatura.',
    icon: Cpu,
    span: '2' as const,
    accentColor: '#707C36',
  },
  {
    title: 'Métricas em tempo real',
    description: 'Dashboards atualizados a cada segundo com alertas inteligentes.',
    icon: BarChart2,
    span: '1' as const,
    accentColor: '#DD560D',
  },
  {
    title: 'Tempo médio de resposta do suporte',
    description: 'Time dedicado disponível 24/7 para clientes em qualquer plano.',
    icon: Zap,
    span: '1' as const,
    accentColor: '#BF505C',
    stat: '<2h',
  },
  {
    title: 'Compliance e auditoria',
    description:
      'Logs imutáveis, trilhas de auditoria completas e relatórios automáticos para LGPD, GDPR e HIPAA.',
    icon: Shield,
    span: '2' as const,
    accentColor: '#C72211',
  },
  {
    title: 'Regiões com presença em produção',
    description:
      'Edge compute distribuído globalmente para latência consistente em qualquer mercado.',
    icon: Globe,
    span: 'full' as const,
    accentColor: '#0B6377',
    stat: '40+',
  },
]

export const Light: Story = {
  args: {
    badge: 'Plataforma',
    title: 'Números que falam por si',
    subtitle:
      'Infraestrutura confiável, crescimento sustentável e segurança sem compromisso.',
    items: items6,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Plataforma',
    title: 'Números que falam por si',
    subtitle:
      'Infraestrutura confiável, crescimento sustentável e segurança sem compromisso.',
    items: items6,
    variant: 'dark',
  },
}

export const LightAlt: Story = {
  name: 'Light — Alt layout',
  args: {
    badge: 'Resultados',
    title: 'Construído para crescer com você',
    subtitle:
      'De startups em fase inicial a empresas com milhões de usuários, a plataforma se adapta ao seu ritmo.',
    items: itemsAlt,
    variant: 'light',
  },
}

export const DarkAlt: Story = {
  name: 'Dark — Alt layout',
  args: {
    badge: 'Resultados',
    title: 'Construído para crescer com você',
    subtitle:
      'De startups em fase inicial a empresas com milhões de usuários, a plataforma se adapta ao seu ritmo.',
    items: itemsAlt,
    variant: 'dark',
  },
}

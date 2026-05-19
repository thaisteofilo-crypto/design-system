import type { Meta, StoryObj } from '@storybook/react-vite'
import { Users, Zap, Globe, Clock, TrendingUp, Star } from 'lucide-react'
import { MetricsBarSection } from './MetricsBarSection'

const meta = {
  title: 'Design System/Sections/MetricsBarSection',
  component: MetricsBarSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof MetricsBarSection>

export default meta
type Story = StoryObj<typeof meta>

const metrics = [
  { value: '12k+', label: 'Clientes ativos', trend: '+24%' },
  { value: '99.9%', label: 'Uptime SLA', trend: 'YTD' },
  { value: '4.2B', label: 'Requisições/mês' },
  { value: '<80ms', label: 'Latência P95', trend: '−15ms' },
]

const metricsWithIcons = [
  { value: '12k+', label: 'Clientes', icon: Users, trend: '+24%' },
  { value: '40', label: 'Países', icon: Globe },
  { value: '99.9%', label: 'Uptime', icon: Zap, trend: 'SLA' },
  { value: '<80ms', label: 'Latência', icon: Clock, trend: '−15ms' },
]

const metricsBig = [
  { value: '12k+', label: 'Clientes ativos', icon: Users },
  { value: '99.9%', label: 'Uptime SLA', icon: Zap },
  { value: '4.2B', label: 'Requisições/mês', icon: TrendingUp },
  { value: '<80ms', label: 'Latência P95', icon: Clock },
  { value: '4.9/5', label: 'NPS médio', icon: Star },
]

export const Light: Story = {
  args: {
    metrics,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    metrics,
    variant: 'dark',
  },
}

export const Teal: Story = {
  args: {
    metrics,
    variant: 'teal',
  },
}

export const ComEyebrow: Story = {
  args: {
    eyebrow: 'Em números',
    metrics,
    variant: 'light',
  },
}

export const ComIcones: Story = {
  args: {
    eyebrow: 'Performance',
    metrics: metricsWithIcons,
    variant: 'dark',
  },
}

export const LayoutSplit: Story = {
  args: {
    eyebrow: 'Resultados',
    metrics,
    layout: 'split',
    variant: 'light',
  },
}

export const CincoMetricas: Story = {
  args: {
    eyebrow: 'Tração 2026',
    metrics: metricsBig,
    variant: 'light',
  },
}

export const TealSplit: Story = {
  args: {
    eyebrow: 'Em destaque',
    metrics: metricsWithIcons,
    layout: 'split',
    variant: 'teal',
  },
}

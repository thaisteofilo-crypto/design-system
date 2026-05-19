import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatsTickerSection } from './StatsTickerSection'

const meta = {
  title: 'Design System/Sections/StatsTickerSection',
  component: StatsTickerSection,
  parameters: { layout: 'fullscreen', chromatic: { disableSnapshot: true } },
  tags: ['autodocs'],
} satisfies Meta<typeof StatsTickerSection>

export default meta
type Story = StoryObj<typeof meta>

const stats8 = [
  { value: '$2.4B', label: 'Volume processado' },
  { value: '99.99%', label: 'Uptime anual' },
  { value: '42k', label: 'Usuários ativos' },
  { value: '<80ms', label: 'Latência média' },
  { value: '4TB', label: 'Dados/dia' },
  { value: '180+', label: 'Países atendidos' },
  { value: '3×', label: 'Crescimento anual' },
  { value: '< 2%', label: 'Taxa de churn' },
]

const statsProduct = [
  { value: '10M+', label: 'Requisições/dia' },
  { value: '98%', label: 'Satisfação NPS' },
  { value: '500ms', label: 'Tempo de setup' },
  { value: '40+', label: 'Regiões CDN' },
  { value: '$0', label: 'Custo de rollback' },
  { value: '24/7', label: 'Suporte humano' },
  { value: '300+', label: 'Integrações' },
  { value: 'SOC 2', label: 'Certificação' },
]

export const Light: Story = {
  args: {
    stats: stats8,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    stats: stats8,
    variant: 'dark',
  },
}

export const LightProduct: Story = {
  name: 'Light — Product stats',
  args: {
    stats: statsProduct,
    variant: 'light',
  },
}

export const DarkProduct: Story = {
  name: 'Dark — Product stats',
  args: {
    stats: statsProduct,
    variant: 'dark',
  },
}

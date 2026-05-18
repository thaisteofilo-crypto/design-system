import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatsSection } from './StatsSection'

const meta = {
  title: 'Design System/Sections/StatsSection',
  component: StatsSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof StatsSection>

export default meta
type Story = StoryObj<typeof meta>

const stats = [
  { value: '12k+', label: 'Clientes ativos', description: 'Em 40 países' },
  { value: '99.9%', label: 'Uptime garantido', description: 'SLA contratual' },
  { value: '4.2B', label: 'Requisições/mês', description: 'No pico de uso' },
  { value: '<80ms', label: 'Latência média', description: 'P95 global' },
]

const statsSimple = [
  { value: '3x', label: 'Mais rápido' },
  { value: '60%', label: 'Menos código' },
  { value: '100+', label: 'Componentes' },
  { value: '5 min', label: 'Para instalar' },
]

export const Light: Story = {
  args: {
    stats: statsSimple,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    stats: statsSimple,
    variant: 'dark',
  },
}

export const Bordered: Story = {
  args: {
    stats,
    variant: 'bordered',
  },
}

export const LightWithTitle: Story = {
  args: {
    badge: 'Números que importam',
    title: 'Confiado por equipes de alto impacto',
    stats,
    variant: 'light',
  },
}

export const DarkWithTitle: Story = {
  args: {
    badge: 'Resultados reais',
    title: 'Métricas que falam por si',
    stats,
    variant: 'dark',
  },
}

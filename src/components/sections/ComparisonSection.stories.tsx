import type { Meta, StoryObj } from '@storybook/react-vite'
import { ComparisonSection } from './ComparisonSection'

const meta = {
  title: 'Design System/Sections/ComparisonSection',
  component: ComparisonSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof ComparisonSection>

export default meta
type Story = StoryObj<typeof meta>

const rows = [
  { feature: 'Componentes prontos para produção', us: true, them: 'Parcial' },
  { feature: 'Dark mode com tokens HSL', us: true, them: false },
  { feature: 'Acessibilidade WCAG AAA', us: true, them: false },
  { feature: 'Suporte a Tailwind v4', us: true, them: 'Em breve' },
  { feature: 'Animações com Framer Motion', us: true, them: false },
  { feature: 'Stories no Storybook 10', us: true, them: true },
  { feature: 'Tipografia editorial (Instrument Serif)', us: true, them: false },
  { feature: 'Preço mensal', us: 'R$ 0', them: 'A partir de R$ 99' },
]

export const Light: Story = {
  args: {
    badge: 'Comparativo',
    title: 'Por que escolher nosso design system',
    subtitle: 'O que oferecemos versus o que você costuma encontrar em bibliotecas concorrentes.',
    usLabel: 'Iara DS',
    themLabel: 'Outros DS',
    rows,
    footnote: '* Comparativo baseado em benchmarks públicos atualizados em 2026.',
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Comparativo',
    title: 'Por que escolher nosso design system',
    subtitle: 'O que oferecemos versus o que você costuma encontrar em bibliotecas concorrentes.',
    usLabel: 'Iara DS',
    themLabel: 'Outros DS',
    rows,
    footnote: '* Comparativo baseado em benchmarks públicos atualizados em 2026.',
    variant: 'dark',
  },
}

export const SemSubtitulo: Story = {
  args: {
    title: 'Compare lado a lado',
    usLabel: 'Plano Pro',
    themLabel: 'Plano Free',
    rows: rows.slice(0, 5),
    variant: 'light',
  },
}

export const SemHeader: Story = {
  args: {
    usLabel: 'Nossa solução',
    themLabel: 'Concorrência',
    rows: rows.slice(0, 6),
    variant: 'light',
  },
}

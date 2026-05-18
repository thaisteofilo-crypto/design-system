import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroSearchSection } from './HeroSearchSection'

const meta = {
  title: 'Design System/Sections/HeroSearchSection',
  component: HeroSearchSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroSearchSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultSuggestions = [
  'Como funciona o design system?',
  'Quais são os tokens de cor?',
  'Componentes de formulário',
  'Tipografia e fontes',
  'Acessibilidade WCAG AAA',
]

export const Dark: Story = {
  args: {
    title: 'Pergunte qualquer coisa',
    subtitle: 'Encontre respostas, componentes e documentação em segundos.',
    placeholder: 'O que você quer criar hoje?',
    suggestions: defaultSuggestions,
    variant: 'dark',
  },
}

export const Light: Story = {
  args: {
    title: 'Pergunte qualquer coisa',
    subtitle: 'Encontre respostas, componentes e documentação em segundos.',
    placeholder: 'O que você quer criar hoje?',
    suggestions: defaultSuggestions,
    variant: 'light',
  },
}

export const NoSuggestions: Story = {
  args: {
    title: 'Busca',
    placeholder: 'Digite para buscar…',
    suggestions: [],
    variant: 'dark',
  },
}

export const CustomPlaceholder: Story = {
  args: {
    title: 'Explore o sistema',
    subtitle: 'Documentação completa, exemplos prontos e guias de uso.',
    placeholder: 'Buscar componentes, tokens, guias…',
    suggestions: ['Button', 'Badge', 'Card', 'Dialog', 'Tabs'],
    variant: 'light',
  },
}

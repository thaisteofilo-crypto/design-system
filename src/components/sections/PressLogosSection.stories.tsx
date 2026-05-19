import type { Meta, StoryObj } from '@storybook/react-vite'
import { PressLogosSection } from './PressLogosSection'

const meta = {
  title: 'Design System/Sections/PressLogosSection',
  component: PressLogosSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof PressLogosSection>

export default meta
type Story = StoryObj<typeof meta>

const baseOutlets = [
  { name: 'TechCrunch' },
  { name: 'Wired' },
  { name: 'Fast Company' },
  { name: 'The Verge' },
  { name: 'Bloomberg' },
  { name: 'Forbes' },
]

const outletsWithQuotes = [
  {
    name: 'TechCrunch',
    quote:
      'O Iara DS estabelece um novo padrão para sistemas de design editoriais em português.',
  },
  {
    name: 'Wired',
    quote:
      'A tipografia editorial combinada à paleta brasileira cria uma identidade única no mercado.',
  },
  {
    name: 'Fast Company',
    quote:
      'Componentes que respeitam acessibilidade AAA sem comprometer a estética.',
  },
  {
    name: 'Bloomberg',
    quote:
      'Adotado por times de produto que precisam de velocidade sem perder qualidade.',
  },
]

export const Light: Story = {
  args: {
    eyebrow: 'Como visto em',
    outlets: baseOutlets,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    eyebrow: 'Como visto em',
    outlets: baseOutlets,
    variant: 'dark',
  },
}

export const ComQuotes: Story = {
  args: {
    eyebrow: 'A imprensa fala sobre o Iara DS',
    outlets: outletsWithQuotes,
    variant: 'light',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeatureGlanceSection } from './FeatureGlanceSection'

const meta = {
  title: 'Design System/Sections/FeatureGlanceSection',
  component: FeatureGlanceSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof FeatureGlanceSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultItems = [
  {
    caption: 'Design de produto',
    description: 'Componentes acessíveis prontos para produção.',
  },
  {
    caption: 'Tokens de marca',
    description: 'Cores, tipografia e espaçamento em um só lugar.',
  },
  {
    caption: 'Modo escuro',
    description: 'Suporte nativo a light e dark mode.',
  },
  {
    caption: 'Acessibilidade',
    description: 'WCAG AAA em todos os componentes de UI.',
  },
  {
    caption: 'Documentação',
    description: 'Stories interativas para cada variante.',
  },
]

export const Light: Story = {
  args: {
    badge: 'Visão geral',
    title: 'Tudo que você precisa, num relance',
    items: defaultItems,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Visão geral',
    title: 'Tudo que você precisa, num relance',
    items: defaultItems,
    variant: 'dark',
  },
}

export const NoBadge: Story = {
  args: {
    title: 'Cinco pilares do sistema',
    items: defaultItems,
    variant: 'light',
  },
}

export const WithDescriptions: Story = {
  args: {
    badge: 'Destaques',
    title: 'Construído para equipes de produto',
    items: [
      {
        caption: 'Velocidade',
        description: 'Prototipe e entregue em horas, não dias.',
      },
      {
        caption: 'Consistência',
        description: 'Um único source of truth para design e código.',
      },
      {
        caption: 'Flexibilidade',
        description: 'Variantes e tokens adaptáveis a qualquer marca.',
      },
      {
        caption: 'Escalabilidade',
        description: 'Cresce junto com o produto sem débito técnico.',
      },
      {
        caption: 'Colaboração',
        description: 'Design e eng falando a mesma língua.',
      },
    ],
    variant: 'dark',
  },
}

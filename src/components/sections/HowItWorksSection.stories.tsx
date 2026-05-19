import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Search,
  Wand2,
  Rocket,
  CheckCircle2,
  FileText,
  Code2,
  Zap,
} from 'lucide-react'
import { HowItWorksSection } from './HowItWorksSection'

const meta = {
  title: 'Design System/Sections/HowItWorksSection',
  component: HowItWorksSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark'] },
    layout: { control: 'select', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof HowItWorksSection>

export default meta
type Story = StoryObj<typeof meta>

const fourSteps = [
  {
    title: 'Descubra padrões existentes',
    description:
      'Audite a interface atual e identifique repetições, inconsistências e oportunidades.',
    icon: Search,
  },
  {
    title: 'Defina os tokens base',
    description:
      'Cores, tipografia, espaçamento e raios — registrados em um único lugar versionado.',
    icon: Wand2,
  },
  {
    title: 'Construa componentes',
    description:
      'Componha primitivos acessíveis a partir dos tokens, com variantes e testes.',
    icon: Code2,
  },
  {
    title: 'Distribua e evolua',
    description:
      'Publique versões semânticas, colete feedback dos times e itere com previsibilidade.',
    icon: Rocket,
  },
]

const threeSteps = [
  {
    title: 'Conecte sua base',
    description:
      'Importe seus tokens existentes ou comece a partir dos padrões da plataforma.',
    icon: FileText,
  },
  {
    title: 'Configure seu time',
    description:
      'Convide colaboradores e defina permissões por workspace ou por componente.',
    icon: CheckCircle2,
  },
  {
    title: 'Publique em produção',
    description:
      'Componentes versionados via npm com docs automáticas em cada release.',
    icon: Zap,
  },
]

export const Light: Story = {
  args: {
    badge: 'Como funciona',
    title: 'Do diagnóstico ao deploy em quatro passos',
    subtitle:
      'Um processo testado por dezenas de times de produto e engenharia em escala.',
    steps: fourSteps,
    layout: 'horizontal',
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Como funciona',
    title: 'Do diagnóstico ao deploy em quatro passos',
    subtitle:
      'Um processo testado por dezenas de times de produto e engenharia em escala.',
    steps: fourSteps,
    layout: 'horizontal',
    variant: 'dark',
  },
}

export const LightVertical: Story = {
  name: 'Light — vertical (3 passos)',
  args: {
    badge: 'Primeiros passos',
    title: 'Comece em menos de 5 minutos',
    subtitle:
      'Três etapas curtas para colocar o design system rodando no seu projeto.',
    steps: threeSteps,
    layout: 'vertical',
    variant: 'light',
  },
}

export const DarkVertical: Story = {
  name: 'Dark — vertical (3 passos)',
  args: {
    badge: 'Primeiros passos',
    title: 'Comece em menos de 5 minutos',
    subtitle:
      'Três etapas curtas para colocar o design system rodando no seu projeto.',
    steps: threeSteps,
    layout: 'vertical',
    variant: 'dark',
  },
}

export const NumbersOnly: Story = {
  name: 'Light — sem ícones (só numeração)',
  args: {
    title: 'Quatro passos simples',
    subtitle: 'Sem ícones — apenas a sequência numerada.',
    steps: fourSteps.map(({ title, description }) => ({ title, description })),
    layout: 'horizontal',
    variant: 'light',
  },
}

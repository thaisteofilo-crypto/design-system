import type { Meta, StoryObj } from '@storybook/react-vite'
import { TestimonialSection } from './TestimonialSection'

const meta = {
  title: 'Design System/Sections/TestimonialSection',
  component: TestimonialSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof TestimonialSection>

export default meta
type Story = StoryObj<typeof meta>

const testimonials = [
  {
    quote:
      'Reduzimos o tempo de onboarding de novos devs de duas semanas para dois dias. O design system eliminou todas as discussões sobre "como fazer esse botão".',
    author: 'Ana Rodrigues',
    role: 'Head of Engineering',
    company: 'Fintech Veloz',
    rating: 5,
  },
  {
    quote:
      'Finalmente conseguimos ter consistência visual entre o app mobile e o web. A tipagem TypeScript dos componentes é impecável.',
    author: 'Carlos Mendes',
    role: 'Tech Lead',
    company: 'Startup Orbita',
    rating: 5,
  },
  {
    quote:
      'Nossa taxa de conversão subiu 18% depois que migramos as landing pages para os componentes do sistema. A qualidade visual fez diferença real.',
    author: 'Beatriz Souza',
    role: 'Product Designer',
    company: 'Growth Co.',
    rating: 5,
  },
  {
    quote:
      'Integrei em um projeto existente em menos de uma tarde. A documentação é clara e os exemplos cobrem os casos de uso reais.',
    author: 'Rafael Lima',
    role: 'Desenvolvedor Fullstack',
    company: 'Freelancer',
    rating: 4,
  },
  {
    quote:
      'O Storybook bem configurado nos permitiu fazer revisões de UI assíncronas com o time de design. Fluxo de trabalho completamente transformado.',
    author: 'Júlia Costa',
    role: 'Design Manager',
    company: 'Agência Prism',
    rating: 5,
  },
  {
    quote:
      'Os tokens de design mapeados para variáveis CSS facilitam muito a customização por cliente. Usamos no nosso produto white-label.',
    author: 'Thiago Ferreira',
    role: 'CTO',
    company: 'SaaS Builder',
    rating: 5,
  },
]

export const CardsLight: Story = {
  args: {
    badge: 'Depoimentos',
    title: 'Times que confiam no sistema',
    testimonials,
    layout: 'cards',
    variant: 'light',
  },
}

export const CardsDark: Story = {
  args: {
    badge: 'Depoimentos',
    title: 'Times que confiam no sistema',
    testimonials,
    layout: 'cards',
    variant: 'dark',
  },
}

export const MinimalLight: Story = {
  args: {
    title: 'O que nossos clientes dizem',
    testimonials: testimonials.slice(0, 3),
    layout: 'minimal',
    variant: 'light',
  },
}

export const MinimalDark: Story = {
  args: {
    title: 'O que nossos clientes dizem',
    testimonials: testimonials.slice(0, 3),
    layout: 'minimal',
    variant: 'dark',
  },
}

export const LargeLight: Story = {
  args: {
    badge: 'Em destaque',
    testimonials: [testimonials[0]],
    layout: 'large',
    variant: 'light',
  },
}

export const LargeDark: Story = {
  args: {
    badge: 'Em destaque',
    testimonials: [testimonials[0]],
    layout: 'large',
    variant: 'dark',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { VideoTestimonialSection } from './VideoTestimonialSection'

const meta = {
  title: 'Design System/Sections/VideoTestimonialSection',
  component: VideoTestimonialSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof VideoTestimonialSection>

export default meta
type Story = StoryObj<typeof meta>

const baseAuthor = {
  name: 'Mariana Coelho',
  role: 'Head de Design',
  company: 'Nubeo',
  initials: 'MC',
}

const baseQuote =
  'O Iara DS encurtou em meses o tempo que nosso time gastava reconstruindo componentes do zero. A diferença na qualidade visual ficou óbvia já na primeira sprint.'

const baseMetrics = [
  { value: '3.5x', label: 'Mais rápido' },
  { value: '60%', label: 'Menos retrabalho' },
  { value: '12', label: 'Times adotaram' },
  { value: 'AAA', label: 'Acessibilidade' },
]

export const Light: Story = {
  args: {
    badge: 'História de cliente',
    quote: baseQuote,
    author: baseAuthor,
    metrics: baseMetrics,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'História de cliente',
    quote: baseQuote,
    author: baseAuthor,
    metrics: baseMetrics,
    variant: 'dark',
  },
}

export const SemMetricas: Story = {
  args: {
    badge: 'Depoimento',
    quote:
      'A migração foi simples e o suporte do time do Iara DS foi excepcional. Hoje nossa identidade visual está finalmente consistente entre web, app e materiais de marketing.',
    author: {
      name: 'Rafael Almeida',
      role: 'CTO',
      company: 'Oryx Studio',
      initials: 'RA',
    },
    variant: 'light',
  },
}

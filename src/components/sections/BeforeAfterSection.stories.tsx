import type { Meta, StoryObj } from '@storybook/react-vite'
import { BeforeAfterSection } from './BeforeAfterSection'

const meta = {
  title: 'Design System/Sections/BeforeAfterSection',
  component: BeforeAfterSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof BeforeAfterSection>

export default meta
type Story = StoryObj<typeof meta>

const before = {
  label: 'Sem o Iara DS',
  items: [
    'Componentes inconsistentes entre times de produto',
    'Acessibilidade tratada como item de checklist no final do sprint',
    'Tokens de cor duplicados em cada repositório',
    'Tempo médio de 3 semanas para entregar uma nova landing page',
    'Dark mode aplicado manualmente, sem garantia de contraste AA',
  ],
}

const after = {
  label: 'Com o Iara DS',
  items: [
    'Mais de 60 componentes prontos e auditados em produção',
    'WCAG AAA garantido por padrão em cada token e variante',
    'Paleta da marca centralizada em CSS custom properties',
    'Landing page no ar em até 3 dias com componentes plug-and-play',
    'Dark mode automático com contraste mínimo de 9.4:1',
  ],
}

export const Light: Story = {
  args: {
    badge: 'Antes & Depois',
    title: 'O que muda quando seu time adota o Iara DS',
    subtitle:
      'Uma comparação honesta do impacto que um design system bem construído tem na velocidade e na qualidade da entrega.',
    before,
    after,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Antes & Depois',
    title: 'O que muda quando seu time adota o Iara DS',
    subtitle:
      'Uma comparação honesta do impacto que um design system bem construído tem na velocidade e na qualidade da entrega.',
    before,
    after,
    variant: 'dark',
  },
}

export const ComCTA: Story = {
  args: {
    badge: 'Resultados reais',
    title: 'Pare de reinventar a roda a cada projeto',
    subtitle:
      'Times que migram para o Iara DS reduzem em média 60% do tempo gasto na construção de interfaces.',
    before,
    after,
    cta: { label: 'Quero migrar meu time', href: '#contato' },
    variant: 'light',
  },
}

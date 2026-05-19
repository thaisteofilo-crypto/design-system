import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroSection } from './HeroSection'

const meta = {
  title: 'Design System/Sections/HeroSection',
  component: HeroSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroSection>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {
  args: {
    badge: 'Novidade',
    title: 'Construa produtos digitais com',
    titleHighlight: 'mais velocidade',
    subtitle: 'Design system pronto para produção',
    description:
      'Componentes acessíveis, tipagem completa e estilo consistente para equipes que precisam mover rápido sem abrir mão da qualidade.',
    primaryCta: { label: 'Começar agora', href: '#' },
    secondaryCta: { label: 'Ver documentação', href: '#' },
    variant: 'light',
    align: 'center',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Beta',
    title: 'Uma nova forma de',
    titleHighlight: 'criar interfaces',
    description:
      'Tokens de design, componentes React e guidelines editoriais num único sistema coeso. Da prototipagem ao deploy em horas, não dias.',
    primaryCta: { label: 'Acessar o sistema', href: '#' },
    secondaryCta: { label: 'Ver no GitHub', href: '#' },
    variant: 'dark',
    align: 'center',
  },
}

export const LightAlignLeft: Story = {
  args: {
    badge: 'Para equipes de produto',
    title: 'Entregue features com',
    titleHighlight: 'consistência total',
    subtitle: 'Do Figma ao código em minutos',
    description:
      'Chega de recriar botões, modais e formulários do zero a cada projeto. Com o nosso design system, seu time foca no que realmente importa.',
    primaryCta: { label: 'Começar grátis', href: '#' },
    secondaryCta: { label: 'Agendar demo', href: '#' },
    variant: 'light',
    align: 'left',
  },
}

export const DarkAlignLeft: Story = {
  args: {
    badge: 'Lançamento',
    title: 'Design que escala com',
    titleHighlight: 'seu produto',
    description:
      'Cada componente foi projetado para funcionar em qualquer contexto — de landing pages a dashboards complexos.',
    primaryCta: { label: 'Explorar componentes', href: '#' },
    secondaryCta: { label: 'Falar com o time', href: '#' },
    variant: 'dark',
    align: 'left',
  },
}

export const MinimalNoSubtitle: Story = {
  args: {
    title: 'Componentes prontos para produção',
    description:
      'Instale, configure e comece a construir. Sem configuração de build, sem horas perdidas em setup.',
    primaryCta: { label: 'Ver componentes', href: '#' },
    variant: 'light',
    align: 'center',
  },
}

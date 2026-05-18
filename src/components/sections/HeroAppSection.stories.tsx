import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroAppSection } from './HeroAppSection'

const meta = {
  title: 'Design System/Sections/HeroAppSection',
  component: HeroAppSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Heading principal da seção (serif, grande)',
    },
    subtitle: {
      control: 'text',
      description: 'Subtítulo exibido abaixo do heading',
    },
    ctaLabel: {
      control: 'text',
      description: 'Texto do botão CTA primário',
    },
    ctaHref: {
      control: 'text',
      description: 'URL do botão CTA (omitir para renderizar como <button>)',
    },
    appScreenContent: {
      control: false,
      description: 'Conteúdo customizado dentro do mockup de celular (React.ReactNode)',
    },
    photoCards: {
      control: 'object',
      description:
        'Array de até 6 cards espalhados ao redor do celular. Cada item aceita `src` (URL da imagem) e `alt`. Sem `src`, exibe placeholder estilizado.',
    },
    className: {
      control: 'text',
      description: 'Classes extras aplicadas ao elemento <section>',
    },
  },
} satisfies Meta<typeof HeroAppSection>

export default meta
type Story = StoryObj<typeof meta>

// ── Default ──────────────────────────────────────────────────────────────────
export const Default: Story = {
  args: {
    title: 'Capture seu dia através de todos os olhares.',
    subtitle:
      'Um app premium de compartilhamento de fotos para eventos. Seus convidados participam pelo QR, e o álbum revela tudo depois.',
    ctaLabel: 'Criar evento grátis',
    ctaHref: '#',
  },
}

// ── Sem subtitle ─────────────────────────────────────────────────────────────
export const SemSubtitle: Story = {
  name: 'Sem subtitle',
  args: {
    title: 'Memórias que pertencem a todos.',
    ctaLabel: 'Começar agora',
    ctaHref: '#',
  },
}

// ── CTA sem href (renderiza <button>) ─────────────────────────────────────────
export const CtaButton: Story = {
  name: 'CTA como button nativo',
  args: {
    title: 'O app que transforma eventos em memórias coletivas.',
    subtitle: 'Sem download. Sem cadastro. Só fotos incríveis.',
    ctaLabel: 'Testar o app',
  },
}

// ── Com foto cards customizadas ───────────────────────────────────────────────
export const ComFotos: Story = {
  name: 'Com imagens nos cards',
  args: {
    title: 'Cada momento visto por um ângulo diferente.',
    subtitle: 'Fotos reais dos seus convidados, reunidas num álbum único.',
    ctaLabel: 'Ver demonstração',
    ctaHref: '#',
    photoCards: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80',
        alt: 'Casamento na praia',
      },
      {
        src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80',
        alt: 'Festa de aniversário',
      },
      {
        src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=80',
        alt: 'Formatura',
      },
      {
        src: 'https://images.unsplash.com/photo-1504438190342-5951e134ffee?w=400&q=80',
        alt: 'Churrasco em família',
      },
      {
        src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=80',
        alt: 'Réveillon',
      },
      {
        src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80',
        alt: 'Reunião de amigos',
      },
    ],
  },
}

// ── Placeholders (sem src) ────────────────────────────────────────────────────
export const ApenasPlaceholders: Story = {
  name: 'Placeholders (sem src)',
  args: {
    title: 'Seus eventos em destaque.',
    subtitle: 'Cada card representa uma lembrança do seu evento.',
    ctaLabel: 'Explorar',
    ctaHref: '#',
    photoCards: [
      { alt: 'Evento 1' },
      { alt: 'Evento 2' },
      { alt: 'Evento 3' },
      { alt: 'Evento 4' },
      { alt: 'Evento 5' },
      { alt: 'Evento 6' },
    ],
  },
}

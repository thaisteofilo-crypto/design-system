import type { Meta, StoryObj } from '@storybook/react-vite'
import { CTASection } from './CTASection'

const meta = {
  title: 'Design System/Sections/CTASection',
  component: CTASection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof CTASection>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {
  args: {
    badge: 'Comece hoje',
    title: 'Pronto para mover mais',
    titleHighlight: 'rápido?',
    description:
      'Junte-se a mais de 12 mil times que já eliminaram o retrabalho e entregam com mais consistência.',
    primaryCta: { label: 'Criar conta grátis', href: '#' },
    secondaryCta: { label: 'Agendar demo', href: '#' },
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Oferta limitada',
    title: 'Três meses grátis para',
    titleHighlight: 'novos times',
    description:
      'Migre agora e ganhe 90 dias de acesso ao plano Pro sem custo. Sem cartão de crédito necessário.',
    primaryCta: { label: 'Resgatar oferta', href: '#' },
    secondaryCta: { label: 'Ver condições', href: '#' },
    variant: 'dark',
  },
}

export const LightNoBadge: Story = {
  args: {
    title: 'Sua próxima grande',
    titleHighlight: 'feature começa aqui',
    description:
      'Da ideia ao deploy em horas. Componentes, infraestrutura e design system prontos para produção.',
    primaryCta: { label: 'Começar agora', href: '#' },
    secondaryCta: { label: 'Ver demo', href: '#' },
    variant: 'light',
  },
}

export const DarkNoBadge: Story = {
  args: {
    title: 'Design que',
    titleHighlight: 'impressiona',
    description:
      'Componentes com qualidade de produto final, desde o primeiro protótipo até o lançamento.',
    primaryCta: { label: 'Explorar sistema', href: '#' },
    secondaryCta: { label: 'Ver no Storybook', href: '#' },
    variant: 'dark',
  },
}

export const LightSingleCta: Story = {
  args: {
    badge: 'Gratuito para sempre',
    title: 'Instale e comece agora',
    description:
      'Sem configuração complexa. Um comando e seu design system está pronto para uso.',
    primaryCta: { label: 'Ver instalação', href: '#' },
    variant: 'light',
  },
}

export const DarkSingleCta: Story = {
  args: {
    badge: 'Open source',
    title: 'Contribua com o projeto',
    description:
      'O código é aberto. Abra uma issue, envie um PR ou sugira melhorias no repositório.',
    primaryCta: { label: 'Ver no GitHub', href: '#' },
    variant: 'dark',
  },
}

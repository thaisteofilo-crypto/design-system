import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroSplitProductSection } from './HeroSplitProductSection'

const meta = {
  title: 'Design System/Sections/HeroSplitProductSection',
  component: HeroSplitProductSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroSplitProductSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'The only helpdesk designed for the AI era',
    description:
      'A fully-integrated platform where every customer conversation improves the next one — enabling experiences that were never possible before.',
    primaryCta: { label: 'Start free trial', href: '#' },
    secondaryCta: { label: 'View demo', href: '#' },
    tabs: ['Overview', 'Features', 'Insights', 'System'],
  },
}

export const CustomTabs: Story = {
  args: {
    title: 'Build products your users actually love',
    description:
      'Ship consistent, accessible interfaces at speed. From design tokens to production-ready components — all in one cohesive system.',
    primaryCta: { label: 'Começar agora', href: '#' },
    secondaryCta: { label: 'Ver documentação', href: '#' },
    tabs: ['Dashboard', 'Analytics', 'Reports', 'Settings'],
  },
}

export const NoCta: Story = {
  args: {
    title: 'Design system pronto para produção',
    description:
      'Componentes acessíveis, tipagem completa e estilo consistente para equipes que precisam mover rápido sem abrir mão da qualidade.',
    primaryCta: { label: 'Explorar componentes', href: '#' },
    tabs: ['Overview', 'Features', 'Insights', 'System'],
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import { HeroIntercomSection } from './HeroIntercomSection'

const meta = {
  title: 'Design System/Sections/HeroIntercomSection',
  component: HeroIntercomSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroIntercomSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultTabs = [
  { label: 'Visão geral', content: undefined },
  { label: 'Automações', content: undefined },
  { label: 'Relatórios', content: undefined },
]

export const Light: Story = {
  args: {
    badge: 'Novo',
    title: 'Suporte ao cliente que escala com seu negócio',
    description:
      'Unifique conversas, automatize respostas e entenda seus clientes com dados em tempo real — tudo numa plataforma só.',
    primaryCta: { label: 'Começar grátis', href: '#' },
    secondaryCta: { label: 'Ver uma demo', href: '#' },
    tabs: defaultTabs,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Beta',
    title: 'Suporte ao cliente que escala com seu negócio',
    description:
      'Unifique conversas, automatize respostas e entenda seus clientes com dados em tempo real — tudo numa plataforma só.',
    primaryCta: { label: 'Começar grátis', href: '#' },
    secondaryCta: { label: 'Ver uma demo', href: '#' },
    tabs: defaultTabs,
    variant: 'dark',
  },
}

export const NoBadge: Story = {
  args: {
    title: 'A plataforma completa para times modernos',
    description:
      'Do onboarding ao suporte contínuo, gerencie toda a jornada do cliente em um único lugar.',
    primaryCta: { label: 'Acessar agora', href: '#' },
    tabs: defaultTabs,
    variant: 'light',
  },
}

export const NoTabs: Story = {
  args: {
    badge: 'Lançamento',
    title: 'Simplifique o atendimento da sua equipe',
    description:
      'Menos troca de abas, mais contexto. Seu time responde mais rápido e com mais qualidade.',
    primaryCta: { label: 'Testar grátis', href: '#' },
    secondaryCta: { label: 'Saber mais', href: '#' },
    variant: 'dark',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { TeamSection } from './TeamSection'

const meta = {
  title: 'Design System/Sections/TeamSection',
  component: TeamSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark'] },
    columns: { control: 'select', options: [2, 3, 4] },
  },
} satisfies Meta<typeof TeamSection>

export default meta
type Story = StoryObj<typeof meta>

const members = [
  {
    name: 'Thaís Teófilo',
    role: 'Design System Lead',
    bio: 'Constrói padrões acessíveis para times que precisam mover rápido.',
    socials: [
      { type: 'linkedin' as const, href: '#' },
      { type: 'github' as const, href: '#' },
    ],
  },
  {
    name: 'Marina Souza',
    role: 'Senior Frontend Engineer',
    bio: 'TypeScript, performance e DX. Obsessivamente curiosa.',
    socials: [
      { type: 'github' as const, href: '#' },
      { type: 'twitter' as const, href: '#' },
    ],
  },
  {
    name: 'Rafael Andrade',
    role: 'Product Designer',
    bio: 'Pesquisa, prototipação e validação contínua com usuários reais.',
    socials: [
      { type: 'linkedin' as const, href: '#' },
      { type: 'website' as const, href: '#' },
    ],
  },
  {
    name: 'Camila Ribeiro',
    role: 'Accessibility Engineer',
    bio: 'Especialista em WCAG e ARIA. Codifica para todo mundo, sem exceção.',
    socials: [
      { type: 'linkedin' as const, href: '#' },
      { type: 'twitter' as const, href: '#' },
      { type: 'github' as const, href: '#' },
    ],
  },
]

const membersExtended = [
  ...members,
  {
    name: 'João Pedro Lima',
    role: 'Engineering Manager',
    bio: 'Apaixonado por sistemas e times. Engenharia próxima do produto.',
    socials: [
      { type: 'linkedin' as const, href: '#' },
    ],
  },
  {
    name: 'Beatriz Carvalho',
    role: 'Brand Designer',
    bio: 'Define a linguagem visual e tipográfica do design system.',
    socials: [
      { type: 'linkedin' as const, href: '#' },
      { type: 'website' as const, href: '#' },
    ],
  },
  {
    name: 'Lucas Oliveira',
    role: 'DevRel',
    bio: 'Documentação, exemplos e suporte para a comunidade.',
    socials: [
      { type: 'github' as const, href: '#' },
      { type: 'twitter' as const, href: '#' },
    ],
  },
  {
    name: 'Isabela Martins',
    role: 'QA Engineer',
    bio: 'Testes automatizados, snapshot e regressão visual.',
    socials: [
      { type: 'github' as const, href: '#' },
    ],
  },
]

export const Light: Story = {
  args: {
    badge: 'Time',
    title: 'Pessoas por trás do design system',
    subtitle:
      'Um time pequeno e focado, com paixão por consistência, acessibilidade e qualidade.',
    members,
    columns: 4,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Time',
    title: 'Pessoas por trás do design system',
    subtitle:
      'Um time pequeno e focado, com paixão por consistência, acessibilidade e qualidade.',
    members,
    columns: 4,
    variant: 'dark',
  },
}

export const LightThreeColumns: Story = {
  name: 'Light — 3 colunas',
  args: {
    badge: 'Liderança',
    title: 'Quem toma decisões aqui',
    subtitle: 'Três pessoas que respondem pela direção do design system.',
    members: members.slice(0, 3),
    columns: 3,
    variant: 'light',
  },
}

export const LightExtended: Story = {
  name: 'Light — time completo (8 pessoas)',
  args: {
    badge: 'Time',
    title: 'Conheça quem mantém o design system',
    subtitle: 'Engenharia, design, acessibilidade e devrel — trabalhando juntos.',
    members: membersExtended,
    columns: 4,
    variant: 'light',
  },
}

export const Minimal: Story = {
  name: 'Light — minimal (sem bio, sem socials)',
  args: {
    title: 'Quem cuida desse design system',
    members: members.map(({ name, role }) => ({ name, role })),
    columns: 4,
    variant: 'light',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlogPreviewSection } from './BlogPreviewSection'

const meta = {
  title: 'Design System/Sections/BlogPreviewSection',
  component: BlogPreviewSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof BlogPreviewSection>

export default meta
type Story = StoryObj<typeof meta>

const posts = [
  {
    title: 'Como construímos um design system editorial com Tailwind v4',
    excerpt: 'Da escolha de Instrument Serif até os tokens HSL — uma retrospectiva técnica sobre o que funcionou (e o que não funcionou) ao migrar de Radix para base-ui.',
    href: '#',
    category: 'Engenharia',
    date: '12 mai 2026',
    readTime: '8 min',
    author: { name: 'Maria Souza', role: 'Lead Designer' },
    featured: true,
  },
  {
    title: 'WCAG AAA na prática: contraste em modo escuro',
    excerpt: 'Por que #92DCE2 sobre #000000 funciona e o que evitar em paletas teal.',
    href: '#',
    category: 'Acessibilidade',
    date: '08 mai 2026',
    readTime: '5 min',
  },
  {
    title: 'Tipografia: Instrument Serif para headings',
    excerpt: 'Como combinamos serif editorial com sans humanista sem perder hierarquia.',
    href: '#',
    category: 'Design',
    date: '03 mai 2026',
    readTime: '4 min',
  },
  {
    title: 'Migrando de Radix para base-ui',
    excerpt: 'O que muda na API, o que melhora e os gotchas com data-orientation.',
    href: '#',
    category: 'Engenharia',
    date: '28 abr 2026',
    readTime: '6 min',
  },
]

export const Light: Story = {
  args: {
    badge: 'Blog',
    title: 'Últimas do blog',
    subtitle: 'Artigos sobre design, engenharia e processo de produto.',
    posts,
    cta: { label: 'Ver todos os artigos', href: '#' },
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Blog',
    title: 'Últimas do blog',
    subtitle: 'Artigos sobre design, engenharia e processo de produto.',
    posts,
    cta: { label: 'Ver todos os artigos', href: '#' },
    variant: 'dark',
  },
}

export const SemFeatured: Story = {
  args: {
    title: 'Artigos recentes',
    posts: posts.slice(1).map((p) => ({ ...p, featured: false })),
    cta: { label: 'Ver todos', href: '#' },
    variant: 'light',
  },
}

export const SemCTA: Story = {
  args: {
    badge: 'Insights',
    title: 'Leitura recomendada',
    posts: posts.slice(0, 4),
    variant: 'dark',
  },
}

export const ApenasFeatured: Story = {
  args: {
    title: 'Em destaque',
    posts: [posts[0]],
    variant: 'light',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { FooterSection } from './FooterSection'

const meta = {
  title: 'Design System/Sections/FooterSection',
  component: FooterSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof FooterSection>

export default meta
type Story = StoryObj<typeof meta>

// ─── Shared sample data ───────────────────────────────────────────────────────

const sampleColumns = [
  {
    title: 'Produto',
    links: [
      { label: 'Funcionalidades', href: '#' },
      { label: 'Preços', href: '#' },
      { label: 'Changelog', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Contato', href: '#' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Documentação', href: '#' },
      { label: 'Storybook', href: '#' },
      { label: 'GitHub', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
]

const sampleBottomLinks = [
  { label: 'Privacidade', href: '#' },
  { label: 'Termos de uso', href: '#' },
  { label: 'Cookies', href: '#' },
]

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Light: Story = {
  args: {
    logoText: 'Overlens',
    tagline:
      'Design system com acessibilidade WCAG AAA, pronto para times que entregam com consistência.',
    columns: sampleColumns,
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens Tecnologia Ltda. Todos os direitos reservados.`,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    logoText: 'Overlens',
    tagline:
      'Design system com acessibilidade WCAG AAA, pronto para times que entregam com consistência.',
    columns: sampleColumns,
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens Tecnologia Ltda. Todos os direitos reservados.`,
    variant: 'dark',
  },
}

export const LightMinimal: Story = {
  name: 'Light — minimal',
  args: {
    logoText: 'Overlens',
    tagline: 'Componentes prontos para produção.',
    columns: sampleColumns,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'light',
  },
}

export const DarkMinimal: Story = {
  name: 'Dark — minimal',
  args: {
    logoText: 'Overlens',
    tagline: 'Componentes prontos para produção.',
    columns: sampleColumns,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'dark',
  },
}

export const LightNoTagline: Story = {
  name: 'Light — sem tagline',
  args: {
    logoText: 'Overlens',
    columns: sampleColumns,
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'light',
  },
}

export const DarkNoTagline: Story = {
  name: 'Dark — sem tagline',
  args: {
    logoText: 'Overlens',
    columns: sampleColumns,
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'dark',
  },
}

export const LightTwoColumns: Story = {
  name: 'Light — duas colunas',
  args: {
    logoText: 'Overlens',
    tagline: 'Feito para times que se importam com qualidade.',
    columns: sampleColumns.slice(0, 2),
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'light',
  },
}

export const DarkTwoColumns: Story = {
  name: 'Dark — duas colunas',
  args: {
    logoText: 'Overlens',
    tagline: 'Feito para times que se importam com qualidade.',
    columns: sampleColumns.slice(0, 2),
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'dark',
  },
}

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

// Simple SVG logo mark reused across stories
function LogoMark({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill={color} />
      <path
        d="M8 14a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z"
        fill="white"
        fillOpacity={0.25}
      />
      <path
        d="M14 9v10M9 14h10"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Light: Story = {
  args: {
    logo: <LogoMark color="#0B6377" />,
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
    logo: <LogoMark color="#35BDC8" />,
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
  name: 'Light — sem logo',
  args: {
    logoText: 'Overlens',
    tagline: 'Componentes prontos para produção.',
    columns: sampleColumns,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'light',
  },
}

export const DarkMinimal: Story = {
  name: 'Dark — sem logo',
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
    logo: <LogoMark color="#0B6377" />,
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
    logo: <LogoMark color="#35BDC8" />,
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
    logo: <LogoMark color="#0B6377" />,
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
    logo: <LogoMark color="#35BDC8" />,
    logoText: 'Overlens',
    tagline: 'Feito para times que se importam com qualidade.',
    columns: sampleColumns.slice(0, 2),
    bottomLinks: sampleBottomLinks,
    copyright: `© ${new Date().getFullYear()} Overlens`,
    variant: 'dark',
  },
}

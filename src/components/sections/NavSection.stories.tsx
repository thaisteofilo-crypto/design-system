import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavSection } from './NavSection'

const meta = {
  title: 'Design System/Sections/NavSection',
  component: NavSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof NavSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultLinks = [
  { label: 'Produto', href: '#' },
  { label: 'Recursos', href: '#' },
  { label: 'Preços', href: '#' },
  { label: 'Empresa', href: '#' },
]

export const Light: Story = {
  args: {
    logo: 'Overlens',
    links: defaultLinks,
    cta: { label: 'Começar grátis', href: '#' },
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    logo: 'Overlens',
    links: defaultLinks,
    cta: { label: 'Começar grátis', href: '#' },
    variant: 'dark',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
}

export const LogoOnly: Story = {
  args: {
    logo: 'Overlens',
    links: [],
    variant: 'light',
  },
}

export const NoCta: Story = {
  args: {
    logo: 'Overlens',
    links: defaultLinks,
    variant: 'light',
  },
}

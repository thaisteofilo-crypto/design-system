import type { Meta, StoryObj } from '@storybook/react-vite'
import { Award, Trophy, Star, ShieldCheck, Medal, Sparkles } from 'lucide-react'
import { AwardsSection } from './AwardsSection'

const meta = {
  title: 'Design System/Sections/AwardsSection',
  component: AwardsSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof AwardsSection>

export default meta
type Story = StoryObj<typeof meta>

const awards = [
  {
    name: 'Best Design System 2026',
    year: 2026,
    organization: 'Design Awards Brasil',
    icon: Trophy,
  },
  {
    name: 'Webby Award',
    year: 2025,
    organization: 'Categoria UI/UX',
    icon: Award,
  },
  {
    name: 'Awwwards SOTD',
    year: 2025,
    organization: 'Site of the Day',
    icon: Star,
  },
  {
    name: 'Certificação WCAG AAA',
    year: 2026,
    organization: 'W3C Brasil',
    icon: ShieldCheck,
  },
  {
    name: 'Top Open Source DS',
    year: 2024,
    organization: 'GitHub Trends',
    icon: Sparkles,
  },
  {
    name: 'Communication Arts',
    year: 2025,
    organization: 'Interactive Annual',
    icon: Medal,
  },
]

export const Light: Story = {
  args: {
    badge: 'Reconhecimento',
    title: 'Premiações e certificações',
    subtitle:
      'O Iara DS é reconhecido por entidades nacionais e internacionais como referência em design editorial e acessibilidade.',
    awards,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Reconhecimento',
    title: 'Premiações e certificações',
    subtitle:
      'O Iara DS é reconhecido por entidades nacionais e internacionais como referência em design editorial e acessibilidade.',
    awards,
    variant: 'dark',
  },
}

export const SemHeader: Story = {
  args: {
    awards,
    variant: 'light',
  },
}

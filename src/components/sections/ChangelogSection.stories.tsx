import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChangelogSection } from './ChangelogSection'

const meta = {
  title: 'Design System/Sections/ChangelogSection',
  component: ChangelogSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof ChangelogSection>

export default meta
type Story = StoryObj<typeof meta>

const entries = [
  {
    date: '05.18.26',
    title: 'Design tokens & dark mode overhaul',
    description:
      'We rewrote every CSS token from scratch to guarantee WCAG AAA contrast in both light and dark modes. Primary teal now hits 8.26:1 on cream and 7.86:1 on the dark background, covering all text and interactive states.',
    href: '#',
    linkLabel: 'See changes',
    imageSrc: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&q=80',
    imageAlt: 'Abstract gradient representing the new color system',
    featured: true,
  },
  {
    date: '04.30.26',
    title: 'Framer Motion reduced-motion support',
    description:
      'All animated components now respect the prefers-reduced-motion media query globally. Animations are disabled or replaced with instant transitions for users who opt out of motion.',
    href: '#',
    linkLabel: 'See changes',
  },
  {
    date: '04.12.26',
    title: 'New section components: Stats, Pricing & Testimonials',
    description:
      'Three fully-responsive landing-page sections shipped with light and dark variants, rotating color palettes for icons and avatars, and ARIA landmark roles throughout.',
    href: '#',
    linkLabel: 'See changes',
    imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80',
    imageAlt: 'Dashboard showing stats cards and pricing table',
  },
]

export const Default: Story = {
  args: {
    heading: "What's new?",
    entries,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    heading: "What's new?",
    entries: entries.map((e, i) => ({ ...e, featured: i === 0 })),
    variant: 'dark',
  },
}

export const NoImages: Story = {
  name: 'Light — no images',
  args: {
    heading: "What's new?",
    entries: entries.map(({ imageSrc: _img, imageAlt: _alt, ...rest }) => rest),
    variant: 'light',
  },
}

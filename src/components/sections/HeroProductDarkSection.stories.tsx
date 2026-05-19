import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight } from 'lucide-react'
import { HeroProductDarkSection } from './HeroProductDarkSection'

const meta = {
  title: 'Design System/Sections/HeroProductDarkSection',
  component: HeroProductDarkSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroProductDarkSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    eyebrowLabel: 'Announcing',
    eyebrowTag: '2026',
    title: 'The Encore',
    primaryCta: {
      label: 'Build Yours',
      href: '#',
      icon: <ArrowRight size={16} />,
    },
    secondaryCta: { label: 'Explore Encore', href: '#' },
    tagline: 'For the Art of Work',
  },
}

export const WithImage: Story = {
  args: {
    eyebrowLabel: 'Now Available',
    eyebrowTag: '2026',
    title: 'The Apex',
    backgroundImage:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1400&q=80',
    primaryCta: {
      label: 'Order Now',
      href: '#',
      icon: <ArrowRight size={16} />,
    },
    secondaryCta: { label: 'View Specs', href: '#' },
    tagline: 'Precision. Sound. Feel.',
  },
}

export const NoTagline: Story = {
  args: {
    eyebrowLabel: 'Introducing',
    eyebrowTag: 'Limited Run',
    title: 'The Meridian',
    primaryCta: {
      label: 'Reserve Yours',
      href: '#',
      icon: <ArrowRight size={16} />,
    },
    secondaryCta: { label: 'Learn More', href: '#' },
  },
}

export const SingleCta: Story = {
  args: {
    eyebrowLabel: 'Coming Soon',
    eyebrowTag: 'Q3 2026',
    title: 'The Solstice',
    primaryCta: {
      label: 'Join Waitlist',
      href: '#',
    },
    tagline: 'Worth the Wait.',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { MediaHeroSection } from '../components/sections/MediaHeroSection'

const meta = {
  title: 'Design System/Sections/MediaHeroSection',
  component: MediaHeroSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof MediaHeroSection>

export default meta
type Story = StoryObj<typeof meta>

const SOCIAL_LINKS = [
  { label: 'Twitter / X', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'GitHub', href: '#' },
]

export const DarkWithSocial: Story = {
  args: {
    title: 'Browse with',
    titleLine2: 'intelligence',
    subtitle: 'Powered by AI',
    ctaLabel: 'Get started free',
    ctaHref: '#',
    socialLinks: SOCIAL_LINKS,
    variant: 'dark',
  },
}

export const DarkNoSocial: Story = {
  args: {
    title: 'The internet,',
    titleLine2: 'understood',
    subtitle: 'A new kind of search',
    ctaLabel: 'Try it now',
    ctaHref: '#',
    variant: 'dark',
  },
}

export const LightWithSocial: Story = {
  args: {
    title: 'Ideas that',
    titleLine2: 'move the world',
    subtitle: 'Design · Build · Ship',
    ctaLabel: 'Start building',
    ctaHref: '#',
    socialLinks: SOCIAL_LINKS,
    variant: 'light',
  },
}

export const LightMinimal: Story = {
  args: {
    title: 'Design systems',
    titleLine2: 'done right',
    ctaLabel: 'Explore the system',
    ctaHref: '#',
    variant: 'light',
  },
}

export const WithMediaContent: Story = {
  args: {
    title: 'See the world',
    titleLine2: 'differently',
    subtitle: 'Visual intelligence',
    ctaLabel: 'Watch the demo',
    ctaHref: '#',
    socialLinks: [
      { label: 'YouTube', href: '#' },
      { label: 'Twitter / X', href: '#' },
    ],
    variant: 'dark',
    mediaContent: (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, #090E17 0%, #0B363C 30%, #114F56 60%, #1A6872 100%)',
        }}
      />
    ),
  },
}

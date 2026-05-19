import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroDarkMediaSection } from './HeroDarkMediaSection'

const meta = {
  title: 'Design System/Sections/HeroDarkMediaSection',
  component: HeroDarkMediaSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    titleLine1: { control: 'text', description: 'First display line of the heading' },
    titleLine2: { control: 'text', description: 'Second display line of the heading' },
    subtitle: { control: 'text', description: 'Optional short subtitle below the heading' },
    ctaLabel: { control: 'text', description: 'Call-to-action button label' },
    ctaHref: { control: 'text', description: 'Call-to-action URL' },
    backgroundImage: { control: 'text', description: 'Optional URL for a full-bleed background image' },
    socialLinks: {
      control: 'object',
      description: 'Array of { label, href } objects rendered in the bottom social row',
    },
  },
} satisfies Meta<typeof HeroDarkMediaSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    titleLine1: 'Browse',
    titleLine2: 'with intelligence',
    subtitle: 'A design system built for teams who care about craft, accessibility, and speed.',
    ctaLabel: 'Get started',
    ctaHref: '#',
    socialLinks: [
      { label: 'X', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
}

export const NoSubtitle: Story = {
  args: {
    titleLine1: 'Create without',
    titleLine2: 'compromise',
    ctaLabel: 'Explore components',
    ctaHref: '#',
    socialLinks: [
      { label: 'GitHub', href: '#' },
      { label: 'X', href: '#' },
    ],
  },
}

export const NoSocialLinks: Story = {
  args: {
    titleLine1: 'Design at the',
    titleLine2: 'speed of thought',
    subtitle: 'Tokens, components, and editorial guidelines in one coherent system.',
    ctaLabel: 'Start building',
    ctaHref: '#',
  },
}

export const WithBackgroundImage: Story = {
  args: {
    titleLine1: 'Navigate the',
    titleLine2: 'cosmos',
    subtitle: 'Full-bleed background image with teal overlay gradient.',
    ctaLabel: 'Launch mission',
    ctaHref: '#',
    backgroundImage:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600&q=80',
    socialLinks: [
      { label: 'X', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
}

export const NoCTA: Story = {
  args: {
    titleLine1: 'Something',
    titleLine2: 'is coming',
    socialLinks: [
      { label: 'X', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
}

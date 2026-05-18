import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroCometSection } from './HeroCometSection'

const meta = {
  title: 'Design System/Sections/HeroCometSection',
  component: HeroCometSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroCometSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    eyebrow: 'A new product from Acme',
    title: 'The browser that works',
    titleItalic: 'for you',
    subtitle:
      'A smarter way to browse the web — built around your questions, your workflow, and your time.',
    ctaLabel: 'Download Comet',
    ctaHref: '#',
  },
}

export const MinimalTitle: Story = {
  args: {
    eyebrow: 'Now in public beta',
    title: 'Design faster,',
    titleItalic: 'ship better',
    subtitle:
      'From tokens to components to full landing pages — everything your team needs in one cohesive system.',
    ctaLabel: 'Get started free',
    ctaHref: '#',
  },
}

export const NoEyebrow: Story = {
  args: {
    title: 'Build products that',
    titleItalic: 'actually matter',
    subtitle:
      'A complete design system with WCAG AAA accessibility, dark mode, and production-ready components.',
    ctaLabel: 'Download now',
    ctaHref: '#',
  },
}

export const NoSubtitle: Story = {
  args: {
    eyebrow: 'Introducing Comet',
    title: 'Browse the web',
    titleItalic: 'differently',
    ctaLabel: 'Download Comet',
    ctaHref: '#',
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { CaseStudiesSection } from './CaseStudiesSection'

const meta = {
  title: 'Design System/Sections/CaseStudiesSection',
  component: CaseStudiesSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof CaseStudiesSection>

export default meta
type Story = StoryObj<typeof meta>

const items = [
  {
    company: 'WebinarGeek',
    description:
      'Having started out using the platform for support, WebinarGeek has since expanded its use to power customer communications across the entire lifecycle — from onboarding to retention.',
    stat: '90%',
    statLabel: 'customers helped by automated support',
    href: '#',
  },
  {
    company: 'TagPlus',
    description:
      'Commercial management system TagPlus turned to our platform to make its support more efficient and scalable, without having to increase headcount. The team is now achieving 90% CSAT.',
    stat: '5min',
    statLabel: 'average first-response time',
    href: '#',
  },
  {
    company: 'RateMyAgent',
    description:
      'Real estate agent ratings website RateMyAgent consolidated its marketing and support messaging to provide fast resolutions and create delightful experiences throughout the entire lifecycle.',
    stat: '80%',
    statLabel: 'reduction in median response time vs email',
    href: '#',
  },
]

export const Default: Story = {
  name: 'Default (Light)',
  args: {
    title: 'Customer success stories',
    subtitle: 'See how leading teams use our platform to drive measurable results across support, marketing, and growth.',
    items,
    variant: 'light',
  },
}

export const Dark: Story = {
  name: 'Dark variant',
  args: {
    title: 'Customer success stories',
    subtitle: 'See how leading teams use our platform to drive measurable results across support, marketing, and growth.',
    items,
    variant: 'dark',
  },
}

export const NoHeading: Story = {
  name: 'No heading',
  args: {
    items,
    variant: 'light',
  },
}

export const SingleCard: Story = {
  name: 'Single card',
  args: {
    title: 'A featured case study',
    items: [items[1]],
    variant: 'light',
  },
}

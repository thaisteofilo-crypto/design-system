import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResearchSection } from './ResearchSection'

const meta = {
  title: 'Design System/Sections/ResearchSection',
  component: ResearchSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof ResearchSection>

export default meta
type Story = StoryObj<typeof meta>

// ─── Shared fixtures ──────────────────────────────────────────────────────────

const timelineEvents = [
  {
    date: 'Mar 2023',
    title: 'First foundational voice model',
    description: 'Human-like synthesis at scale.',
  },
  {
    date: 'Aug 2023',
    title: 'Voice cloning v1',
    description: 'Clone any voice from 60 seconds of audio.',
  },
  {
    date: 'Jan 2024',
    title: 'Multilingual support',
    description: '29 languages with native-level prosody.',
  },
  {
    date: 'Jun 2024',
    title: 'Turbo latency model',
    description: 'Sub-300 ms end-to-end for real-time agents.',
  },
  {
    date: 'Nov 2024',
    title: 'Sound effects & music',
    description: 'Generative audio beyond speech.',
  },
  {
    date: 'Feb 2025',
    title: 'Expressive Mode for Agents',
    description: 'More expressive voice agents, built for real-world customer conversations.',
  },
]

const articles = [
  {
    date: 'Jan 2026',
    title: 'Introducing Scribe v2',
    href: '#',
  },
  {
    date: 'Aug 2025',
    title: 'Eleven Music is Here',
    href: '#',
  },
]

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    heading: 'Research that redefines human technology interaction',
    description:
      'Our vision is to make communication and creation with technology seamless. We build our own foundational models, beginning with the first human-like voice model and now extending far beyond voice.',
    timelineEvents,
    activeEventIndex: 5,
    bottomHeading:
      'Advancing research beyond voice into transcription, music, voice cloning, intelligent agents, and more.',
    bottomLink: { label: 'Learn more', href: '#' },
    articles,
    variant: 'light',
  },
}

export const EarlyTimeline: Story = {
  name: 'Early timeline position',
  args: {
    ...Default.args,
    activeEventIndex: 1,
  },
}

export const MidTimeline: Story = {
  name: 'Mid timeline position',
  args: {
    ...Default.args,
    activeEventIndex: 3,
  },
}

export const NoArticles: Story = {
  name: 'Timeline only (no articles)',
  args: {
    heading: 'A decade of language research',
    description:
      'From early transformer experiments to production-grade multimodal models — every milestone on one timeline.',
    timelineEvents,
    activeEventIndex: 2,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    ...Default.args,
    variant: 'dark',
  },
}

export const MinimalNoTimeline: Story = {
  name: 'Articles only (no timeline)',
  args: {
    heading: 'Latest from the lab',
    description:
      'Peer-reviewed papers, model cards, and engineering deep-dives published by our research team.',
    bottomHeading:
      'Read our full research catalogue — from speech synthesis to generative music.',
    bottomLink: { label: 'View all research', href: '#' },
    articles: [
      { date: 'Apr 2026', title: 'Neural codec language models at scale', href: '#' },
      { date: 'Feb 2026', title: 'Zero-shot voice adaptation without fine-tuning', href: '#' },
    ],
    variant: 'light',
  },
}

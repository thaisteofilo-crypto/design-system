import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeatureGallerySection } from './FeatureGallerySection'

const meta = {
  title: 'Design System/Sections/FeatureGallerySection',
  component: FeatureGallerySection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof FeatureGallerySection>

export default meta
type Story = StoryObj<typeof meta>

const items5 = [
  { label: 'Scan, records ideas' },
  { label: '7d+ battery life' },
  { label: 'Organize thoughts' },
  { label: 'Search for your notes' },
  { label: 'Chat with your knowledge' },
]

export const Default: Story = {
  args: {
    title: 'Product at a glance',
    subtitle: 'Everything you need, beautifully designed and ready to use.',
    items: items5,
    columns: 5,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    title: 'Product at a glance',
    subtitle: 'Everything you need, beautifully designed and ready to use.',
    items: items5,
    columns: 5,
    variant: 'dark',
  },
}

export const FourColumns: Story = {
  args: {
    title: 'Key features',
    items: [
      { label: 'Instant capture' },
      { label: 'Smart search' },
      { label: 'AI summaries' },
      { label: 'Offline mode' },
    ],
    columns: 4,
    variant: 'light',
  },
}

export const WithImages: Story = {
  args: {
    title: 'See it in action',
    subtitle: 'Real photos from real users.',
    items: [
      {
        src: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
        alt: 'Person using app on phone',
        label: 'Capture anywhere',
      },
      {
        src: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
        alt: 'Open book on table',
        label: 'Rich reading',
      },
      {
        src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&q=80',
        alt: 'Phone screen close-up',
        label: 'Beautiful UI',
      },
      {
        src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80',
        alt: 'Person thinking at desk',
        label: 'Think deeply',
      },
      {
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80',
        alt: 'Team collaborating',
        label: 'Share & collaborate',
      },
    ],
    columns: 5,
    variant: 'light',
  },
}

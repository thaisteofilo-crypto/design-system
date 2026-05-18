import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProductSpecSection } from './ProductSpecSection'

const meta = {
  title: 'Design System/Sections/ProductSpecSection',
  component: ProductSpecSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof ProductSpecSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultSpecs = [
  {
    label: 'Materials',
    value: 'High quality ABS and recyclable aluminum. Doubled injection molded.',
  },
  {
    label: 'Connectivity',
    value: 'Connects via Bluetooth. Some features require an internet connection. Notes remain available offline.',
  },
  {
    label: 'Battery',
    value: 'All week battery life, rechargeable via USB-C.',
  },
  {
    label: 'Availability',
    value: 'App on iOS and Android, shipping in North America first.',
  },
  {
    label: 'Storage',
    value: '8 GB onboard storage.',
  },
  {
    label: 'Weight',
    value: '34 g (without strap), 41 g (with strap).',
  },
]

export const Default: Story = {
  args: {
    videoHeading: 'Watch the keynote',
    specsHeading: 'Mark specifications',
    specs: defaultSpecs,
    variant: 'light',
  },
}

export const WithThumbnail: Story = {
  args: {
    videoHeading: 'Watch the keynote',
    thumbnailSrc: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    specsHeading: 'Mark specifications',
    specs: defaultSpecs,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    videoHeading: 'Watch the keynote',
    specsHeading: 'Mark specifications',
    specs: defaultSpecs,
    variant: 'dark',
  },
}

export const DarkWithThumbnail: Story = {
  args: {
    videoHeading: 'Watch the keynote',
    thumbnailSrc: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    specsHeading: 'Mark specifications',
    specs: defaultSpecs,
    variant: 'dark',
  },
}

export const FewSpecs: Story = {
  args: {
    videoHeading: 'See it in action',
    specsHeading: 'Technical details',
    specs: [
      { label: 'Materials', value: 'Recycled aluminum frame with Gorilla Glass display.' },
      { label: 'Battery', value: 'All week battery life, rechargeable via USB-C.' },
      { label: 'Weight', value: '34 g without strap.' },
      { label: 'Storage', value: '8 GB onboard.' },
    ],
    variant: 'light',
  },
}

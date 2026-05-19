import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, Clock, Archive } from 'lucide-react'

const meta: Meta<typeof Badge> = {
  title: 'Design System/UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'New',
    variant: 'default',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Beta',
    variant: 'secondary',
  },
}

export const Destructive: Story = {
  args: {
    children: 'Deprecated',
    variant: 'destructive',
  },
}

export const Outline: Story = {
  args: {
    children: 'v2.0.0',
    variant: 'outline',
  },
}

export const Ghost: Story = {
  args: {
    children: 'Draft',
    variant: 'ghost',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
}

export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Active</Badge>
      <Badge variant="secondary">Pending</Badge>
      <Badge variant="destructive">Error</Badge>
      <Badge variant="outline">Archived</Badge>
    </div>
  ),
}

/**
 * WCAG 2.1 SC 1.4.1 — Status MUST NOT be conveyed by colour alone.
 * Pair each badge with a text label and an icon so meaning is clear
 * to users with colour vision deficiencies.
 */
export const ColorIndependent: Story = {
  name: 'Color Independent (WCAG 1.4.1)',
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success">
        <CheckCircle className="size-3" aria-hidden="true" />
        Active
      </Badge>
      <Badge variant="secondary">
        <Clock className="size-3" aria-hidden="true" />
        Pending
      </Badge>
      <Badge variant="destructive">
        <XCircle className="size-3" aria-hidden="true" />
        Error
      </Badge>
      <Badge variant="outline">
        <Archive className="size-3" aria-hidden="true" />
        Archived
      </Badge>
    </div>
  ),
}

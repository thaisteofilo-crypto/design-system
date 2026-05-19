import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@/components/ui/button'
import { Mail, ChevronRight, Loader2, Trash2, Settings, Search } from 'lucide-react'

const meta: Meta<typeof Button> = {
  title: 'Design System/UI/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
    },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Get started',
    variant: 'default',
    size: 'default',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Learn more',
    variant: 'secondary',
  },
}

export const Outline: Story = {
  args: {
    children: 'View details',
    variant: 'outline',
  },
}

export const Ghost: Story = {
  args: {
    children: 'Cancel',
    variant: 'ghost',
  },
}

export const Destructive: Story = {
  args: {
    children: 'Delete account',
    variant: 'destructive',
  },
}

export const Link: Story = {
  args: {
    children: 'Read the docs',
    variant: 'link',
  },
}

export const SizeXs: Story = {
  args: {
    children: 'Extra small',
    size: 'xs',
  },
}

export const SizeSm: Story = {
  args: {
    children: 'Small',
    size: 'sm',
  },
}

export const SizeLg: Story = {
  args: {
    children: 'Large',
    size: 'lg',
  },
}

export const Icon: Story = {
  args: {
    size: 'icon',
    'aria-label': 'Próximo',
    children: <ChevronRight className="h-4 w-4" aria-hidden="true" />,
  },
}

/** WCAG 2.1 SC 1.1.1 — Icon-only buttons MUST have an accessible name via aria-label. */
export const IconOnly: Story = {
  name: 'Icon Only (aria-label required)',
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="icon" aria-label="Configurações">
        <Settings className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button size="icon" variant="outline" aria-label="Buscar">
        <Search className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button size="icon" variant="ghost" aria-label="Excluir item">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </Button>
      <Button size="icon" variant="destructive" aria-label="Remover permanentemente">
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  ),
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Mail className="h-4 w-4" />
        Send email
      </>
    ),
  },
}

export const Loading: Story = {
  args: {
    disabled: true,
    children: (
      <>
        <Loader2 className="h-4 w-4 animate-spin" />
        Processing...
      </>
    ),
  },
}

export const Disabled: Story = {
  args: {
    children: 'Unavailable',
    disabled: true,
  },
}

export const DestructiveWithIcon: Story = {
  args: {
    variant: 'destructive',
    children: (
      <>
        <Trash2 className="h-4 w-4" />
        Remove item
      </>
    ),
  },
}

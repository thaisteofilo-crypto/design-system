import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

const meta: Meta<typeof Toaster> = {
  title: 'Design System/UI/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Button onClick={() => toast('Your message has been sent.')}>
      Show toast
    </Button>
  ),
}

export const Success: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast.success('Changes saved successfully!', {
          description: 'Your profile has been updated.',
        })
      }
    >
      Success toast
    </Button>
  ),
}

export const Error: Story = {
  render: () => (
    <Button
      variant="destructive"
      onClick={() =>
        toast.error('Something went wrong.', {
          description: 'Unable to process your request. Please try again.',
        })
      }
    >
      Error toast
    </Button>
  ),
}

export const Warning: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.warning('Storage almost full.', {
          description: "You've used 90% of your 5 GB storage limit.",
        })
      }
    >
      Warning toast
    </Button>
  ),
}

export const Info: Story = {
  render: () => (
    <Button
      variant="secondary"
      onClick={() =>
        toast.info('New version available.', {
          description: 'Version 3.1.0 includes new components and bug fixes.',
        })
      }
    >
      Info toast
    </Button>
  ),
}

export const Loading: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() => {
        const id = toast.loading('Uploading files...')
        setTimeout(() => {
          toast.success('Upload complete!', { id })
        }, 2500)
      }}
    >
      Loading toast
    </Button>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('Event deleted.', {
          action: {
            label: 'Undo',
            onClick: () => toast.success('Event restored.'),
          },
        })
      }
    >
      Toast with action
    </Button>
  ),
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => toast('Default toast')}>
        Default
      </Button>
      <Button size="sm" onClick={() => toast.success('Success!')}>
        Success
      </Button>
      <Button size="sm" onClick={() => toast.error('Error!')}>
        Error
      </Button>
      <Button size="sm" onClick={() => toast.warning('Warning!')}>
        Warning
      </Button>
      <Button size="sm" onClick={() => toast.info('Info!')}>
        Info
      </Button>
    </div>
  ),
}

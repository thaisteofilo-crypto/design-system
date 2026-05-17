import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  InfoIcon,
  TriangleAlertIcon,
  CircleCheckIcon,
  OctagonXIcon,
} from 'lucide-react'

const meta: Meta<typeof Alert> = {
  title: 'Design System/UI/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert className="w-96">
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components to your project using the CLI or by copying the
        source code directly.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-96">
      <AlertTitle>Session expired</AlertTitle>
      <AlertDescription>
        Your session has expired. Please sign in again to continue working.
      </AlertDescription>
    </Alert>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Alert className="w-96">
      <InfoIcon />
      <AlertTitle>Information</AlertTitle>
      <AlertDescription>
        A new software update is available. Download it to get the latest
        features and security improvements.
      </AlertDescription>
    </Alert>
  ),
}

export const DestructiveWithIcon: Story = {
  render: () => (
    <Alert variant="destructive" className="w-96">
      <OctagonXIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        We could not process your payment. Please check your card details and
        try again.
      </AlertDescription>
    </Alert>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Alert className="w-96">
      <InfoIcon />
      <AlertTitle>New version available</AlertTitle>
      <AlertDescription>
        Version 3.0 is out with new components and improved performance.
      </AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Update now
        </Button>
      </AlertAction>
    </Alert>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-96">
      <Alert>
        <CircleCheckIcon />
        <AlertTitle>Changes saved</AlertTitle>
        <AlertDescription>Your profile has been updated successfully.</AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>Maintenance scheduled</AlertTitle>
        <AlertDescription>
          Planned downtime on Saturday at 2am UTC for 30 minutes.
        </AlertDescription>
      </Alert>
      <Alert>
        <TriangleAlertIcon />
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>
          You've used 90% of your storage. Consider upgrading your plan.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <OctagonXIcon />
        <AlertTitle>Account suspended</AlertTitle>
        <AlertDescription>
          Your account has been suspended due to unusual activity.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

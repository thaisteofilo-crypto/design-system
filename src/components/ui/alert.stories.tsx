import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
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
      <InfoIcon aria-hidden="true" />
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
      <OctagonXIcon aria-hidden="true" />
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
    </Alert>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-96">
      <Alert variant="success">
        <CircleCheckIcon aria-hidden="true" />
        <AlertTitle>Changes saved</AlertTitle>
        <AlertDescription>Your profile has been updated successfully.</AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon aria-hidden="true" />
        <AlertTitle>Maintenance scheduled</AlertTitle>
        <AlertDescription>
          Planned downtime on Saturday at 2am UTC for 30 minutes.
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon aria-hidden="true" />
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>
          You've used 90% of your storage. Consider upgrading your plan.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <OctagonXIcon aria-hidden="true" />
        <AlertTitle>Account suspended</AlertTitle>
        <AlertDescription>
          Your account has been suspended due to unusual activity.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

/**
 * WCAG 2.1 SC 4.1.3 — Status messages must be announced without focus.
 * The Alert component uses role="status" (polite) for informational variants
 * and role="alert" (assertive) for destructive. This story demonstrates both.
 */
export const LiveRegions: Story = {
  name: 'Live Regions (WCAG 4.1.3)',
  render: () => (
    <div className="flex flex-col gap-3 w-96">
      <p className="text-xs text-[#1A6872] font-mono">
        role="status" aria-live="polite" — informational variants
      </p>
      <Alert variant="success">
        <CircleCheckIcon aria-hidden="true" />
        <AlertTitle>Upload complete</AlertTitle>
        <AlertDescription>Your file has been processed.</AlertDescription>
      </Alert>
      <p className="text-xs text-[#C72211] font-mono mt-2">
        role="alert" aria-live="assertive" — destructive variant
      </p>
      <Alert variant="destructive">
        <OctagonXIcon aria-hidden="true" />
        <AlertTitle>Session expired</AlertTitle>
        <AlertDescription>Please sign in again to continue.</AlertDescription>
      </Alert>
    </div>
  ),
}

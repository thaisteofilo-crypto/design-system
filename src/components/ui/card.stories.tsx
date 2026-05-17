import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Card> = {
  title: 'Design System/UI/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Workspace settings</CardTitle>
        <CardDescription>
          Manage your workspace preferences and team access controls.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Changes to workspace settings will apply to all members of your
          organization immediately.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1">
          Cancel
        </Button>
        <Button className="flex-1">Save changes</Button>
      </CardFooter>
    </Card>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>API Usage</CardTitle>
        <CardDescription>Track your monthly API consumption.</CardDescription>
        <CardAction>
          <Badge variant="secondary">72% used</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold">72,481</p>
        <p className="text-xs text-muted-foreground">of 100,000 requests</p>
      </CardContent>
    </Card>
  ),
}

export const LoginCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Sign in to your account</CardTitle>
        <CardDescription>
          Enter your credentials to access the dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="card-email">Email</Label>
          <Input id="card-email" type="email" placeholder="name@company.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="card-password">Password</Label>
          <Input id="card-password" type="password" placeholder="••••••••" />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Sign in</Button>
      </CardFooter>
    </Card>
  ),
}

export const StatCards: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {[
        { label: 'Total Users', value: '24,891', change: '+14%' },
        { label: 'Revenue', value: '$82.4k', change: '+9%' },
        { label: 'Conversion', value: '4.7%', change: '+1.2%' },
      ].map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-2xl">{stat.value}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-green-600">{stat.change} this month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
}

export const SmallSize: Story = {
  render: () => (
    <Card size="sm" className="w-72">
      <CardHeader>
        <CardTitle>Quick note</CardTitle>
        <CardDescription>Compact card variant</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          This card uses the small size variant with tighter spacing.
        </p>
      </CardContent>
    </Card>
  ),
}

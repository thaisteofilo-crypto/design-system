import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'

const meta: Meta<typeof Label> = {
  title: 'Design System/UI/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Email address',
  },
}

export const WithInput: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64">
      <Label htmlFor="email-label-demo">Email address</Label>
      <Input id="email-label-demo" type="email" placeholder="name@company.com" />
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms-label-demo" />
      <Label htmlFor="terms-label-demo">
        I agree to the terms and conditions
      </Label>
    </div>
  ),
}

export const Required: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64">
      <Label htmlFor="required-demo">
        Full name <span className="text-destructive">*</span>
      </Label>
      <Input id="required-demo" placeholder="John Doe" />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="group flex flex-col gap-1.5 w-64" data-disabled="true">
      <Label htmlFor="disabled-label-demo">Username</Label>
      <Input id="disabled-label-demo" placeholder="johndoe" disabled />
    </div>
  ),
}

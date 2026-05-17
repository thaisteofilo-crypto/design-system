import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Select> = {
  title: 'Design System/UI/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-framework">Framework</Label>
      <Select>
        <SelectTrigger id="select-framework" className="w-48">
          <SelectValue placeholder="Select a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="react">React</SelectItem>
          <SelectItem value="vue">Vue</SelectItem>
          <SelectItem value="svelte">Svelte</SelectItem>
          <SelectItem value="solid">Solid</SelectItem>
          <SelectItem value="angular">Angular</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithGroups: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-timezone">Timezone</Label>
      <Select>
        <SelectTrigger id="select-timezone" className="w-56">
          <SelectValue placeholder="Select a timezone" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Americas</SelectLabel>
            <SelectItem value="est">Eastern (UTC-5)</SelectItem>
            <SelectItem value="cst">Central (UTC-6)</SelectItem>
            <SelectItem value="pst">Pacific (UTC-8)</SelectItem>
            <SelectItem value="brt">Brasilia (UTC-3)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="gmt">London (UTC+0)</SelectItem>
            <SelectItem value="cet">Berlin (UTC+1)</SelectItem>
            <SelectItem value="msk">Moscow (UTC+3)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithDefaultValue: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-default">Framework</Label>
      <Select defaultValue="react">
        <SelectTrigger id="select-default" className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="react">React</SelectItem>
          <SelectItem value="vue">Vue</SelectItem>
          <SelectItem value="svelte">Svelte</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Small: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-status">Status</Label>
      <Select>
        <SelectTrigger id="select-status" size="sm" className="w-40">
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-disabled">Plan</Label>
      <Select disabled>
        <SelectTrigger id="select-disabled" className="w-48">
          <SelectValue placeholder="Not available" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="opt">Option</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const WithDisabledItem: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="select-plan">Plan</Label>
      <Select>
        <SelectTrigger id="select-plan" className="w-48">
          <SelectValue placeholder="Select a plan" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise" disabled>
            Enterprise (contact us)
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}

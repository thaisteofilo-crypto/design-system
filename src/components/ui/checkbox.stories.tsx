import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Checkbox> = {
  title: 'Design System/UI/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="newsletter" />
      <Label htmlFor="newsletter">Subscribe to newsletter</Label>
    </div>
  ),
}

/**
 * Keyboard navigation:
 * - Tab moves focus to the checkbox.
 * - Space toggles checked/unchecked.
 * - The checkbox exposes aria-checked to screen readers.
 * - When indeterminate, aria-checked="mixed" is announced.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="kbd-cb-1" />
        <Label htmlFor="kbd-cb-1">Tab here, then Space to toggle</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="kbd-cb-2" defaultChecked />
        <Label htmlFor="kbd-cb-2">Already checked — Space unchecks</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="kbd-cb-3" disabled />
        <Label htmlFor="kbd-cb-3" className="opacity-50">Disabled — skipped by Tab</Label>
      </div>
    </div>
  ),
}

export const CheckboxList: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {[
        { id: 'design', label: 'Design updates' },
        { id: 'product', label: 'Product announcements' },
        { id: 'security', label: 'Security alerts', checked: true },
        { id: 'marketing', label: 'Marketing emails', disabled: true },
      ].map((item) => (
        <div key={item.id} className="flex items-center gap-2">
          <Checkbox
            id={item.id}
            defaultChecked={item.checked}
            disabled={item.disabled}
          />
          <Label htmlFor={item.id}>{item.label}</Label>
        </div>
      ))}
    </div>
  ),
}

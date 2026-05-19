import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Switch> = {
  title: 'Design System/UI/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['default', 'sm'],
    },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    size: 'default',
  },
}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
  },
}

export const SmallChecked: Story = {
  args: {
    size: 'sm',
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
      <Switch id="dark-mode" />
      <Label htmlFor="dark-mode">Enable dark mode</Label>
    </div>
  ),
}

/**
 * Keyboard navigation:
 * - Tab moves focus to the switch.
 * - Space toggles on/off.
 * - role="switch" and aria-checked are announced by screen readers.
 * - The associated Label (via htmlFor) provides the accessible name.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      <div className="flex items-center justify-between">
        <Label htmlFor="kbd-sw-1">Tab here, Space to toggle</Label>
        <Switch id="kbd-sw-1" />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="kbd-sw-2">Pre-enabled setting</Label>
        <Switch id="kbd-sw-2" defaultChecked />
      </div>
    </div>
  ),
}

export const SettingsList: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      {[
        { id: 'notifications', label: 'Push notifications', checked: true },
        { id: 'emails', label: 'Email digest', checked: false },
        { id: 'analytics', label: 'Usage analytics', checked: true },
        { id: 'beta', label: 'Beta features', checked: false, disabled: true },
      ].map((item) => (
        <div key={item.id} className="flex items-center justify-between">
          <Label htmlFor={item.id}>{item.label}</Label>
          <Switch
            id={item.id}
            defaultChecked={item.checked}
            disabled={item.disabled}
          />
        </div>
      ))}
    </div>
  ),
}

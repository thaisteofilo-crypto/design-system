import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof RadioGroup> = {
  title: 'Design System/UI/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-1">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-1" id="r1" />
        <Label htmlFor="r1">Option one</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-2" id="r2" />
        <Label htmlFor="r2">Option two</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="option-3" id="r3" />
        <Label htmlFor="r3">Option three</Label>
      </div>
    </RadioGroup>
  ),
}

export const PlanSelector: Story = {
  render: () => (
    <RadioGroup defaultValue="pro" className="gap-3">
      {[
        {
          value: 'free',
          label: 'Free',
          description: '5 projects, 1 GB storage',
        },
        {
          value: 'pro',
          label: 'Pro',
          description: 'Unlimited projects, 100 GB storage',
        },
        {
          value: 'enterprise',
          label: 'Enterprise',
          description: 'Custom limits and SLA',
        },
      ].map((plan) => (
        <div
          key={plan.value}
          className="flex items-start gap-3 rounded-lg border p-3"
        >
          <RadioGroupItem value={plan.value} id={`plan-${plan.value}`} className="mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <Label htmlFor={`plan-${plan.value}`} className="font-medium">
              {plan.label}
            </Label>
            <p className="text-xs text-muted-foreground">{plan.description}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="light" className="flex flex-row gap-4">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="light" id="theme-light" />
        <Label htmlFor="theme-light">Light</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="dark" id="theme-dark" />
        <Label htmlFor="theme-dark">Dark</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="system" id="theme-system" />
        <Label htmlFor="theme-system">System</Label>
      </div>
    </RadioGroup>
  ),
}

/**
 * Keyboard navigation:
 * - Tab moves focus into the radio group (to the selected or first item).
 * - Arrow keys (↑ ↓ or ← →) move between options and select them.
 * - Tab from the group moves focus out — arrow keys stay within the group.
 * - The group has aria-labelledby linking to its visible label.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <p id="kbd-rg-label" className="text-sm font-medium">
        Tab into the group, then use arrow keys
      </p>
      <RadioGroup defaultValue="option-1" aria-labelledby="kbd-rg-label">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="option-1" id="kbd-r1" />
          <Label htmlFor="kbd-r1">First option</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="option-2" id="kbd-r2" />
          <Label htmlFor="kbd-r2">Second option</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="option-3" id="kbd-r3" />
          <Label htmlFor="kbd-r3">Third option</Label>
        </div>
      </RadioGroup>
    </div>
  ),
}

export const WithDisabledItem: Story = {
  render: () => (
    <RadioGroup defaultValue="monthly">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="monthly" id="billing-monthly" />
        <Label htmlFor="billing-monthly">Monthly billing</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="yearly" id="billing-yearly" />
        <Label htmlFor="billing-yearly">Yearly billing (save 20%)</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="custom" id="billing-custom" disabled />
        <Label htmlFor="billing-custom" className="opacity-50">
          Custom period (Enterprise only)
        </Label>
      </div>
    </RadioGroup>
  ),
}

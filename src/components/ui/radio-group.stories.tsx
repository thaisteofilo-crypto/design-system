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

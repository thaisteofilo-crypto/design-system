import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Textarea> = {
  title: 'Design System/UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Write your message here...',
    className: 'w-72',
    'aria-label': 'Mensagem',
  },
}

export const WithValue: Story = {
  args: {
    defaultValue:
      'This component is built with @base-ui/react primitives and styled with Tailwind CSS v4. It supports field-sizing-content so it grows automatically with the content.',
    className: 'w-72',
    'aria-label': 'Descrição do componente',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'This field is disabled',
    disabled: true,
    className: 'w-72',
    'aria-label': 'Campo desabilitado',
  },
}

export const Invalid: Story = {
  args: {
    placeholder: 'Please provide a description',
    'aria-invalid': true,
    className: 'w-72',
    'aria-label': 'Descrição (obrigatório)',
  },
}

export const WithRows: Story = {
  args: {
    placeholder: 'Enter your feedback...',
    rows: 6,
    className: 'w-72',
    'aria-label': 'Feedback',
  },
}

/**
 * WCAG 2.1 SC 1.3.1, 3.3.2 — Prefer an explicit visible <Label> over aria-label alone.
 * This story demonstrates the recommended pattern.
 */
export const WithLabel: Story = {
  name: 'With Label (WCAG 1.3.1)',
  render: () => (
    <div className="flex flex-col gap-1.5 w-72">
      <Label htmlFor="textarea-feedback">
        Your feedback <span className="text-[#C72211]" aria-hidden="true">*</span>
        <span className="sr-only">(obrigatório)</span>
      </Label>
      <Textarea
        id="textarea-feedback"
        placeholder="Tell us what you think..."
        aria-required="true"
      />
    </div>
  ),
}

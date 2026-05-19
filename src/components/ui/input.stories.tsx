import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Input> = {
  title: 'Design System/UI/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    className: 'w-64',
  },
}

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'name@company.com',
    className: 'w-64',
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: '••••••••',
    className: 'w-64',
  },
}

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Search components...',
    className: 'w-64',
  },
}

export const WithValue: Story = {
  args: {
    defaultValue: 'thais@overlens.com.br',
    type: 'email',
    className: 'w-64',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'This field is disabled',
    disabled: true,
    className: 'w-64',
  },
}

export const Invalid: Story = {
  args: {
    placeholder: 'Invalid input',
    'aria-invalid': true,
    className: 'w-64',
  },
}

export const FileUpload: Story = {
  args: {
    type: 'file',
    className: 'w-64',
  },
}

/**
 * WCAG 2.1 SC 1.3.1, 3.3.2 — Every input MUST be associated with a visible label
 * via htmlFor/id. Never rely solely on placeholder text as a label.
 */
export const WithLabel: Story = {
  name: 'With Label (WCAG 1.3.1)',
  render: () => (
    <div className="flex flex-col gap-4 w-64">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="a11y-email">Email address</Label>
        <Input id="a11y-email" type="email" placeholder="name@company.com" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="a11y-required">
          Full name <span className="text-[#C72211]" aria-hidden="true">*</span>
          <span className="sr-only">(obrigatório)</span>
        </Label>
        <Input id="a11y-required" type="text" placeholder="Jane Doe" aria-required="true" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="a11y-invalid">
          Username
        </Label>
        <Input
          id="a11y-invalid"
          type="text"
          defaultValue="invalid user!"
          aria-invalid="true"
          aria-describedby="a11y-invalid-error"
        />
        <p id="a11y-invalid-error" className="text-xs text-[#C72211]" role="alert">
          Username may only contain letters, numbers, and underscores.
        </p>
      </div>
    </div>
  ),
}

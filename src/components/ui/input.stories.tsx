import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@/components/ui/input'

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

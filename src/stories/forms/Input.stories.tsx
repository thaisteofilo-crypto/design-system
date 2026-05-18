import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@/components/ui/input'

const meta = {
  title: 'Forms/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Digite seu e-mail...',
    type: 'email',
  },
}

export const WithValue: Story = {
  args: {
    defaultValue: 'john@example.com',
    type: 'email',
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Senha',
  },
}

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Pesquisar...',
  },
}

export const File: Story = {
  args: {
    type: 'file',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Campo desabilitado',
    disabled: true,
  },
}

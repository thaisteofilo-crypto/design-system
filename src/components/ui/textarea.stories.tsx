import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from '@/components/ui/textarea'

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

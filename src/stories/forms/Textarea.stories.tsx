import type { Meta, StoryObj } from '@storybook/react-vite'
import { Textarea } from '@/components/ui/textarea'

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    'aria-label': 'Campo de texto',
  },
}

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Digite sua mensagem aqui...',
    'aria-label': 'Mensagem',
  },
}

export const WithValue: Story = {
  args: {
    defaultValue: 'Este é um texto de exemplo no textarea. Ele pode conter múltiplas linhas de conteúdo.',
    'aria-label': 'Texto de exemplo',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Textarea desabilitado',
    disabled: true,
    'aria-label': 'Campo desabilitado',
  },
}

export const Resizable: Story = {
  args: {
    placeholder: 'Textarea redimensionável (arraste o canto)',
    rows: 5,
    style: { resize: 'both' },
    'aria-label': 'Textarea redimensionável',
  },
}

export const NoResize: Story = {
  args: {
    placeholder: 'Textarea sem redimensionamento',
    style: { resize: 'none' },
    rows: 4,
    'aria-label': 'Textarea sem redimensionamento',
  },
}

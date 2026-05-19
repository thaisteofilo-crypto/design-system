import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContactSection } from './ContactSection'

const meta = {
  title: 'Design System/Sections/ContactSection',
  component: ContactSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['light', 'dark'] },
    showSubject: { control: 'boolean' },
  },
} satisfies Meta<typeof ContactSection>

export default meta
type Story = StoryObj<typeof meta>

const channels = [
  {
    type: 'email' as const,
    label: 'E-mail',
    value: 'ola@thais.design',
    href: 'mailto:ola@thais.design',
  },
  {
    type: 'phone' as const,
    label: 'Telefone',
    value: '+55 11 99999-9999',
    href: 'tel:+5511999999999',
  },
  {
    type: 'address' as const,
    label: 'Endereço',
    value: 'Av. Paulista 1000, São Paulo — SP',
  },
]

export const Light: Story = {
  args: {
    badge: 'Fale com a gente',
    title: 'Conte o que você precisa',
    subtitle:
      'Time de produto disponível em horário comercial. Resposta em até 1 dia útil.',
    channels,
    ctaLabel: 'Enviar mensagem',
    variant: 'light',
    showSubject: true,
  },
}

export const Dark: Story = {
  args: {
    badge: 'Fale com a gente',
    title: 'Conte o que você precisa',
    subtitle:
      'Time de produto disponível em horário comercial. Resposta em até 1 dia útil.',
    channels,
    ctaLabel: 'Enviar mensagem',
    variant: 'dark',
    showSubject: true,
  },
}

export const LightEmailOnly: Story = {
  name: 'Light — apenas e-mail',
  args: {
    badge: 'Contato',
    title: 'Vamos conversar?',
    subtitle: 'Resposta direta da liderança em até 24h.',
    channels: [channels[0]],
    variant: 'light',
    showSubject: false,
  },
}

export const NoSubject: Story = {
  name: 'Light — sem campo de assunto',
  args: {
    badge: 'Suporte',
    title: 'Precisa de ajuda?',
    subtitle: 'Time de suporte 24/7 para clientes em qualquer plano.',
    channels: channels.slice(0, 2),
    variant: 'light',
    showSubject: false,
  },
}

export const MinimalDark: Story = {
  name: 'Dark — minimal (só formulário)',
  args: {
    title: 'Vamos trabalhar juntos',
    subtitle: 'Envie sua mensagem e retornamos rápido.',
    variant: 'dark',
    showSubject: true,
  },
}

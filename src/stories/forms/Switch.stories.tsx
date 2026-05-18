import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Forms/Switch',
  component: Switch,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="switch-off" />
      <Label htmlFor="switch-off">Desativado</Label>
    </div>
  ),
}

export const On: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="switch-on" defaultChecked />
      <Label htmlFor="switch-on">Ativado</Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Switch id="disabled-off" disabled />
        <Label htmlFor="disabled-off" className="opacity-50">
          Desabilitado (off)
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="disabled-on" disabled defaultChecked />
        <Label htmlFor="disabled-on" className="opacity-50">
          Desabilitado (on)
        </Label>
      </div>
    </div>
  ),
}

export const Interactive: Story = {
  render: () => {
    const [enabled, setEnabled] = React.useState(false)
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Switch
            id="interactive-switch"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
          <Label htmlFor="interactive-switch">
            Notificações: {enabled ? 'Ativadas' : 'Desativadas'}
          </Label>
        </div>
        <p className="text-muted-foreground text-xs">
          Clique no switch para alternar o estado
        </p>
      </div>
    )
  },
}

export const MultipleSettings: Story = {
  render: () => {
    const settings = [
      { id: 'notifications', label: 'Notificações push', defaultValue: true },
      { id: 'emails', label: 'E-mails de marketing', defaultValue: false },
      { id: 'sms', label: 'Mensagens SMS', defaultValue: false },
      { id: 'updates', label: 'Atualizações do sistema', defaultValue: true },
    ]
    return (
      <div className="flex flex-col gap-4 w-72">
        <p className="text-sm font-medium">Preferências de comunicação</p>
        {settings.map((setting) => (
          <div key={setting.id} className="flex items-center justify-between">
            <Label htmlFor={setting.id} className="flex-1 cursor-pointer">
              {setting.label}
            </Label>
            <Switch id={setting.id} defaultChecked={setting.defaultValue} />
          </div>
        ))}
      </div>
    )
  },
}

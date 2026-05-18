import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from '@/components/ui/avatar'

const meta = {
  title: 'Overlays/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const WithImage: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
      <AvatarFallback>SC</AvatarFallback>
    </Avatar>
  ),
}

export const FallbackOnly: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="/broken-image.png" alt="usuário" />
      <AvatarFallback>MS</AvatarFallback>
    </Avatar>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn sm" />
        <AvatarFallback>P</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn default" />
        <AvatarFallback>M</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn lg" />
        <AvatarFallback>G</AvatarFallback>
      </Avatar>
    </div>
  ),
}

export const FallbackWithInitials: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {[
        { initials: 'AB', label: 'Ana Beatriz' },
        { initials: 'CE', label: 'Carlos Eduardo' },
        { initials: 'FL', label: 'Fernanda Lima' },
        { initials: 'GS', label: 'Gabriel Santos' },
      ].map((user) => (
        <div key={user.initials} className="flex flex-col items-center gap-1">
          <Avatar>
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{user.label.split(' ')[0]}</span>
        </div>
      ))}
    </div>
  ),
}

export const WithBadge: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center gap-1">
        <Avatar size="lg">
          <AvatarImage src="https://github.com/shadcn.png" alt="online" />
          <AvatarFallback>ON</AvatarFallback>
          <AvatarBadge className="bg-green-500" />
        </Avatar>
        <span className="text-xs text-muted-foreground">Online</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Avatar size="lg">
          <AvatarFallback>OF</AvatarFallback>
          <AvatarBadge className="bg-muted-foreground" />
        </Avatar>
        <span className="text-xs text-muted-foreground">Offline</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Avatar size="lg">
          <AvatarFallback>OC</AvatarFallback>
          <AvatarBadge className="bg-yellow-500" />
        </Avatar>
        <span className="text-xs text-muted-foreground">Ocupado</span>
      </div>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <AvatarGroup>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="user 1" />
          <AvatarFallback>U1</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>CE</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>FL</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
      <p className="text-xs text-muted-foreground">7 membros neste projeto</p>
    </div>
  ),
}

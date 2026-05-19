import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Design System/UI/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
      <AvatarFallback>SC</AvatarFallback>
    </Avatar>
  ),
}

export const WithFallback: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="/broken-image.png" alt="User" />
      <AvatarFallback>TT</AvatarFallback>
    </Avatar>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
}

export const WithBadge: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {/* AvatarBadge MUST have aria-label to convey status to screen readers */}
      <Avatar size="sm" aria-label="Jane Doe — online">
        <AvatarFallback aria-hidden="true">JD</AvatarFallback>
        <AvatarBadge aria-label="online" />
      </Avatar>
      <Avatar aria-label="Jane Doe — online">
        <AvatarFallback aria-hidden="true">JD</AvatarFallback>
        <AvatarBadge aria-label="online" />
      </Avatar>
      <Avatar size="lg" aria-label="Jane Doe — online">
        <AvatarFallback aria-hidden="true">JD</AvatarFallback>
        <AvatarBadge aria-label="online" />
      </Avatar>
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    // AvatarGroup has role="group" + aria-label for screen readers
    <AvatarGroup aria-label="Membros do projeto: shadcn, TT, AB, CD e 5 outros">
      <Avatar aria-label="shadcn">
        <AvatarImage src="https://github.com/shadcn.png" alt="" />
        <AvatarFallback aria-hidden="true">SC</AvatarFallback>
      </Avatar>
      <Avatar aria-label="TT">
        <AvatarFallback aria-hidden="true">TT</AvatarFallback>
      </Avatar>
      <Avatar aria-label="AB">
        <AvatarFallback aria-hidden="true">AB</AvatarFallback>
      </Avatar>
      <Avatar aria-label="CD">
        <AvatarFallback aria-hidden="true">CD</AvatarFallback>
      </Avatar>
      <AvatarGroupCount aria-label="+5 outros membros">+5</AvatarGroupCount>
    </AvatarGroup>
  ),
}

export const LargeGroup: Story = {
  render: () => (
    <AvatarGroup aria-label="Membros: Ana, Ben, Cara, Dom e 12 outros">
      {['Ana', 'Ben', 'Cara', 'Dom'].map((name) => (
        <Avatar key={name} size="lg" aria-label={name}>
          <AvatarFallback aria-hidden="true">
            {name[0]}
            {name[1]}
          </AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount aria-label="+12 outros membros">+12</AvatarGroupCount>
    </AvatarGroup>
  ),
}

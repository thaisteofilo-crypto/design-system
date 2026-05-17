import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { InfoIcon, HelpCircleIcon, CopyIcon } from 'lucide-react'

const meta: Meta<typeof Tooltip> = {
  title: 'Design System/UI/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
        <TooltipContent>This action saves your progress</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const TopPlacement: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon"><InfoIcon /></Button>} />
        <TooltipContent side="top">Shows additional information</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const BottomPlacement: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Bottom tooltip</Button>} />
        <TooltipContent side="bottom">Appears below the element</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const LeftPlacement: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Left tooltip</Button>} />
        <TooltipContent side="left">Appears to the left</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const RightPlacement: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Right tooltip</Button>} />
        <TooltipContent side="right">Appears to the right</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export const OnIconButton: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon"><HelpCircleIcon /></Button>} />
          <TooltipContent>Get help</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon"><CopyIcon /></Button>} />
          <TooltipContent>Copy to clipboard</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon"><InfoIcon /></Button>} />
          <TooltipContent>More information</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
}

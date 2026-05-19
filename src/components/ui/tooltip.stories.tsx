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
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="More information"><InfoIcon aria-hidden="true" /></Button>} />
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
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Get help"><HelpCircleIcon aria-hidden="true" /></Button>} />
          <TooltipContent>Get help</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Copy to clipboard"><CopyIcon aria-hidden="true" /></Button>} />
          <TooltipContent>Copy to clipboard</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="More information"><InfoIcon aria-hidden="true" /></Button>} />
          <TooltipContent>More information</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
}

/**
 * Keyboard navigation:
 * - Tab moves focus to the trigger button.
 * - When focused, the tooltip appears automatically after the delay.
 * - Escape hides the tooltip while keeping focus on the trigger.
 * - The tooltip text is associated via aria-describedby on the trigger.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Focus me to see tooltip</Button>} />
        <TooltipContent>
          This tooltip is shown on focus — accessible to keyboard users
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

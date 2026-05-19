import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Popover> = {
  title: 'Design System/UI/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Quick settings</PopoverTitle>
          <PopoverDescription>
            Adjust your preferences without leaving the page.
          </PopoverDescription>
        </PopoverHeader>
        <p className="text-sm text-muted-foreground">
          Popover content goes here. You can add forms, links, or any other
          interactive elements.
        </p>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button>Edit dimensions</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Canvas size</PopoverTitle>
          <PopoverDescription>Set the width and height in pixels.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor="pop-width">Width (px)</Label>
            <Input id="pop-width" type="number" defaultValue="1920" />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="pop-height">Height (px)</Label>
            <Input id="pop-height" type="number" defaultValue="1080" />
          </div>
          <Button size="sm" className="w-full">
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const TopSide: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Top popover</Button>} />
      <PopoverContent side="top">
        <PopoverHeader>
          <PopoverTitle>Tip</PopoverTitle>
        </PopoverHeader>
        <p className="text-sm text-muted-foreground">
          This popover appears above the trigger element.
        </p>
      </PopoverContent>
    </Popover>
  ),
}

export const RightSide: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost">What is this?</Button>} />
      <PopoverContent side="right">
        <PopoverHeader>
          <PopoverTitle>Usage analytics</PopoverTitle>
          <PopoverDescription>
            Track how often each component is used across your design system.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

/**
 * Keyboard navigation:
 * - Enter / Space on the trigger opens the popover.
 * - Tab moves focus into the popover content.
 * - Escape closes the popover and returns focus to the trigger.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Open popover (try Esc)</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Keyboard accessible popover</PopoverTitle>
          <PopoverDescription>Tab moves focus inside. Escape closes.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor="kbd-pop-input">Input inside popover</Label>
          <Input id="kbd-pop-input" placeholder="Focus lands here" />
          <Button size="sm" className="w-full">Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const SimpleInfo: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button size="sm" variant="secondary">Details</Button>} />
      <PopoverContent>
        <p className="text-sm font-medium">Instrument Serif</p>
        <p className="text-sm text-muted-foreground">
          Variable font, 400–700 weight. Used for headings and display text in
          the design system.
        </p>
      </PopoverContent>
    </Popover>
  ),
}

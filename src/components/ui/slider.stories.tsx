import type { Meta, StoryObj } from '@storybook/react-vite'
import { Slider } from '@/components/ui/slider'

const meta: Meta<typeof Slider> = {
  title: 'Design System/UI/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  render: () => (
    <div style={{ width: 256 }}>
      <Slider defaultValue={[40]} min={0} max={100} aria-label="Volume" />
    </div>
  ),
}

export const Range: Story = {
  render: () => (
    <div style={{ width: 256 }}>
      <Slider defaultValue={[20, 80]} min={0} max={100} aria-label="Price range" />
    </div>
  ),
}

export const WithStep: Story = {
  render: () => (
    <div style={{ width: 256 }}>
      <Slider defaultValue={[25]} min={0} max={100} step={25} aria-label="Step" />
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: 256 }} className="space-y-3">
      <div className="flex justify-between text-sm">
        <label htmlFor="volume-slider" className="font-medium">Volume</label>
        <span className="text-muted-foreground">70%</span>
      </div>
      <Slider id="volume-slider" defaultValue={[70]} min={0} max={100} aria-label="Volume" />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div style={{ width: 256 }}>
      <Slider defaultValue={[50]} disabled aria-label="Disabled slider" />
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="h-40 flex justify-center">
      <Slider defaultValue={[60]} orientation="vertical" aria-label="Vertical slider" />
    </div>
  ),
}

/**
 * Keyboard navigation:
 * - Tab moves focus to the slider thumb.
 * - ← / → (or ↑ / ↓ for vertical) increment/decrement the value.
 * - Home moves to min; End moves to max.
 * - Page Up / Page Down jump by larger steps (typically 10% of range).
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <div style={{ width: 256 }} className="space-y-3">
      <div className="flex justify-between text-sm">
        <label htmlFor="kbd-slider" className="font-medium">Brightness</label>
        <span className="text-muted-foreground">Use ← → to adjust</span>
      </div>
      <Slider
        id="kbd-slider"
        defaultValue={[50]}
        min={0}
        max={100}
        aria-label="Brightness"
        aria-valuetext={(v) => `${v}%`}
      />
    </div>
  ),
}

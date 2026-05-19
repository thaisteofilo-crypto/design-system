import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from '@/components/ui/separator'

const meta: Meta<typeof Separator> = {
  title: 'Design System/UI/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="w-72 flex flex-col gap-4">
      <div>
        <h4 className="text-sm font-medium">Design System</h4>
        <p className="text-sm text-muted-foreground">
          Component library built with shadcn/ui
        </p>
      </div>
      <Separator />
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>Blog</span>
        <span>Docs</span>
        <span>Source</span>
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-10 items-center gap-4 text-sm">
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>GitHub</span>
    </div>
  ),
}

export const InNavigation: Story = {
  render: () => (
    <nav className="flex flex-col w-56 gap-1 text-sm">
      <a href="#" className="px-2 py-1.5 rounded hover:bg-muted">
        Dashboard
      </a>
      <a href="#" className="px-2 py-1.5 rounded hover:bg-muted">
        Analytics
      </a>
      <Separator className="my-1" />
      <a href="#" className="px-2 py-1.5 rounded hover:bg-muted">
        Settings
      </a>
      <a href="#" className="px-2 py-1.5 rounded hover:bg-muted">
        Help
      </a>
    </nav>
  ),
}

/**
 * By default, Separator is decorative (role="none") and hidden from screen readers.
 * Pass decorative={false} to expose role="separator" to assistive technology,
 * which is appropriate when the separator has semantic meaning (e.g., between major sections).
 */
export const SemanticSeparator: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      <section aria-labelledby="personal-heading">
        <h2 id="personal-heading" className="font-medium text-sm">Personal information</h2>
        <p className="text-xs text-muted-foreground">Name, email, avatar</p>
      </section>
      <Separator decorative={false} aria-label="Section divider" />
      <section aria-labelledby="notif-heading">
        <h2 id="notif-heading" className="font-medium text-sm">Notifications</h2>
        <p className="text-xs text-muted-foreground">Choose what you hear about</p>
      </section>
    </div>
  ),
}

export const BetweenContent: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-72">
      <div>
        <p className="font-medium text-sm">Personal information</p>
        <p className="text-xs text-muted-foreground">Name, email, avatar</p>
      </div>
      <Separator />
      <div>
        <p className="font-medium text-sm">Notifications</p>
        <p className="text-xs text-muted-foreground">
          Choose what you hear about
        </p>
      </div>
      <Separator />
      <div>
        <p className="font-medium text-sm">Danger zone</p>
        <p className="text-xs text-muted-foreground">Delete or transfer account</p>
      </div>
    </div>
  ),
}

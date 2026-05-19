import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Sheet> = {
  title: 'Design System/UI/Sheet',
  component: Sheet,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button>Open sheet</Button>} />
      <SheetContent aria-labelledby="sheet-title-default">
        <SheetHeader>
          <SheetTitle id="sheet-title-default">Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-name">Name</Label>
            <Input id="sheet-name" defaultValue="Thais Teofilo" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-email">Email</Label>
            <Input
              id="sheet-email"
              type="email"
              defaultValue="thais@overlens.com.br"
            />
          </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Cancel</Button>} />
          <Button>Save changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const LeftSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Open sidebar</Button>} />
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Browse your workspace sections.</SheetDescription>
        </SheetHeader>
        <nav className="px-4 flex flex-col gap-1 text-sm">
          {['Dashboard', 'Projects', 'Team', 'Analytics', 'Settings'].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="px-2 py-1.5 rounded hover:bg-muted"
              >
                {item}
              </a>
            )
          )}
        </nav>
      </SheetContent>
    </Sheet>
  ),
}

export const TopSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary">Show announcement</Button>} />
      <SheetContent side="top">
        <SheetHeader>
          <SheetTitle>System maintenance</SheetTitle>
          <SheetDescription>
            Scheduled downtime on Saturday, May 18 from 2:00–2:30am UTC. Some
            features may be temporarily unavailable.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter className="pt-0">
          <SheetClose render={<Button variant="outline" size="sm">Dismiss</Button>} />
          <Button size="sm">Learn more</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

/**
 * Keyboard navigation:
 * - Enter / Space on the trigger opens the sheet.
 * - Tab cycles focus through interactive elements inside (focus trap).
 * - Shift+Tab cycles in reverse.
 * - Escape closes the sheet and returns focus to the trigger.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button>Open sheet (try Esc to close)</Button>} />
      <SheetContent aria-labelledby="kbd-sheet-title">
        <SheetHeader>
          <SheetTitle id="kbd-sheet-title">Keyboard accessible sheet</SheetTitle>
          <SheetDescription>
            Focus is trapped. Tab cycles through elements. Escape closes.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="kbd-sheet-field">Name</Label>
            <Input id="kbd-sheet-field" placeholder="Tab cycles here" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline">Cancel</Button>} />
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const BottomSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost">Share project</Button>} />
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Share this project</SheetTitle>
          <SheetDescription>
            Invite people to view or collaborate on this project.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4">
          <div className="flex gap-2">
            <Input placeholder="Email address" type="email" />
            <Button>Invite</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

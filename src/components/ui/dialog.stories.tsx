import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta: Meta<typeof Dialog> = {
  title: 'Design System/UI/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Open dialog</Button>} />
      <DialogContent aria-labelledby="dialog-title" aria-describedby="dialog-description">
        <DialogHeader>
          <DialogTitle id="dialog-title">Edit profile</DialogTitle>
          <DialogDescription id="dialog-description">
            Update your display name and email. Changes will be reflected across
            the platform.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="dialog-name">Display name</Label>
            <Input id="dialog-name" defaultValue="Thais Teofilo" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="dialog-email">Email</Label>
            <Input
              id="dialog-email"
              type="email"
              defaultValue="thais@overlens.com.br"
            />
          </div>
        </div>
        <DialogFooter showCloseButton>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const ConfirmDelete: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive">Delete project</Button>} />
      <DialogContent aria-labelledby="confirm-title" aria-describedby="confirm-description">
        <DialogHeader>
          <DialogTitle id="confirm-title">Delete project</DialogTitle>
          <DialogDescription id="confirm-description">
            This action cannot be undone. All data associated with this project
            will be permanently removed from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button variant="destructive">Delete project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const WithoutCloseButton: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Terms of service</Button>} />
      <DialogContent showCloseButton={false} aria-labelledby="tos-title" aria-describedby="tos-description">
        <DialogHeader>
          <DialogTitle id="tos-title">Terms of service</DialogTitle>
          <DialogDescription id="tos-description">
            Please read and accept our terms before continuing.
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          By using this service you agree to our terms and privacy policy. We
          collect and process your data as described in our privacy notice.
        </p>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Decline</Button>} />
          <Button>Accept & continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/**
 * Keyboard navigation:
 * - Enter / Space on the trigger opens the dialog.
 * - Tab cycles focus through interactive elements inside the dialog (focus trap).
 * - Shift+Tab cycles in reverse.
 * - Escape closes the dialog and returns focus to the trigger.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Open dialog (try Esc to close)</Button>} />
      <DialogContent aria-labelledby="kbd-dialog-title" aria-describedby="kbd-dialog-desc">
        <DialogHeader>
          <DialogTitle id="kbd-dialog-title">Keyboard accessible dialog</DialogTitle>
          <DialogDescription id="kbd-dialog-desc">
            Focus is trapped inside. Tab cycles through fields. Escape closes.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="kbd-first">First focusable field</Label>
            <Input id="kbd-first" placeholder="Tab here first" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="kbd-second">Second field</Label>
            <Input id="kbd-second" placeholder="Tab here second" />
          </div>
        </div>
        <DialogFooter showCloseButton>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const InviteTeamMember: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button>Invite member</Button>} />
      <DialogContent aria-labelledby="invite-title" aria-describedby="invite-description">
        <DialogHeader>
          <DialogTitle id="invite-title">Invite team member</DialogTitle>
          <DialogDescription id="invite-description">
            Send an invitation link to add a new member to your workspace.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="invite-email">Email address</Label>
            <Input
              id="invite-email"
              type="email"
              placeholder="colleague@company.com"
            />
          </div>
        </div>
        <DialogFooter showCloseButton>
          <Button>Send invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

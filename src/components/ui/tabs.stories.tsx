import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const meta: Meta<typeof Tabs> = {
  title: 'Design System/UI/Tabs',
  component: Tabs,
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

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-96">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-sm text-muted-foreground pt-2">
          Your workspace overview: 24 active projects, 8 pending reviews, and 3
          upcoming deadlines this week.
        </p>
      </TabsContent>
      <TabsContent value="analytics">
        <p className="text-sm text-muted-foreground pt-2">
          Analytics dashboard: 14,289 visits this month, up 12% from last month.
          Average session duration is 4m 32s.
        </p>
      </TabsContent>
      <TabsContent value="reports">
        <p className="text-sm text-muted-foreground pt-2">
          5 reports generated this week. Latest report: Q4 Performance Summary
          (generated 2 hours ago).
        </p>
      </TabsContent>
    </Tabs>
  ),
}

export const LineVariant: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-96">
      <TabsList variant="line">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p className="text-sm text-muted-foreground pt-4">
          Manage your account details, profile photo, and display preferences.
        </p>
      </TabsContent>
      <TabsContent value="security">
        <p className="text-sm text-muted-foreground pt-4">
          Configure two-factor authentication, connected devices, and active
          sessions.
        </p>
      </TabsContent>
      <TabsContent value="notifications">
        <p className="text-sm text-muted-foreground pt-4">
          Choose how you want to be notified about activity in your workspace.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="profile" orientation="vertical" className="w-96">
      <TabsList>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
        <TabsTrigger value="integrations">Integrations</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <p className="text-sm text-muted-foreground">
          Update your name, avatar, and public profile information.
        </p>
      </TabsContent>
      <TabsContent value="billing">
        <p className="text-sm text-muted-foreground">
          Manage your subscription plan, payment methods, and invoices.
        </p>
      </TabsContent>
      <TabsContent value="team">
        <p className="text-sm text-muted-foreground">
          Invite team members and manage roles and permissions.
        </p>
      </TabsContent>
      <TabsContent value="integrations">
        <p className="text-sm text-muted-foreground">
          Connect third-party tools like Slack, GitHub, and Jira.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

/**
 * Keyboard navigation:
 * - Tab key moves focus into the tab list.
 * - Arrow keys (← →) move focus between tabs and activate them.
 * - Arrow keys (↑ ↓) work for vertical orientation.
 * - Home / End jump to first / last tab.
 * - Tab from the tab list moves focus to the active panel.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <Tabs defaultValue="first" className="w-96">
      <TabsList aria-label="Keyboard navigation demo">
        <TabsTrigger value="first">First</TabsTrigger>
        <TabsTrigger value="second">Second</TabsTrigger>
        <TabsTrigger value="third">Third</TabsTrigger>
        <TabsTrigger value="fourth" disabled>Fourth (disabled)</TabsTrigger>
      </TabsList>
      <TabsContent value="first">
        <p className="text-sm text-muted-foreground pt-2">
          Focus the tab list and use ← → arrow keys to navigate. Disabled tabs
          are skipped. Tab moves focus here into the panel.
        </p>
      </TabsContent>
      <TabsContent value="second">
        <p className="text-sm text-muted-foreground pt-2">Second panel content.</p>
      </TabsContent>
      <TabsContent value="third">
        <p className="text-sm text-muted-foreground pt-2">Third panel content.</p>
      </TabsContent>
    </Tabs>
  ),
}

export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="active" className="w-80">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="draft">Draft</TabsTrigger>
        <TabsTrigger value="archived" disabled>
          Archived
        </TabsTrigger>
      </TabsList>
      <TabsContent value="active">
        <p className="text-sm text-muted-foreground pt-2">
          Showing 12 active campaigns.
        </p>
      </TabsContent>
      <TabsContent value="draft">
        <p className="text-sm text-muted-foreground pt-2">
          3 campaigns saved as draft.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

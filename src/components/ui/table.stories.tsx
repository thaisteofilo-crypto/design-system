import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const meta: Meta<typeof Table> = {
  title: 'Design System/UI/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof meta>

const invoices = [
  { id: 'INV-001', client: 'Acme Corp', amount: '$2,400.00', status: 'Paid', date: 'Jan 15, 2025' },
  { id: 'INV-002', client: 'Globex Inc', amount: '$1,200.00', status: 'Pending', date: 'Feb 3, 2025' },
  { id: 'INV-003', client: 'Initech', amount: '$4,800.00', status: 'Paid', date: 'Feb 18, 2025' },
  { id: 'INV-004', client: 'Umbrella LLC', amount: '$850.00', status: 'Overdue', date: 'Mar 1, 2025' },
  { id: 'INV-005', client: 'Stark Industries', amount: '$12,000.00', status: 'Paid', date: 'Mar 22, 2025' },
]

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Paid: 'default',
  Pending: 'secondary',
  Overdue: 'destructive',
}

export const Default: Story = {
  render: () => (
    <div className="p-8">
      <Table>
        <TableCaption>A list of recent invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{invoice.client}</TableCell>
              <TableCell>{invoice.date}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[invoice.status]}>
                  {invoice.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4}>Total</TableCell>
            <TableCell className="text-right">$21,250.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  ),
}

const members = [
  { name: 'Thais Teofilo', email: 'thais@overlens.com.br', role: 'Owner', joined: '2023-01-01' },
  { name: 'Ana Souza', email: 'ana@overlens.com.br', role: 'Admin', joined: '2023-04-15' },
  { name: 'Bruno Lima', email: 'bruno@overlens.com.br', role: 'Member', joined: '2023-09-22' },
  { name: 'Carla Mendes', email: 'carla@overlens.com.br', role: 'Member', joined: '2024-01-10' },
  { name: 'Diego Rocha', email: 'diego@overlens.com.br', role: 'Viewer', joined: '2024-05-03' },
]

export const TeamMembers: Story = {
  render: () => (
    <div className="p-8">
      <Table aria-label="Team members">
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Joined</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.email}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar size="sm">
                    <AvatarFallback>
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={member.role === 'Owner' ? 'default' : 'outline'}>
                  {member.role}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">{member.joined}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

export const Simple: Story = {
  render: () => (
    <div className="p-8">
      <Table aria-label="Component library overview">
        <TableHeader>
          <TableRow>
            <TableHead>Component</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Version</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[
            { name: 'Button', category: 'Form', version: '1.0.0' },
            { name: 'Badge', category: 'Feedback', version: '1.0.0' },
            { name: 'Card', category: 'Layout', version: '1.0.0' },
            { name: 'Dialog', category: 'Overlay', version: '1.0.0' },
            { name: 'Tabs', category: 'Layout', version: '1.0.0' },
          ].map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell className="text-muted-foreground">{row.version}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

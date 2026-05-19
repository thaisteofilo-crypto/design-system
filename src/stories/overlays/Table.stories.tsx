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

const meta = {
  title: 'Overlays/Table',
  component: Table,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

const invoices = [
  { id: 'INV-001', client: 'Acme Corp', amount: 'R$ 1.250,00', status: 'Pago', date: '15/01/2026' },
  { id: 'INV-002', client: 'Tech Solutions', amount: 'R$ 3.890,00', status: 'Pendente', date: '22/01/2026' },
  { id: 'INV-003', client: 'Design Studio', amount: 'R$ 750,00', status: 'Pago', date: '28/01/2026' },
  { id: 'INV-004', client: 'StartupXYZ', amount: 'R$ 2.100,00', status: 'Atrasado', date: '05/02/2026' },
]

const statusVariant = (status: string): 'default' | 'secondary' | 'outline' | 'destructive' => {
  switch (status) {
    case 'Pago': return 'default'
    case 'Pendente': return 'secondary'
    case 'Atrasado': return 'destructive'
    default: return 'outline'
  }
}

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Lista de faturas recentes</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Cliente</TableHead>
          <TableHead>Data</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.client}</TableCell>
            <TableCell>{invoice.date}</TableCell>
            <TableCell>
              <Badge variant={statusVariant(invoice.status)}>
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
          <TableCell className="text-right">R$ 7.990,00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

const users = [
  { name: 'Ana Beatriz', email: 'ana@exemplo.com', role: 'Admin', joined: 'Jan 2025' },
  { name: 'Carlos Eduardo', email: 'carlos@exemplo.com', role: 'Editor', joined: 'Mar 2025' },
  { name: 'Fernanda Lima', email: 'fernanda@exemplo.com', role: 'Viewer', joined: 'Jun 2025' },
  { name: 'Gabriel Santos', email: 'gabriel@exemplo.com', role: 'Editor', joined: 'Ago 2025' },
]

export const UsersTable: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>E-mail</TableHead>
          <TableHead>Função</TableHead>
          <TableHead>Membro desde</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.email}>
            <TableCell>
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">
                  {user.name[0]}
                </div>
                <span className="font-medium">{user.name}</span>
              </div>
            </TableCell>
            <TableCell className="text-muted-foreground">{user.email}</TableCell>
            <TableCell>
              <Badge variant={user.role === 'Admin' ? 'default' : user.role === 'Editor' ? 'secondary' : 'outline'}>
                {user.role}
              </Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{user.joined}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

const products = [
  { name: 'Plano Starter', price: 'Grátis', users: '1 usuário', storage: '1 GB' },
  { name: 'Plano Pro', price: 'R$ 49/mês', users: '5 usuários', storage: '50 GB' },
  { name: 'Plano Business', price: 'R$ 149/mês', users: '20 usuários', storage: '200 GB' },
  { name: 'Plano Enterprise', price: 'Customizado', users: 'Ilimitado', storage: '1 TB' },
]

export const PricingTable: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Plano</TableHead>
          <TableHead>Preço</TableHead>
          <TableHead>Usuários</TableHead>
          <TableHead>Armazenamento</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.name}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell>{product.users}</TableCell>
            <TableCell>{product.storage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

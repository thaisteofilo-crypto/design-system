import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Layout/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Título do Card</CardTitle>
        <CardDescription>
          Uma breve descrição sobre o conteúdo deste card.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Este é o conteúdo principal do card. Ele pode conter texto, imagens,
          formulários ou qualquer outro elemento.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" className="flex-1">
          Cancelar
        </Button>
        <Button className="flex-1">Confirmar</Button>
      </CardFooter>
    </Card>
  ),
}

export const Login: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Entrar na conta</CardTitle>
        <CardDescription>
          Insira seu e-mail e senha para acessar o painel.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="nome@exemplo.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Entrar</Button>
      </CardFooter>
    </Card>
  ),
}

export const ProductCard: Story = {
  render: () => (
    <Card className="w-72 overflow-hidden">
      <div className="h-40 bg-muted flex items-center justify-center">
        <span className="text-muted-foreground text-sm">Imagem do produto</span>
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">Tênis Runner Pro</CardTitle>
          <Badge variant="secondary">Novo</Badge>
        </div>
        <CardDescription>Conforto e performance para cada passo</CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-2xl font-bold">R$ 349,90</p>
        <p className="text-xs text-muted-foreground">ou 12x de R$ 29,16</p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1">
          Ver detalhes
        </Button>
        <Button size="sm" className="flex-1">
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const StatCard: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {[
        { label: 'Usuários', value: '12.847', change: '+12%' },
        { label: 'Receita', value: 'R$ 48.2k', change: '+8%' },
        { label: 'Conversões', value: '3.4%', change: '+0.6%' },
      ].map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-2xl">{stat.value}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-green-600">{stat.change} este mês</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
}

export const Minimal: Story = {
  render: () => (
    <Card className="w-72">
      <CardContent className="pt-6">
        <p className="text-sm">
          Um card simples sem header ou footer, apenas com conteúdo.
        </p>
      </CardContent>
    </Card>
  ),
}

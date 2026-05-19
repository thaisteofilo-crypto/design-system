import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const meta = {
  title: 'Layout/Tabs',
  component: Tabs,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="tab1" className="w-96">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="tab1">Aba 1</TabsTrigger>
        <TabsTrigger value="tab2">Aba 2</TabsTrigger>
        <TabsTrigger value="tab3">Aba 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className="mt-4">
        <p className="text-sm text-muted-foreground">
          Conteúdo da primeira aba. Este espaço pode conter qualquer elemento
          React, como textos, formulários ou componentes.
        </p>
      </TabsContent>
      <TabsContent value="tab2" className="mt-4">
        <p className="text-sm text-muted-foreground">
          Conteúdo da segunda aba com informações diferentes das demais abas
          disponíveis no componente.
        </p>
      </TabsContent>
      <TabsContent value="tab3" className="mt-4">
        <p className="text-sm text-muted-foreground">
          Conteúdo da terceira aba. Cada aba pode ter conteúdo completamente
          independente e personalizado.
        </p>
      </TabsContent>
    </Tabs>
  ),
}

export const AccountSettings: Story = {
  render: () => (
    <Tabs defaultValue="account" className="w-[420px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Conta</TabsTrigger>
        <TabsTrigger value="password">Senha</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Conta</CardTitle>
            <CardDescription>
              Gerencie as informações da sua conta aqui.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" defaultValue="Maria Silva" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="username">Usuário</Label>
              <Input id="username" defaultValue="@mariasilva" />
            </div>
            <Button>Salvar alterações</Button>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Senha</CardTitle>
            <CardDescription>
              Altere sua senha aqui. Você precisará fazer login novamente.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="current">Senha atual</Label>
              <Input id="current" type="password" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="new">Nova senha</Label>
              <Input id="new" type="password" />
            </div>
            <Button>Alterar senha</Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
}

export const Navigation: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[500px]">
      <TabsList>
        <TabsTrigger value="overview">Visão geral</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Relatórios</TabsTrigger>
        <TabsTrigger value="notifications">Notificações</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4">
        <div className="grid grid-cols-2 gap-4">
          {['Usuários ativos', 'Receita total', 'Novos cadastros', 'Taxa de retenção'].map((label) => (
            <div key={label} className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-xl font-semibold mt-1">—</p>
            </div>
          ))}
        </div>
      </TabsContent>
      <TabsContent value="analytics" className="mt-4">
        <div className="rounded-lg border p-8 text-center text-muted-foreground text-sm">
          Gráficos de analytics apareceriam aqui
        </div>
      </TabsContent>
      <TabsContent value="reports" className="mt-4">
        <div className="rounded-lg border p-8 text-center text-muted-foreground text-sm">
          Relatórios exportáveis apareceriam aqui
        </div>
      </TabsContent>
      <TabsContent value="notifications" className="mt-4">
        <div className="rounded-lg border p-8 text-center text-muted-foreground text-sm">
          Configurações de notificação apareceriam aqui
        </div>
      </TabsContent>
    </Tabs>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, CheckCircle, Info as InfoIcon, Terminal, TriangleAlert } from 'lucide-react'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[480px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert>
      <Terminal className="h-4 w-4" />
      <AlertTitle>Aviso do sistema</AlertTitle>
      <AlertDescription>
        Este é um alerta padrão com título e descrição para informar o usuário
        sobre algo importante.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Erro</AlertTitle>
      <AlertDescription>
        Sua sessão expirou. Por favor, faça login novamente para continuar.
      </AlertDescription>
    </Alert>
  ),
}

export const InfoAlert: Story = {
  render: () => (
    <Alert>
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>Informação</AlertTitle>
      <AlertDescription>
        Uma nova versão está disponível. Atualize para aproveitar os novos
        recursos e correções de segurança.
      </AlertDescription>
    </Alert>
  ),
}

export const Success: Story = {
  render: () => (
    <Alert className="border-green-500 text-green-700 [&>svg]:text-green-500">
      <CheckCircle className="h-4 w-4" />
      <AlertTitle>Sucesso!</AlertTitle>
      <AlertDescription>
        Suas alterações foram salvas com sucesso. O perfil foi atualizado.
      </AlertDescription>
    </Alert>
  ),
}

export const Warning: Story = {
  render: () => (
    <Alert className="border-yellow-500 text-yellow-700 [&>svg]:text-yellow-500">
      <TriangleAlert className="h-4 w-4" />
      <AlertTitle>Atenção</AlertTitle>
      <AlertDescription>
        Você está prestes a excluir dados permanentemente. Esta ação não pode
        ser desfeita.
      </AlertDescription>
    </Alert>
  ),
}

export const WithoutIcon: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Sem ícone</AlertTitle>
      <AlertDescription>
        Um alerta simples sem ícone, apenas com título e descrição.
      </AlertDescription>
    </Alert>
  ),
}

export const DescriptionOnly: Story = {
  render: () => (
    <Alert>
      <AlertDescription>
        Apenas uma mensagem descritiva sem título, ideal para mensagens curtas
        e diretas.
      </AlertDescription>
    </Alert>
  ),
}

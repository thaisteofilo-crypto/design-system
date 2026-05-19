import type { Meta, StoryObj } from "@storybook/react-vite"
import { EmptyState } from "@/components/ui/empty-state"
import { Button } from "@/components/ui/button"
import { Inbox, FileText, Search, Users, Plus } from "lucide-react"

const meta = {
  title: "Design System/UI/EmptyState",
  component: EmptyState,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["default", "card"],
    },
  },
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: Inbox,
    title: "Sua caixa de entrada está vazia",
    description: "Quando você receber novas mensagens, elas aparecerão aqui.",
  },
  render: (args) => (
    <div className="w-[480px]">
      <EmptyState {...args} />
    </div>
  ),
}

export const WithAction: Story = {
  args: {
    icon: FileText,
    title: "Sem documentos",
    description: "Você ainda não criou nenhum documento. Comece criando o primeiro.",
    action: <Button>Criar documento</Button>,
  },
  render: (args) => (
    <div className="w-[480px]">
      <EmptyState {...args} />
    </div>
  ),
}

export const Card: Story = {
  args: {
    icon: Users,
    title: "Sem membros",
    description: "Convide pessoas para colaborar no seu workspace.",
    variant: "card",
    action: (
      <Button>
        <Plus />
        Convidar membro
      </Button>
    ),
  },
  render: (args) => (
    <div className="w-[480px]">
      <EmptyState {...args} />
    </div>
  ),
}

export const NoResults: Story = {
  args: {
    icon: Search,
    title: "Nenhum resultado encontrado",
    description: "Tente ajustar sua busca ou usar palavras-chave diferentes.",
    variant: "card",
  },
  render: (args) => (
    <div className="w-[480px]">
      <EmptyState {...args} />
    </div>
  ),
}

export const TitleOnly: Story = {
  args: {
    icon: Inbox,
    title: "Tudo limpo por aqui",
  },
  render: (args) => (
    <div className="w-[480px]">
      <EmptyState {...args} />
    </div>
  ),
}

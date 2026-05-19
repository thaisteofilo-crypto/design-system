import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Plus,
  CheckCircle2,
  MessageSquare,
  Upload,
  Pencil,
  Trash2,
  UserPlus,
} from "lucide-react"

import { ActivityFeed } from "@/components/dashboard/ActivityFeed"

const meta = {
  title: "Design System/Dashboard/ActivityFeed",
  component: ActivityFeed,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className="w-[460px] p-6"
        style={{
          background: ctx.args.variant === "dark" ? "#000000" : "#FFFFFF",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActivityFeed>

export default meta
type Story = StoryObj<typeof meta>

const baseItems = [
  {
    user: { name: "Maria Souza", initials: "MS" },
    action: "criou",
    target: "Onboarding redesign",
    time: "há 2 min",
    icon: Plus,
  },
  {
    user: { name: "João Pereira", initials: "JP" },
    action: "concluiu a tarefa",
    target: "Auditoria de acessibilidade",
    time: "há 18 min",
    icon: CheckCircle2,
  },
  {
    user: { name: "Ana Lima", initials: "AL" },
    action: "comentou em",
    target: "Sprint 24 — retro",
    time: "há 1 h",
    icon: MessageSquare,
  },
  {
    user: { name: "Rafael Costa", initials: "RC" },
    action: "enviou um arquivo para",
    target: "Brand guidelines",
    time: "há 3 h",
    icon: Upload,
  },
  {
    user: { name: "Beatriz Alves", initials: "BA" },
    action: "editou",
    target: "Roadmap Q3",
    time: "há 5 h",
    icon: Pencil,
  },
  {
    user: { name: "Caio Mendes", initials: "CM" },
    action: "removeu",
    target: "deprecated tokens",
    time: "ontem",
    icon: Trash2,
  },
  {
    user: { name: "Diego Faria", initials: "DF" },
    action: "convidou",
    target: "novo membro do time",
    time: "ontem",
    icon: UserPlus,
  },
]

export const Default: Story = {
  args: {
    title: "Atividade recente",
    items: baseItems,
    limit: 5,
    cta: { label: "Ver tudo", href: "#" },
    variant: "light",
  },
}

export const Compact: Story = {
  args: {
    title: "Últimas atualizações",
    items: baseItems,
    limit: 3,
    cta: { label: "Histórico", href: "#" },
    variant: "light",
  },
}

export const WithoutCta: Story = {
  args: {
    title: "Atividade do time",
    items: baseItems.slice(0, 4),
    variant: "light",
  },
}

export const NoIcons: Story = {
  args: {
    title: "Comentários",
    items: baseItems.map(({ icon: _icon, ...rest }) => rest),
    limit: 5,
    cta: { label: "Abrir thread", href: "#" },
    variant: "light",
  },
}

export const Dark: Story = {
  args: {
    title: "Atividade recente",
    items: baseItems,
    limit: 5,
    cta: { label: "Ver tudo", href: "#" },
    variant: "dark",
  },
}

export const DarkCompact: Story = {
  args: {
    title: "Últimas atualizações",
    items: baseItems,
    limit: 3,
    cta: { label: "Histórico", href: "#" },
    variant: "dark",
  },
}

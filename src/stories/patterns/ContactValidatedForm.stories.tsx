import type { Meta, StoryObj } from "@storybook/react-vite"
import { ContactValidatedForm } from "@/components/patterns/ContactValidatedForm"

const meta = {
  title: "Design System/Patterns/ContactValidatedForm",
  component: ContactValidatedForm,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Formulário de contato com validação client-side: nome, e-mail, empresa, telefone, assunto (select), mensagem (textarea com contador) e opt-in de newsletter. Mostra um card de sucesso após o envio.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["card", "minimal"],
      description: "Estilo do wrapper do formulário.",
    },
    isDark: {
      control: "boolean",
      description: "Alterna a paleta para dark mode (Iara DS).",
    },
    onSubmit: { action: "onSubmit" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className={ctx.args.isDark ? "bg-black p-8" : "bg-white p-8"}
        style={{ width: 640, maxWidth: "100%" }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContactValidatedForm>

export default meta
type Story = StoryObj<typeof meta>

export const Card: Story = {
  args: { variant: "card", isDark: false },
}

export const Minimal: Story = {
  args: { variant: "minimal", isDark: false },
}

export const Dark: Story = {
  args: { variant: "card", isDark: true },
}

export const DarkMinimal: Story = {
  args: { variant: "minimal", isDark: true },
}

export const ComCallbacks: Story = {
  args: {
    variant: "card",
    isDark: false,
    onSubmit: async (data) => {
      console.log("submit", data)
      await new Promise((r) => setTimeout(r, 1200))
    },
  },
}

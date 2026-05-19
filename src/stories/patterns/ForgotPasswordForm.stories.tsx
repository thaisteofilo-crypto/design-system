import type { Meta, StoryObj } from "@storybook/react-vite"
import { ForgotPasswordForm } from "@/components/patterns/ForgotPasswordForm"

const meta = {
  title: "Design System/Patterns/ForgotPasswordForm",
  component: ForgotPasswordForm,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Formulário de recuperação de senha. Após o envio, exibe um card de confirmação com o e-mail destinatário, opção de reenviar e voltar ao login.",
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
    onBackToLogin: { action: "onBackToLogin" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className={ctx.args.isDark ? "bg-black p-8" : "bg-white p-8"}
        style={{ width: 420 }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ForgotPasswordForm>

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
      await new Promise((r) => setTimeout(r, 900))
    },
    onBackToLogin: () => console.log("voltar para login"),
  },
}

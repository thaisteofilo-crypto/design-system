import type { Meta, StoryObj } from "@storybook/react-vite"
import { LoginForm } from "@/components/patterns/LoginForm"

const meta = {
  title: "Design System/Patterns/LoginForm",
  component: LoginForm,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Formulário de login com validação client-side, show/hide de senha, lembrar-me, recuperação de senha e login social (Google / GitHub).",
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
    onForgotPassword: { action: "onForgotPassword" },
    onSocialLogin: { action: "onSocialLogin" },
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
} satisfies Meta<typeof LoginForm>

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
    onForgotPassword: () => console.log("forgot password"),
    onSocialLogin: (provider) => console.log("social:", provider),
  },
}

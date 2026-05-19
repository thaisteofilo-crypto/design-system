import type { Meta, StoryObj } from "@storybook/react-vite"
import { SignupForm } from "@/components/patterns/SignupForm"

const meta = {
  title: "Design System/Patterns/SignupForm",
  component: SignupForm,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Formulário de cadastro com validação client-side, indicador visual de força da senha, confirmação de senha e aceite de termos. Inclui link para login.",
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
    onLogin: { action: "onLogin" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className={ctx.args.isDark ? "bg-black p-8" : "bg-white p-8"}
        style={{ width: 440 }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SignupForm>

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
    onLogin: () => console.log("ir para login"),
  },
}

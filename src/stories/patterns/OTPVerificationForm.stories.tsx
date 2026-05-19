import type { Meta, StoryObj } from "@storybook/react-vite"
import { OTPVerificationForm } from "@/components/patterns/OTPVerificationForm"

const meta = {
  title: "Design System/Patterns/OTPVerificationForm",
  component: OTPVerificationForm,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Formulário de verificação OTP com 6 inputs individuais. Suporta navegação por teclado (setas, Backspace), colar código completo via clipboard e timer de reenvio (countdown).",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    length: {
      control: { type: "number", min: 4, max: 8 },
      description: "Quantidade de dígitos do código (default 6).",
    },
    resendSeconds: {
      control: { type: "number", min: 5, max: 120 },
      description: "Segundos até liberar o botão Reenviar.",
    },
    destination: {
      control: "text",
      description: "E-mail ou telefone exibido na descrição.",
    },
    variant: {
      control: "inline-radio",
      options: ["card", "minimal"],
    },
    isDark: {
      control: "boolean",
      description: "Alterna a paleta para dark mode (Iara DS).",
    },
    onSubmit: { action: "onSubmit" },
    onResend: { action: "onResend" },
  },
  decorators: [
    (Story, ctx) => (
      <div
        className={ctx.args.isDark ? "bg-black p-8" : "bg-white p-8"}
        style={{ width: 460 }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OTPVerificationForm>

export default meta
type Story = StoryObj<typeof meta>

export const Card: Story = {
  args: {
    variant: "card",
    isDark: false,
    length: 6,
    resendSeconds: 60,
    destination: "voce@exemplo.com",
  },
}

export const Minimal: Story = {
  args: {
    variant: "minimal",
    isDark: false,
    length: 6,
    resendSeconds: 60,
    destination: "voce@exemplo.com",
  },
}

export const Dark: Story = {
  args: {
    variant: "card",
    isDark: true,
    length: 6,
    resendSeconds: 60,
    destination: "voce@exemplo.com",
  },
}

export const QuatroDigitos: Story = {
  args: {
    variant: "card",
    isDark: false,
    length: 4,
    resendSeconds: 30,
    destination: "+55 11 99999-9999",
  },
}

export const ComCallbacks: Story = {
  args: {
    variant: "card",
    isDark: false,
    length: 6,
    resendSeconds: 15,
    destination: "voce@exemplo.com",
    onSubmit: async (code) => {
      console.log("verify:", code)
      await new Promise((r) => setTimeout(r, 900))
      // Simulate validation: aceita "000000", rejeita o resto
      return code === "000000"
        ? { ok: true }
        : { ok: false, error: "Código inválido. Tente novamente." }
    },
    onResend: async () => {
      console.log("resend triggered")
      await new Promise((r) => setTimeout(r, 400))
    },
  },
}

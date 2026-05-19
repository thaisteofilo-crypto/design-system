import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react"

interface ForgotPasswordFormData {
  email: string
}

interface ForgotPasswordFormProps {
  onSubmit?: (data: ForgotPasswordFormData) => void | Promise<void>
  onBackToLogin?: () => void
  variant?: "card" | "minimal"
  isDark?: boolean
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ForgotPasswordForm({
  onSubmit,
  onBackToLogin,
  variant = "card",
  isDark = false,
  className,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const [sentEmail, setSentEmail] = React.useState("")

  function validate() {
    if (!email.trim()) {
      setError("E-mail é obrigatório")
      return false
    }
    if (!EMAIL_RE.test(email)) {
      setError("Digite um e-mail válido")
      return false
    }
    setError(null)
    return true
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit?.({ email })
      setSentEmail(email)
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  const headingColor = isDark ? "#F2F2F2" : "#090E17"
  const subtitleColor = isDark ? "text-[#92DCE2]" : "text-[#114F56]"
  const labelColor = isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
  const errorColor = isDark ? "text-[#DD560D]" : "text-[#C72211]"
  const linkColor = isDark
    ? "text-[#35BDC8] hover:text-[#92DCE2]"
    : "text-[#0B6377] hover:text-[#114F56]"
  const ctaClass = isDark
    ? "bg-[#35BDC8] hover:bg-[#2CA0AB] text-black"
    : "bg-[#0B6377] hover:bg-[#114F56] text-white"
  const successBg = isDark
    ? "bg-[#0B363C] border-[#35BDC8]/40 text-[#92DCE2]"
    : "bg-[#DEF7F9] border-[#0B6377]/40 text-[#114F56]"
  const successIconColor = isDark ? "text-[#35BDC8]" : "text-[#0B6377]"

  const wrapperClass =
    variant === "card"
      ? isDark
        ? "bg-[#0B363C] border border-[#1A6872] rounded-2xl shadow-sm p-6 md:p-8"
        : "bg-white border border-[#0B6377]/40 rounded-2xl shadow-sm p-6 md:p-8"
      : ""

  if (sent) {
    return (
      <div className={cn("flex flex-col gap-5 w-full", wrapperClass, className)}>
        <header className="flex flex-col gap-1.5">
          <h2
            className="text-2xl md:text-3xl"
            style={{ fontFamily: "var(--heading)", color: headingColor }}
          >
            Verifique seu e-mail
          </h2>
        </header>
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "flex gap-3 items-start rounded-xl border p-4",
            successBg
          )}
        >
          <CheckCircle2
            className={cn("h-5 w-5 shrink-0 mt-0.5", successIconColor)}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">
              Enviamos um link para <strong>{sentEmail}</strong>
            </p>
            <p className="text-xs opacity-90">
              Confira sua caixa de entrada e siga as instruções para redefinir
              sua senha. O link expira em 30 minutos.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSent(false)
            setEmail("")
          }}
          className={cn(
            "text-sm underline-offset-2 hover:underline self-start",
            linkColor
          )}
        >
          Não recebeu? Enviar novamente
        </button>
        <button
          type="button"
          onClick={onBackToLogin}
          className={cn(
            "inline-flex items-center gap-1.5 text-sm underline-offset-2 hover:underline self-start",
            linkColor
          )}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para o login
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("flex flex-col gap-5 w-full", wrapperClass, className)}
    >
      <header className="flex flex-col gap-1.5">
        <h2
          className="text-2xl md:text-3xl"
          style={{ fontFamily: "var(--heading)", color: headingColor }}
        >
          Esqueceu sua senha?
        </h2>
        <p className={cn("text-sm", subtitleColor)}>
          Sem problema. Informe seu e-mail e enviaremos um link para redefinir.
        </p>
      </header>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="forgot-email" className={labelColor}>
          E-mail
        </Label>
        <Input
          id="forgot-email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "forgot-email-error" : undefined}
          disabled={loading}
        />
        {error && (
          <p
            id="forgot-email-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {error}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className={cn("w-full", ctaClass)}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          "Enviar link de recuperação"
        )}
      </Button>

      <button
        type="button"
        onClick={onBackToLogin}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 text-sm underline-offset-2 hover:underline self-center",
          linkColor
        )}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Voltar para o login
      </button>
    </form>
  )
}

export { ForgotPasswordForm }
export type { ForgotPasswordFormProps, ForgotPasswordFormData }

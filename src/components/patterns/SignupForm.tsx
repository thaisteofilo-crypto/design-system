import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react"

interface SignupFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

interface SignupFormProps {
  onSubmit?: (data: SignupFormData) => void | Promise<void>
  onLogin?: () => void
  variant?: "card" | "minimal"
  isDark?: boolean
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(pwd: string) {
  let score = 0
  if (pwd.length >= 8) score += 1
  if (/[A-Z]/.test(pwd)) score += 1
  if (/[0-9]/.test(pwd)) score += 1
  if (/[^A-Za-z0-9]/.test(pwd)) score += 1
  if (score <= 1) return { score, label: "Fraca", level: "weak" as const }
  if (score === 2 || score === 3)
    return { score, label: "Média", level: "medium" as const }
  return { score, label: "Forte", level: "strong" as const }
}

function SignupForm({
  onSubmit,
  onLogin,
  variant = "card",
  isDark = false,
  className,
}: SignupFormProps) {
  const [data, setData] = React.useState<SignupFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [showPwd, setShowPwd] = React.useState(false)
  const [showConfirmPwd, setShowConfirmPwd] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const strength = getPasswordStrength(data.password)

  function validate() {
    const e: Record<string, string> = {}
    if (!data.name.trim()) e.name = "Nome é obrigatório"
    if (!data.email.trim()) e.email = "E-mail é obrigatório"
    else if (!EMAIL_RE.test(data.email)) e.email = "Digite um e-mail válido"
    if (!data.password) e.password = "Senha é obrigatória"
    else if (data.password.length < 8)
      e.password = "Mínimo 8 caracteres"
    else if (!/[A-Z]/.test(data.password))
      e.password = "Inclua pelo menos 1 letra maiúscula"
    else if (!/[0-9]/.test(data.password))
      e.password = "Inclua pelo menos 1 número"
    if (!data.confirmPassword) e.confirmPassword = "Confirme a senha"
    else if (data.confirmPassword !== data.password)
      e.confirmPassword = "As senhas não coincidem"
    if (!data.acceptTerms)
      e.acceptTerms = "Você precisa aceitar os termos para continuar"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit?.(data)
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
  const eyeBtnColor = isDark
    ? "text-[#92DCE2] hover:text-[#DEF7F9]"
    : "text-[#114F56] hover:text-[#090E17]"
  const trackColor = isDark ? "bg-[#1A6872]/40" : "bg-[#0B6377]/15"

  const wrapperClass =
    variant === "card"
      ? isDark
        ? "bg-[#0B363C] border border-[#1A6872] rounded-2xl shadow-sm p-6 md:p-8"
        : "bg-white border border-[#0B6377]/40 rounded-2xl shadow-sm p-6 md:p-8"
      : ""

  const strengthColors = {
    weak: "bg-[#C72211]",
    medium: "bg-[#9B6C22]",
    strong: "bg-[#707C36]",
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
          Criar sua conta
        </h2>
        <p className={cn("text-sm", subtitleColor)}>
          Leva menos de um minuto. Comece a usar agora mesmo.
        </p>
      </header>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="signup-name" className={labelColor}>
          Nome completo
        </Label>
        <Input
          id="signup-name"
          type="text"
          autoComplete="name"
          placeholder="Seu nome"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "signup-name-error" : undefined}
          disabled={loading}
        />
        {errors.name && (
          <p
            id="signup-name-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="signup-email" className={labelColor}>
          E-mail
        </Label>
        <Input
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
          disabled={loading}
        />
        {errors.email && (
          <p
            id="signup-email-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="signup-password" className={labelColor}>
          Senha
        </Label>
        <div className="relative">
          <Input
            id="signup-password"
            type={showPwd ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            aria-invalid={!!errors.password}
            aria-describedby={cn(
              "signup-password-strength",
              errors.password && "signup-password-error"
            )}
            disabled={loading}
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            aria-label={showPwd ? "Ocultar senha" : "Mostrar senha"}
            className={cn(
              "absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors",
              eyeBtnColor
            )}
            tabIndex={-1}
          >
            {showPwd ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {data.password && (
          <div
            id="signup-password-strength"
            className="flex flex-col gap-1 mt-1.5"
            aria-live="polite"
          >
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i < strength.score ? strengthColors[strength.level] : trackColor
                  )}
                />
              ))}
            </div>
            <span className={cn("text-xs", subtitleColor)}>
              Força da senha: <strong>{strength.label}</strong>
            </span>
          </div>
        )}
        {errors.password && (
          <p
            id="signup-password-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="signup-confirm" className={labelColor}>
          Confirmar senha
        </Label>
        <div className="relative">
          <Input
            id="signup-confirm"
            type={showConfirmPwd ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Digite novamente"
            value={data.confirmPassword}
            onChange={(e) =>
              setData({ ...data, confirmPassword: e.target.value })
            }
            aria-invalid={!!errors.confirmPassword}
            aria-describedby={
              errors.confirmPassword ? "signup-confirm-error" : undefined
            }
            disabled={loading}
            className="pr-10"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPwd((v) => !v)}
            aria-label={
              showConfirmPwd ? "Ocultar senha" : "Mostrar senha"
            }
            className={cn(
              "absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors",
              eyeBtnColor
            )}
            tabIndex={-1}
          >
            {showConfirmPwd ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p
            id="signup-confirm-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.confirmPassword}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-2">
          <Checkbox
            id="signup-terms"
            checked={data.acceptTerms}
            onCheckedChange={(checked) =>
              setData({ ...data, acceptTerms: checked === true })
            }
            disabled={loading}
            aria-invalid={!!errors.acceptTerms}
            aria-describedby={
              errors.acceptTerms ? "signup-terms-error" : undefined
            }
            className="mt-0.5"
          />
          <Label
            htmlFor="signup-terms"
            className={cn("text-sm leading-snug", labelColor)}
          >
            Eu li e concordo com os{" "}
            <a
              href="#"
              className={cn("underline-offset-2 hover:underline", linkColor)}
            >
              Termos de Uso
            </a>{" "}
            e a{" "}
            <a
              href="#"
              className={cn("underline-offset-2 hover:underline", linkColor)}
            >
              Política de Privacidade
            </a>
            .
          </Label>
        </div>
        {errors.acceptTerms && (
          <p
            id="signup-terms-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.acceptTerms}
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
            Criando conta...
          </>
        ) : (
          "Criar conta"
        )}
      </Button>

      <p className={cn("text-sm text-center", subtitleColor)}>
        Já tem conta?{" "}
        <button
          type="button"
          onClick={onLogin}
          className={cn(
            "font-medium underline-offset-2 hover:underline",
            linkColor
          )}
        >
          Entrar
        </button>
      </p>
    </form>
  )
}

export { SignupForm }
export type { SignupFormProps, SignupFormData }

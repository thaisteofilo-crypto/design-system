import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, Eye, EyeOff, Loader2, Mail, GitBranch } from "lucide-react"

type SocialProvider = "google" | "github"

interface LoginFormData {
  email: string
  password: string
  remember: boolean
}

interface LoginFormProps {
  onSubmit?: (data: LoginFormData) => void | Promise<void>
  onForgotPassword?: () => void
  onSocialLogin?: (provider: SocialProvider) => void
  variant?: "card" | "minimal"
  isDark?: boolean
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LoginForm({
  onSubmit,
  onForgotPassword,
  onSocialLogin,
  variant = "card",
  isDark = false,
  className,
}: LoginFormProps) {
  const [data, setData] = React.useState<LoginFormData>({
    email: "",
    password: "",
    remember: false,
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [showPwd, setShowPwd] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  function validate() {
    const e: Record<string, string> = {}
    if (!data.email.trim()) e.email = "E-mail é obrigatório"
    else if (!EMAIL_RE.test(data.email)) e.email = "Digite um e-mail válido"
    if (!data.password) e.password = "Senha é obrigatória"
    else if (data.password.length < 6) e.password = "A senha deve ter pelo menos 6 caracteres"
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
  const dividerLine = isDark ? "border-[#1A6872]" : "border-[#0B6377]/20"
  const socialBtn = isDark
    ? "bg-[#0B363C] border-[#1A6872] hover:bg-[#1A6872]/40 text-[#DEF7F9]"
    : "bg-white border-[#0B6377]/40 hover:bg-[#F2F2F2] text-[#090E17]"
  const eyeBtnColor = isDark
    ? "text-[#92DCE2] hover:text-[#DEF7F9]"
    : "text-[#114F56] hover:text-[#090E17]"

  const wrapperClass =
    variant === "card"
      ? isDark
        ? "bg-[#0B363C] border border-[#1A6872] rounded-2xl shadow-sm p-6 md:p-8"
        : "bg-white border border-[#0B6377]/40 rounded-2xl shadow-sm p-6 md:p-8"
      : ""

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
          Bem-vindo de volta
        </h2>
        <p className={cn("text-sm", subtitleColor)}>
          Entre com suas credenciais para acessar sua conta.
        </p>
      </header>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="login-email" className={labelColor}>
          E-mail
        </Label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          disabled={loading}
        />
        {errors.email && (
          <p
            id="login-email-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="login-password" className={labelColor}>
            Senha
          </Label>
          <button
            type="button"
            onClick={onForgotPassword}
            className={cn(
              "text-xs underline-offset-2 hover:underline",
              linkColor
            )}
          >
            Esqueci a senha
          </button>
        </div>
        <div className="relative">
          <Input
            id="login-password"
            type={showPwd ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Sua senha"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "login-password-error" : undefined}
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
        {errors.password && (
          <p
            id="login-password-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="login-remember"
          checked={data.remember}
          onCheckedChange={(checked) =>
            setData({ ...data, remember: checked === true })
          }
          disabled={loading}
        />
        <Label htmlFor="login-remember" className={cn("text-sm", labelColor)}>
          Lembrar-me neste dispositivo
        </Label>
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
            Entrando...
          </>
        ) : (
          "Entrar"
        )}
      </Button>

      <div className="relative flex items-center gap-3 my-1">
        <div className={cn("flex-1 border-t", dividerLine)} aria-hidden="true" />
        <span className={cn("text-xs uppercase tracking-wider", subtitleColor)}>
          ou
        </span>
        <div className={cn("flex-1 border-t", dividerLine)} aria-hidden="true" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSocialLogin?.("google")}
          disabled={loading}
          className={cn(
            "inline-flex items-center justify-center gap-2 h-11 rounded-lg border text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none",
            socialBtn
          )}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Google
        </button>
        <button
          type="button"
          onClick={() => onSocialLogin?.("github")}
          disabled={loading}
          className={cn(
            "inline-flex items-center justify-center gap-2 h-11 rounded-lg border text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none",
            socialBtn
          )}
        >
          <GitBranch className="h-4 w-4" aria-hidden="true" />
          GitHub
        </button>
      </div>
    </form>
  )
}

export { LoginForm }
export type { LoginFormProps, LoginFormData, SocialProvider }

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

interface OTPVerificationFormProps {
  length?: number
  resendSeconds?: number
  onSubmit?: (code: string) => void | Promise<{ ok: boolean; error?: string } | void>
  onResend?: () => void | Promise<void>
  destination?: string
  variant?: "card" | "minimal"
  isDark?: boolean
  className?: string
}

function OTPVerificationForm({
  length = 6,
  resendSeconds = 60,
  onSubmit,
  onResend,
  destination,
  variant = "card",
  isDark = false,
  className,
}: OTPVerificationFormProps) {
  const [digits, setDigits] = React.useState<string[]>(() =>
    Array.from({ length }, () => "")
  )
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(false)
  const [secondsLeft, setSecondsLeft] = React.useState(resendSeconds)

  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([])

  React.useEffect(() => {
    if (secondsLeft <= 0) return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [secondsLeft])

  function focusIndex(i: number) {
    const el = inputsRef.current[i]
    if (el) {
      el.focus()
      el.select()
    }
  }

  function setDigitAt(i: number, value: string) {
    setDigits((prev) => {
      const next = [...prev]
      next[i] = value
      return next
    })
  }

  function handleChange(i: number, raw: string) {
    setError(null)
    const sanitized = raw.replace(/\D/g, "")
    if (!sanitized) {
      setDigitAt(i, "")
      return
    }
    if (sanitized.length === 1) {
      setDigitAt(i, sanitized)
      if (i < length - 1) focusIndex(i + 1)
      return
    }
    // Paste-like input into a single field — distribute
    const chars = sanitized.slice(0, length - i).split("")
    setDigits((prev) => {
      const next = [...prev]
      chars.forEach((c, idx) => {
        next[i + idx] = c
      })
      return next
    })
    const nextFocus = Math.min(i + chars.length, length - 1)
    focusIndex(nextFocus)
  }

  function handleKeyDown(i: number, ev: React.KeyboardEvent<HTMLInputElement>) {
    if (ev.key === "Backspace") {
      if (digits[i]) {
        setDigitAt(i, "")
        return
      }
      if (i > 0) {
        ev.preventDefault()
        setDigitAt(i - 1, "")
        focusIndex(i - 1)
      }
      return
    }
    if (ev.key === "ArrowLeft" && i > 0) {
      ev.preventDefault()
      focusIndex(i - 1)
    } else if (ev.key === "ArrowRight" && i < length - 1) {
      ev.preventDefault()
      focusIndex(i + 1)
    } else if (ev.key === "Home") {
      ev.preventDefault()
      focusIndex(0)
    } else if (ev.key === "End") {
      ev.preventDefault()
      focusIndex(length - 1)
    }
  }

  function handlePaste(i: number, ev: React.ClipboardEvent<HTMLInputElement>) {
    const text = ev.clipboardData.getData("text").replace(/\D/g, "")
    if (!text) return
    ev.preventDefault()
    setError(null)
    const chars = text.slice(0, length - i).split("")
    setDigits((prev) => {
      const next = [...prev]
      chars.forEach((c, idx) => {
        next[i + idx] = c
      })
      return next
    })
    const nextFocus = Math.min(i + chars.length, length - 1)
    focusIndex(nextFocus)
  }

  const code = digits.join("")
  const isComplete = code.length === length && digits.every((d) => d !== "")

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!isComplete) {
      setError(`Digite os ${length} dígitos do código`)
      return
    }
    setError(null)
    setLoading(true)
    try {
      const result = await onSubmit?.(code)
      if (result && typeof result === "object" && "ok" in result) {
        if (result.ok) {
          setSuccess(true)
        } else {
          setError(result.error || "Código inválido. Tente novamente.")
          setDigits(Array.from({ length }, () => ""))
          focusIndex(0)
        }
      } else {
        // No structured result — assume success
        setSuccess(true)
      }
    } catch {
      setError("Não foi possível verificar o código. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  async function handleResend() {
    if (secondsLeft > 0) return
    await onResend?.()
    setSecondsLeft(resendSeconds)
    setError(null)
    setDigits(Array.from({ length }, () => ""))
    focusIndex(0)
  }

  const headingColor = isDark ? "#F2F2F2" : "#090E17"
  const subtitleColor = isDark ? "text-[#92DCE2]" : "text-[#114F56]"
  const errorColor = isDark ? "text-[#DD560D]" : "text-[#C72211]"
  const linkColor = isDark
    ? "text-[#35BDC8] hover:text-[#92DCE2]"
    : "text-[#0B6377] hover:text-[#114F56]"
  const linkDisabled = isDark ? "text-[#92DCE2]/50" : "text-[#114F56]"
  const ctaClass = isComplete
    ? isDark
      ? "bg-[#35BDC8] hover:bg-[#2CA0AB] text-black disabled:opacity-100"
      : "bg-[#0B6377] hover:bg-[#114F56] text-white disabled:opacity-100"
    : isDark
      ? "bg-[#1A6872]/40 text-[#92DCE2]/60 border border-[#1A6872] cursor-not-allowed disabled:opacity-100"
      : "bg-[#F2F2F2] text-[#1A6872] border border-[#0B6377]/40 cursor-not-allowed disabled:opacity-100"
  const successBg = isDark
    ? "bg-[#0B363C] border-[#35BDC8]/40 text-[#92DCE2]"
    : "bg-[#DEF7F9] border-[#0B6377]/40 text-[#114F56]"
  const successIconColor = isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
  const focusRing = isDark
    ? "focus:ring-[#35BDC8]/40 focus:border-[#35BDC8]"
    : "focus:ring-[#0B6377]/30 focus:border-[#0B6377]"
  const errorBorder = isDark
    ? "aria-invalid:border-[#DD560D] aria-invalid:ring-[#DD560D]/30"
    : "aria-invalid:border-[#C72211] aria-invalid:ring-[#C72211]/25"

  const wrapperClass =
    variant === "card"
      ? isDark
        ? "bg-[#0B363C] border border-[#1A6872] rounded-2xl shadow-sm p-6 md:p-8"
        : "bg-white border border-[#0B6377]/40 rounded-2xl shadow-sm p-6 md:p-8"
      : ""

  if (success) {
    return (
      <div className={cn("flex flex-col gap-5 w-full", wrapperClass, className)}>
        <header className="flex flex-col gap-1.5">
          <h2
            className="text-2xl md:text-3xl"
            style={{ fontFamily: "var(--heading)", color: headingColor }}
          >
            Verificado com sucesso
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
            <p className="text-sm font-medium">Seu código foi validado.</p>
            <p className="text-xs opacity-90">
              Estamos finalizando o acesso. Você será redirecionado em
              instantes.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("flex flex-col gap-6 w-full", wrapperClass, className)}
    >
      <header className="flex flex-col gap-2">
        <h2
          className="text-2xl md:text-3xl"
          style={{ fontFamily: "var(--heading)", color: headingColor }}
        >
          Verifique seu código
        </h2>
        <p className={cn("text-sm", subtitleColor)}>
          {destination ? (
            <>
              Enviamos um código de {length} dígitos para{" "}
              <strong>{destination}</strong>. Insira abaixo para confirmar.
            </>
          ) : (
            <>
              Enviamos um código de {length} dígitos para o seu e-mail. Insira
              abaixo para confirmar.
            </>
          )}
        </p>
      </header>

      <div
        className="flex gap-2.5 justify-center"
        role="group"
        aria-label={`Código de verificação de ${length} dígitos`}
      >
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={d}
            onChange={(ev) => handleChange(i, ev.target.value)}
            onKeyDown={(ev) => handleKeyDown(i, ev)}
            onPaste={(ev) => handlePaste(i, ev)}
            onFocus={(ev) => ev.target.select()}
            aria-label={`Dígito ${i + 1} de ${length}`}
            aria-invalid={!!error}
            aria-describedby={error ? "otp-error" : undefined}
            disabled={loading}
            className={cn(
              "h-16 w-14 md:h-20 md:w-16 rounded-lg border-2 text-center text-3xl md:text-4xl font-medium outline-none transition-all",
              "focus-visible:ring-4 disabled:opacity-50 disabled:cursor-not-allowed",
              d ? (isDark ? "border-[#35BDC8]" : "border-[#0B6377]") : (isDark ? "border-[#1A6872]" : "border-[#0B6377]/40"),
              isDark ? "bg-[#0B363C] text-[#F2F2F2]" : "bg-white text-[#090E17]",
              focusRing,
              errorBorder
            )}
          />
        ))}
      </div>

      {error && (
        <p
          id="otp-error"
          role="alert"
          className={cn("text-xs flex items-center gap-1 -mt-2", errorColor)}
        >
          <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={!isComplete || loading}
        aria-busy={loading}
        className={cn("w-full", ctaClass)}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Verificando...
          </>
        ) : (
          "Verificar"
        )}
      </Button>

      <div className={cn("text-sm text-center", subtitleColor)}>
        Não recebeu o código?{" "}
        {secondsLeft > 0 ? (
          <span className={linkDisabled}>
            Reenviar em {secondsLeft}s
          </span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className={cn(
              "font-medium underline-offset-2 hover:underline",
              linkColor
            )}
          >
            Reenviar código
          </button>
        )}
      </div>
    </form>
  )
}

export { OTPVerificationForm }
export type { OTPVerificationFormProps }

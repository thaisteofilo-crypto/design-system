import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  company: string
  phone: string
  subject: string
  message: string
  newsletter: boolean
}

interface ContactValidatedFormProps {
  onSubmit?: (data: ContactFormData) => void | Promise<void>
  variant?: "card" | "minimal"
  isDark?: boolean
  className?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MESSAGE_MAX = 1000

const SUBJECTS: { value: string; label: string }[] = [
  { value: "sales", label: "Vendas" },
  { value: "support", label: "Suporte" },
  { value: "partnership", label: "Parcerias" },
  { value: "press", label: "Imprensa" },
  { value: "other", label: "Outro" },
]

function ContactValidatedForm({
  onSubmit,
  variant = "card",
  isDark = false,
  className,
}: ContactValidatedFormProps) {
  const [data, setData] = React.useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
    newsletter: false,
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [loading, setLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(false)

  function validate() {
    const e: Record<string, string> = {}
    if (!data.name.trim()) e.name = "Nome é obrigatório"
    if (!data.email.trim()) e.email = "E-mail é obrigatório"
    else if (!EMAIL_RE.test(data.email)) e.email = "Digite um e-mail válido"
    if (!data.message.trim()) e.message = "Mensagem é obrigatória"
    else if (data.message.trim().length < 20)
      e.message = "A mensagem deve ter pelo menos 20 caracteres"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit?.(data)
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setData({
      name: "",
      email: "",
      company: "",
      phone: "",
      subject: "",
      message: "",
      newsletter: false,
    })
    setErrors({})
    setSuccess(false)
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
  const counterColor = isDark ? "text-[#92DCE2]" : "text-[#114F56]"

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
            Mensagem enviada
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
              Obrigado pelo contato! Recebemos sua mensagem.
            </p>
            <p className="text-xs opacity-90">
              Nossa equipe vai responder em até 1 dia útil no e-mail{" "}
              <strong>{data.email}</strong>.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className={cn(
            "text-sm underline-offset-2 hover:underline self-start",
            linkColor
          )}
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  const messageLength = data.message.length
  const messageOver = messageLength > MESSAGE_MAX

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
          Fale com a gente
        </h2>
        <p className={cn("text-sm", subtitleColor)}>
          Preencha os campos abaixo e nossa equipe entrará em contato.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-name" className={labelColor}>
            Nome <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Seu nome"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            disabled={loading}
            aria-required="true"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
            >
              <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email" className={labelColor}>
            E-mail <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="voce@exemplo.com"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            disabled={loading}
            aria-required="true"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
            >
              <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-company" className={labelColor}>
            Empresa <span className={cn("text-xs", subtitleColor)}>(opcional)</span>
          </Label>
          <Input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder="Nome da empresa"
            value={data.company}
            onChange={(e) => setData({ ...data, company: e.target.value })}
            disabled={loading}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-phone" className={labelColor}>
            Telefone <span className={cn("text-xs", subtitleColor)}>(opcional)</span>
          </Label>
          <Input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            disabled={loading}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-subject" className={labelColor}>
          Assunto
        </Label>
        <Select
          value={data.subject}
          onValueChange={(value) =>
            setData({ ...data, subject: (value as string | null) ?? "" })
          }
          disabled={loading}
        >
          <SelectTrigger id="contact-subject" className="w-full h-11">
            <SelectValue placeholder="Selecione um assunto" />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="contact-message" className={labelColor}>
            Mensagem <span aria-hidden="true">*</span>
          </Label>
          <span
            className={cn(
              "text-xs",
              messageOver ? errorColor : counterColor
            )}
            aria-live="polite"
          >
            {messageLength} / {MESSAGE_MAX}
          </span>
        </div>
        <Textarea
          id="contact-message"
          placeholder="Conte mais sobre o que você precisa (mínimo 20 caracteres)"
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          aria-invalid={!!errors.message || messageOver}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-help"
          }
          disabled={loading}
          aria-required="true"
          maxLength={MESSAGE_MAX}
          className="min-h-32"
        />
        {!errors.message && (
          <p id="contact-message-help" className={cn("text-xs", subtitleColor)}>
            Quanto mais contexto, melhor podemos ajudar.
          </p>
        )}
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className={cn("text-xs mt-1 flex items-center gap-1", errorColor)}
          >
            <AlertCircle className="h-3 w-3 inline" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex items-start gap-2">
        <Checkbox
          id="contact-newsletter"
          checked={data.newsletter}
          onCheckedChange={(checked) =>
            setData({ ...data, newsletter: checked === true })
          }
          disabled={loading}
          className="mt-0.5"
        />
        <Label
          htmlFor="contact-newsletter"
          className={cn("text-sm leading-snug", labelColor)}
        >
          Quero receber novidades, conteúdos e atualizações por e-mail.
        </Label>
      </div>

      <Button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className={cn("w-full md:w-auto md:self-start md:px-8", ctaClass)}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          "Enviar mensagem"
        )}
      </Button>
    </form>
  )
}

export { ContactValidatedForm }
export type { ContactValidatedFormProps, ContactFormData }

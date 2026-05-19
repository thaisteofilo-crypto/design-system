import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  MessageCircle,
  GitBranch,
  PenTool,
  Database,
  Mail,
  Calendar,
  Cloud,
  Webhook,
  CreditCard,
  BarChart3,
  MessageSquare,
  Zap,
} from 'lucide-react'
import { IntegrationsSection } from './IntegrationsSection'

const meta = {
  title: 'Design System/Sections/IntegrationsSection',
  component: IntegrationsSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof IntegrationsSection>

export default meta
type Story = StoryObj<typeof meta>

const integrations = [
  { name: 'Slack', description: 'Notificações em tempo real nos canais da sua equipe.', icon: MessageCircle, category: 'Comunicação', href: '#', badge: 'Oficial' },
  { name: 'GitHub', description: 'Conecte repositórios e automatize deploys via pull request.', icon: GitBranch, category: 'Dev', href: '#' },
  { name: 'Figma', description: 'Sincronize tokens de design diretamente do arquivo Figma.', icon: PenTool, category: 'Design', href: '#', badge: 'Novo' },
  { name: 'PostgreSQL', description: 'Conector nativo com SSL e pool gerenciado.', icon: Database, category: 'Dados', href: '#' },
  { name: 'Resend', description: 'Envio transacional de e-mails com templates React.', icon: Mail, category: 'E-mail', href: '#' },
  { name: 'Google Calendar', description: 'Agende reuniões diretamente do painel.', icon: Calendar, category: 'Produtividade', href: '#' },
  { name: 'AWS S3', description: 'Armazenamento de assets com CDN global.', icon: Cloud, category: 'Infra', href: '#' },
  { name: 'Webhooks', description: 'Dispare eventos para qualquer endpoint HTTPS.', icon: Webhook, category: 'API', href: '#' },
  { name: 'Stripe', description: 'Pagamentos recorrentes e cobranças one-shot.', icon: CreditCard, category: 'Pagamento', href: '#', badge: 'Beta' },
]

const integrationsShort = integrations.slice(0, 6)

const integrationsAnalytics = [
  { name: 'Posthog', description: 'Analytics de produto sem cookies de terceiros.', icon: BarChart3, category: 'Analytics', href: '#' },
  { name: 'Intercom', description: 'Chat ao vivo e centro de ajuda integrado.', icon: MessageSquare, category: 'Suporte', href: '#' },
  { name: 'Zapier', description: 'Conecte-se a 5.000+ aplicativos sem código.', icon: Zap, category: 'Automação', href: '#', badge: 'Popular' },
  { name: 'Slack', description: 'Notificações em tempo real nos canais da sua equipe.', icon: MessageCircle, category: 'Comunicação', href: '#' },
]

export const Light: Story = {
  args: {
    badge: 'Integrações',
    title: 'Conecte-se às ferramentas que você já usa',
    subtitle: 'Mais de 50 integrações nativas para acelerar o trabalho da sua equipe.',
    integrations,
    cta: { label: 'Ver todas as integrações', href: '#' },
    columns: 3,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Integrações',
    title: 'Conecte-se às ferramentas que você já usa',
    subtitle: 'Mais de 50 integrações nativas para acelerar o trabalho da sua equipe.',
    integrations,
    cta: { label: 'Ver todas as integrações', href: '#' },
    columns: 3,
    variant: 'dark',
  },
}

export const TwoColumns: Story = {
  args: {
    title: 'Integrações em destaque',
    integrations: integrationsAnalytics,
    columns: 2,
    variant: 'light',
  },
}

export const FourColumns: Story = {
  args: {
    badge: 'Marketplace',
    title: 'Mais de 50 integrações disponíveis',
    integrations,
    columns: 4,
    variant: 'light',
  },
}

export const SemCTA: Story = {
  args: {
    title: 'Integrações em destaque',
    integrations: integrationsShort,
    columns: 3,
    variant: 'dark',
  },
}

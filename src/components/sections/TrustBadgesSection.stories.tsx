import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ShieldCheck,
  Lock,
  FileCheck,
  Award,
  BadgeCheck,
} from 'lucide-react'
import { TrustBadgesSection } from './TrustBadgesSection'

const meta = {
  title: 'Design System/Sections/TrustBadgesSection',
  component: TrustBadgesSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof TrustBadgesSection>

export default meta
type Story = StoryObj<typeof meta>

const compactBadges = [
  { icon: ShieldCheck, label: 'SOC 2 Type II' },
  { icon: Lock, label: 'GDPR' },
  { icon: FileCheck, label: 'LGPD' },
  { icon: Award, label: 'ISO 27001' },
  { icon: BadgeCheck, label: 'HIPAA' },
]

const detailedBadges = [
  {
    icon: ShieldCheck,
    label: 'SOC 2 Type II',
    description: 'Auditoria anual de segurança e disponibilidade.',
  },
  {
    icon: Lock,
    label: 'GDPR',
    description: 'Conformidade total com a regulação europeia.',
  },
  {
    icon: FileCheck,
    label: 'LGPD',
    description: 'Tratamento de dados conforme a lei brasileira.',
  },
  {
    icon: Award,
    label: 'ISO 27001',
    description: 'Padrão internacional de segurança da informação.',
  },
  {
    icon: BadgeCheck,
    label: 'HIPAA',
    description: 'Proteção de dados de saúde nos EUA.',
  },
]

export const Light: Story = {
  args: {
    eyebrow: 'Sua confiança é levada a sério em cada camada do produto.',
    badges: compactBadges,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    eyebrow: 'Sua confiança é levada a sério em cada camada do produto.',
    badges: compactBadges,
    variant: 'dark',
  },
}

export const Teal: Story = {
  args: {
    eyebrow: 'Certificações de segurança e privacidade reconhecidas globalmente.',
    badges: compactBadges,
    variant: 'teal',
  },
}

export const ComDescricao: Story = {
  args: {
    eyebrow: 'Construído sobre as principais certificações de segurança e privacidade.',
    badges: detailedBadges,
    variant: 'light',
  },
}

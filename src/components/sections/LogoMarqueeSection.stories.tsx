import type { Meta, StoryObj } from '@storybook/react-vite'
import { LogoMarqueeSection } from './LogoMarqueeSection'

const meta = {
  title: 'Design System/Sections/LogoMarqueeSection',
  component: LogoMarqueeSection,
  parameters: { layout: 'fullscreen', chromatic: { disableSnapshot: true } },
  tags: ['autodocs'],
} satisfies Meta<typeof LogoMarqueeSection>

export default meta
type Story = StoryObj<typeof meta>

// ─── Shared sample data ───────────────────────────────────────────────────────

const logos = [
  { name: 'Stripe',      initial: 'S'  },
  { name: 'Vercel',      initial: 'V'  },
  { name: 'Linear',      initial: 'L'  },
  { name: 'Notion',      initial: 'N'  },
  { name: 'Figma',       initial: 'F'  },
  { name: 'Supabase',    initial: 'SB' },
  { name: 'PlanetScale', initial: 'PS' },
  { name: 'Resend',      initial: 'R'  },
  { name: 'Clerk',       initial: 'CL' },
  { name: 'Sentry',      initial: 'SE' },
  { name: 'Prisma',      initial: 'PR' },
  { name: 'Railway',     initial: 'RW' },
]

const logosSmall = logos.slice(0, 6)

// ─── Stories ─────────────────────────────────────────────────────────────────

export const Light: Story = {
  args: {
    badge: 'Integrações',
    title: 'Conecta com as ferramentas que você já usa',
    logos,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Integrações',
    title: 'Conecta com as ferramentas que você já usa',
    logos,
    variant: 'dark',
  },
}

export const LightNoHeader: Story = {
  name: 'Light — sem badge e título',
  args: {
    logos,
    variant: 'light',
  },
}

export const DarkNoHeader: Story = {
  name: 'Dark — sem badge e título',
  args: {
    logos,
    variant: 'dark',
  },
}

export const LightFewLogos: Story = {
  name: 'Light — poucos logos',
  args: {
    badge: 'Parceiros',
    title: 'Em boas companhias',
    logos: logosSmall,
    variant: 'light',
  },
}

export const DarkFewLogos: Story = {
  name: 'Dark — poucos logos',
  args: {
    badge: 'Parceiros',
    title: 'Em boas companhias',
    logos: logosSmall,
    variant: 'dark',
  },
}

export const LightTitleOnly: Story = {
  name: 'Light — apenas título',
  args: {
    title: 'Usado por times em todo o mundo',
    logos,
    variant: 'light',
  },
}

export const DarkTitleOnly: Story = {
  name: 'Dark — apenas título',
  args: {
    title: 'Usado por times em todo o mundo',
    logos,
    variant: 'dark',
  },
}

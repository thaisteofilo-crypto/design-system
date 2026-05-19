import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, BarChart2, Shield, Zap, Star, Users } from 'lucide-react'
import {
  GlassCard,
  GlassCardContent,
  GlassCardDescription,
  GlassCardFooter,
  GlassCardHeader,
  GlassCardTitle,
} from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const meta: Meta<typeof GlassCard> = {
  title: 'Design System/UI/GlassCard',
  component: GlassCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof GlassCard>

// ─── Frosted ─────────────────────────────────────────────────────────────────

export const Frosted: Story = {
  render: () => (
    <div
      className="p-12 rounded-3xl"
      style={{
        background: 'linear-gradient(135deg, #0B717F 0%, #1A6872 100%)',
        minWidth: 420,
      }}
    >
      <GlassCard variant="frosted" className="w-80">
        <GlassCardHeader>
          <div className="flex items-center justify-between">
            <GlassCardTitle>Analytics</GlassCardTitle>
            <Badge variant="secondary" className="text-xs">Live</Badge>
          </div>
          <GlassCardDescription>Real-time performance overview</GlassCardDescription>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-4xl font-bold">98.2%</span>
            <span className="text-sm opacity-60 mb-1">uptime</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Requests', value: '1.2M' },
              { label: 'Latency', value: '42ms' },
              { label: 'Errors', value: '0.3%' },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl bg-white/10 p-3 text-center">
                <p className="text-xs opacity-60">{label}</p>
                <p className="font-semibold text-sm mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </GlassCardContent>
        <GlassCardFooter>
          <Button size="sm" className="w-full bg-white/20 hover:bg-white/30 border-white/20 text-current border">
            View full report <ArrowRight className="size-3.5" />
          </Button>
        </GlassCardFooter>
      </GlassCard>
    </div>
  ),
}

// ─── Dark ────────────────────────────────────────────────────────────────────

export const Dark: Story = {
  render: () => (
    <div
      className="p-12 rounded-3xl"
      style={{
        background: 'linear-gradient(135deg, #091717 0%, #0B363C 100%)',
        minWidth: 420,
      }}
    >
      <GlassCard variant="dark" className="w-80">
        <GlassCardHeader>
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Shield className="size-4" />
            </div>
            <div>
              <GlassCardTitle>Security Score</GlassCardTitle>
              <GlassCardDescription>Last scanned 2 hours ago</GlassCardDescription>
            </div>
          </div>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative size-20">
              <svg className="size-20 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2.5" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F2F2F2" strokeWidth="2.5"
                  strokeDasharray="87 100" strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">87</span>
            </div>
            <div className="space-y-2 flex-1">
              {[
                { label: 'Firewall', status: 'Active' },
                { label: '2FA', status: 'Enabled' },
                { label: 'Encryption', status: 'On' },
              ].map(({ label, status }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="opacity-60">{label}</span>
                  <span className="text-[#35BDC8]">{status}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCardContent>
        <GlassCardFooter>
          <Button size="sm" variant="outline" className="w-full border-[#DEF7F9]/20 text-[#DEF7F9] hover:bg-[#DEF7F9]/10">
            Run scan
          </Button>
        </GlassCardFooter>
      </GlassCard>
    </div>
  ),
}

// ─── Black ───────────────────────────────────────────────────────────────────

export const Black: Story = {
  render: () => (
    <div
      className="p-12 rounded-3xl"
      style={{
        background: 'linear-gradient(160deg, #091717 0%, #0B1F1F 100%)',
        minWidth: 420,
      }}
    >
      <GlassCard variant="black" className="w-80">
        <GlassCardHeader>
          <div className="flex items-center justify-between">
            <GlassCardTitle>Pro Plan</GlassCardTitle>
            <Zap className="size-4 opacity-50" />
          </div>
          <GlassCardDescription>Everything you need to scale</GlassCardDescription>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="mb-4">
            <span className="text-3xl font-bold">$49</span>
            <span className="text-sm opacity-50">/month</span>
          </div>
          <ul className="space-y-2">
            {[
              'Unlimited projects',
              '50GB storage',
              'Priority support',
              'Custom domains',
              'Analytics dashboard',
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm">
                <div className="size-1.5 rounded-full bg-white/60" />
                <span className="opacity-80">{feature}</span>
              </li>
            ))}
          </ul>
        </GlassCardContent>
        <GlassCardFooter>
          <Button size="sm" className="w-full bg-[#F2F2F2] text-[#090E17] hover:bg-[#DEF7F9]">
            Get started
          </Button>
        </GlassCardFooter>
      </GlassCard>
    </div>
  ),
}

// ─── All Three ───────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  name: 'All Variants',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="space-y-8">
      {/* Frosted */}
      <div
        className="p-8 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, #0B717F 0%, #1A6872 100%)' }}
      >
        <p className="text-[#DEF7F9]/90 text-xs font-mono uppercase tracking-widest mb-4">frosted</p>
        <div className="flex gap-4 flex-wrap">
          {['sm', 'md', 'lg'].map((blur) => (
            <GlassCard key={blur} variant="frosted" blur={blur as 'sm' | 'md' | 'lg'} className="flex-1 min-w-40 p-4">
              <p className="font-semibold text-[#F2F2F2]">Blur {blur}</p>
              <p className="text-xs text-[#DEF7F9]/80 mt-1">backdrop-blur-{blur}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Dark */}
      <div
        className="p-8 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, #091717 0%, #0B363C 100%)' }}
      >
        <p className="text-[#92DCE2]/80 text-xs font-mono uppercase tracking-widest mb-4">dark</p>
        <div className="flex gap-4 flex-wrap">
          {['sm', 'md', 'lg'].map((blur) => (
            <GlassCard key={blur} variant="dark" blur={blur as 'sm' | 'md' | 'lg'} className="flex-1 min-w-40 p-4">
              <p className="font-semibold text-[#F2F2F2]">Blur {blur}</p>
              <p className="text-xs text-[#92DCE2] mt-1">backdrop-blur-{blur}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Black */}
      <div
        className="p-8 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, #091717 0%, #0B1F1F 100%)' }}
      >
        <p className="text-[#92DCE2]/80 text-xs font-mono uppercase tracking-widest mb-4">black</p>
        <div className="flex gap-4 flex-wrap">
          {['sm', 'md', 'lg'].map((blur) => (
            <GlassCard key={blur} variant="black" blur={blur as 'sm' | 'md' | 'lg'} className="flex-1 min-w-40 p-4">
              <p className="font-semibold text-[#F2F2F2]">Blur {blur}</p>
              <p className="text-xs text-[#92DCE2] mt-1">backdrop-blur-{blur}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  ),
}

// ─── Grid de cards ───────────────────────────────────────────────────────────

export const Dashboard: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div
      className="p-8 rounded-3xl"
      style={{
        background: 'linear-gradient(160deg, #091717 0%, #0B363C 100%)',
        minWidth: 600,
      }}
    >
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: BarChart2, label: 'Revenue', value: '$24.5k', change: '+12%', color: 'text-[#35BDC8]' },
          { icon: Users, label: 'Users', value: '8,432', change: '+5%', color: 'text-[#77C5D5]' },
          { icon: Star, label: 'Rating', value: '4.9', change: '+0.2', color: 'text-[#DD560D]' },
        ].map(({ icon: Icon, label, value, change, color }) => (
          <GlassCard key={label} variant="dark" className="p-4">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-[#92DCE2]">{label}</p>
              <Icon className={`size-4 ${color}`} />
            </div>
            <p className="text-2xl font-bold text-[#F2F2F2]">{value}</p>
            <p className={`text-xs mt-1 ${color}`}>{change} this month</p>
          </GlassCard>
        ))}
      </div>
    </div>
  ),
}

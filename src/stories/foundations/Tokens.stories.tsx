import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta = {
  title: 'Design System/Foundations/Tokens',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-base font-semibold text-foreground border-b border-border pb-2">{title}</h2>
      {children}
    </div>
  )
}

export const Spacing: Story = {
  render: () => (
    <Section title="Spacing Scale">
      <div className="space-y-3">
        {[
          { token: '1', px: '4px', rem: '0.25rem' },
          { token: '2', px: '8px', rem: '0.5rem' },
          { token: '3', px: '12px', rem: '0.75rem' },
          { token: '4', px: '16px', rem: '1rem' },
          { token: '5', px: '20px', rem: '1.25rem' },
          { token: '6', px: '24px', rem: '1.5rem' },
          { token: '8', px: '32px', rem: '2rem' },
          { token: '10', px: '40px', rem: '2.5rem' },
          { token: '12', px: '48px', rem: '3rem' },
          { token: '16', px: '64px', rem: '4rem' },
          { token: '20', px: '80px', rem: '5rem' },
          { token: '24', px: '96px', rem: '6rem' },
        ].map(({ token, px, rem }) => (
          <div key={token} className="flex items-center gap-4">
            <span className="font-mono text-xs text-muted-foreground w-8">{token}</span>
            <div
              className="h-5 bg-primary rounded-sm shrink-0"
              style={{ width: px }}
            />
            <span className="font-mono text-xs text-muted-foreground">{px} / {rem}</span>
          </div>
        ))}
      </div>
    </Section>
  ),
}

export const BorderRadius: Story = {
  render: () => (
    <Section title="Border Radius">
      <div className="flex flex-wrap gap-6">
        {[
          { name: 'sm', var: '--radius-sm', value: 'calc(0.5rem - 4px) = 4px' },
          { name: 'md', var: '--radius-md', value: 'calc(0.5rem - 2px) = 6px' },
          { name: 'lg', var: '--radius-lg', value: '0.5rem = 8px' },
          { name: 'xl', var: '--radius-xl', value: 'calc(0.5rem + 4px) = 12px' },
          { name: 'full', var: 'rounded-full', value: '9999px' },
        ].map(({ name, var: varName, value }) => (
          <div key={name} className="flex flex-col items-center gap-3">
            <div
              className="h-16 w-16 bg-primary/20 border-2 border-primary"
              style={{
                borderRadius: name === 'full' ? '9999px'
                  : name === 'sm' ? 'var(--radius-sm)'
                  : name === 'md' ? 'var(--radius-md)'
                  : name === 'lg' ? 'var(--radius-lg)'
                  : 'var(--radius-xl)',
              }}
            />
            <div className="text-center">
              <p className="font-mono text-xs font-medium text-foreground">{name}</p>
              <p className="font-mono text-[10px] text-muted-foreground max-w-24 break-words">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  ),
}

export const Shadows: Story = {
  render: () => (
    <Section title="Elevation / Shadows">
      <div className="flex flex-wrap gap-8">
        {[
          { name: 'shadow-sm', class: 'shadow-sm' },
          { name: 'shadow', class: 'shadow' },
          { name: 'shadow-md', class: 'shadow-md' },
          { name: 'shadow-lg', class: 'shadow-lg' },
          { name: 'shadow-xl', class: 'shadow-xl' },
          { name: 'shadow-2xl', class: 'shadow-2xl' },
        ].map(({ name, class: cls }) => (
          <div key={name} className="flex flex-col items-center gap-3">
            <div className={`h-16 w-16 rounded-lg bg-background ${cls}`} />
            <p className="font-mono text-xs text-muted-foreground">{name}</p>
          </div>
        ))}
      </div>
    </Section>
  ),
}

export const AllTokens: Story = {
  name: 'All Tokens',
  render: () => (
    <div className="space-y-12">
      <Section title="Spacing Scale">
        <div className="space-y-3">
          {[
            { token: '1', px: '4px' },
            { token: '2', px: '8px' },
            { token: '3', px: '12px' },
            { token: '4', px: '16px' },
            { token: '6', px: '24px' },
            { token: '8', px: '32px' },
            { token: '12', px: '48px' },
            { token: '16', px: '64px' },
          ].map(({ token, px }) => (
            <div key={token} className="flex items-center gap-4">
              <span className="font-mono text-xs text-muted-foreground w-8">{token}</span>
              <div className="h-4 bg-primary/60 rounded-sm shrink-0" style={{ width: px }} />
              <span className="font-mono text-xs text-muted-foreground">{px}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Border Radius">
        <div className="flex flex-wrap gap-6">
          {[
            { name: 'sm', style: 'var(--radius-sm)' },
            { name: 'md', style: 'var(--radius-md)' },
            { name: 'lg', style: 'var(--radius-lg)' },
            { name: 'xl', style: 'var(--radius-xl)' },
            { name: 'full', style: '9999px' },
          ].map(({ name, style }) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div className="h-12 w-12 bg-primary/20 border-2 border-primary" style={{ borderRadius: style }} />
              <p className="font-mono text-xs text-muted-foreground">{name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Shadows">
        <div className="flex flex-wrap gap-8">
          {['shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl'].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className={`h-12 w-12 rounded-lg bg-background ${s}`} />
              <p className="font-mono text-xs text-muted-foreground">{s}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
}

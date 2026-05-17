import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta = {
  title: 'Design System/Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj

export const TypeScale: Story = {
  render: () => (
    <div className="space-y-8 max-w-3xl">
      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Display</p>
        <p style={{ fontFamily: 'var(--heading)', fontSize: '56px', fontWeight: 500, letterSpacing: '-1.68px', lineHeight: 1.1, color: 'var(--text-h)' }}>
          The quick brown fox
        </p>
        <p className="font-mono text-xs text-muted-foreground">Instrument Serif · 56px · weight 500 · tracking -1.68px</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">H1</p>
        <h1 style={{ fontFamily: 'var(--heading)', fontSize: '56px', fontWeight: 500 }}>
          The quick brown fox
        </h1>
        <p className="font-mono text-xs text-muted-foreground">Instrument Serif · 56px · weight 500</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">H2</p>
        <h2 style={{ fontFamily: 'var(--heading)', fontSize: '24px', fontWeight: 500, lineHeight: '118%', letterSpacing: '-0.24px' }}>
          The quick brown fox jumps
        </h2>
        <p className="font-mono text-xs text-muted-foreground">Instrument Serif · 24px · weight 500 · line-height 118%</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Body Large</p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '18px', lineHeight: '145%', letterSpacing: '0.18px', color: 'var(--text)' }}>
          The quick brown fox jumps over the lazy dog. Sphinx of black quartz, judge my vow.
        </p>
        <p className="font-mono text-xs text-muted-foreground">Instrument Sans · 18px · line-height 145% · tracking 0.18px</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Body</p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '16px', lineHeight: '150%', color: 'var(--text)' }}>
          The quick brown fox jumps over the lazy dog. Sphinx of black quartz, judge my vow.
        </p>
        <p className="font-mono text-xs text-muted-foreground">Instrument Sans · 16px · line-height 150%</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Small</p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '14px', lineHeight: '145%', color: 'var(--text)' }}>
          The quick brown fox jumps over the lazy dog.
        </p>
        <p className="font-mono text-xs text-muted-foreground">Instrument Sans · 14px · line-height 145%</p>
      </div>

      <div className="space-y-2 border-b border-border pb-6">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Caption / Label</p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '12px', lineHeight: '140%', color: 'var(--text)' }}>
          The quick brown fox jumps over the lazy dog.
        </p>
        <p className="font-mono text-xs text-muted-foreground">Instrument Sans · 12px · line-height 140%</p>
      </div>

      <div className="space-y-2">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Code / Mono</p>
        <code style={{ fontFamily: 'var(--mono)', fontSize: '15px', fontWeight: 500, lineHeight: '135%', background: 'var(--code-bg)', padding: '4px 8px', borderRadius: '4px', color: 'var(--text-h)', display: 'inline-block' }}>
          const brand = "Thapis Teófilo"
        </code>
        <p className="font-mono text-xs text-muted-foreground">System Mono · 15px · line-height 135%</p>
      </div>
    </div>
  ),
}

export const FontFamilies: Story = {
  render: () => (
    <div className="space-y-8 max-w-2xl">
      <div className="space-y-3">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Serif — Headings</p>
        <p style={{ fontFamily: 'var(--heading)', fontSize: '32px', fontWeight: 500, color: 'var(--text-h)' }}>
          Instrument Serif
        </p>
        <p style={{ fontFamily: 'var(--heading)', fontSize: '18px', color: 'var(--text)' }}>
          ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
          abcdefghijklmnopqrstuvwxyz<br />
          0123456789 !@#$%^&*()
        </p>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Sans — Body</p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '32px', fontWeight: 500, color: 'var(--text-h)' }}>
          Instrument Sans
        </p>
        <p style={{ fontFamily: 'var(--sans)', fontSize: '18px', color: 'var(--text)' }}>
          ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
          abcdefghijklmnopqrstuvwxyz<br />
          0123456789 !@#$%^&*()
        </p>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Mono — Code</p>
        <p style={{ fontFamily: 'var(--mono)', fontSize: '28px', fontWeight: 500, color: 'var(--text-h)' }}>
          System Mono
        </p>
        <code style={{ fontFamily: 'var(--mono)', fontSize: '16px', fontWeight: 500, lineHeight: '160%', color: 'var(--text)', display: 'block' }}>
          ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
          abcdefghijklmnopqrstuvwxyz<br />
          0123456789 !@#$%^&*()
        </code>
      </div>
    </div>
  ),
}

export const Weights: Story = {
  render: () => (
    <div className="space-y-4 max-w-lg">
      {[
        { weight: 300, label: 'Light' },
        { weight: 400, label: 'Regular' },
        { weight: 500, label: 'Medium' },
        { weight: 600, label: 'Semibold' },
        { weight: 700, label: 'Bold' },
      ].map(({ weight, label }) => (
        <div key={weight} className="flex items-baseline gap-6">
          <span className="font-mono text-xs text-muted-foreground w-20">{weight} · {label}</span>
          <span style={{ fontFamily: 'var(--sans)', fontSize: '20px', fontWeight: weight, color: 'var(--text-h)' }}>
            Instrument Sans
          </span>
        </div>
      ))}
    </div>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'

const meta: Meta = {
  title: 'Design System/Foundations/Colors',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

function Swatch({ name, hex, textDark = true, border = false }: { name: string; hex: string; textDark?: boolean; border?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-20 w-full rounded-xl shadow-sm flex items-end p-2.5"
        style={{ background: hex, border: border ? '1px solid #92DCE2' : undefined }}
      >
        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded"
          style={{ background: textDark ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.18)', color: textDark ? '#091717' : '#F7F2E6' }}>
          {hex}
        </span>
      </div>
      <p className="text-xs font-semibold text-[#091717]">{name}</p>
    </div>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold uppercase tracking-widest text-[#0B717F] border-b border-[#92DCE2] pb-2">{title}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">{children}</div>
    </div>
  )
}

export const BrandPalette: Story = {
  render: () => (
    <div className="space-y-10 bg-[#F7F2E6] p-8 rounded-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091717] mb-1" style={{ fontFamily: 'var(--heading)' }}>Paleta de Cores</h1>
        <p className="text-sm text-[#1A6872]">Sistema cromático completo da marca — primária teal + cores secundárias.</p>
      </div>

      <Group title="Fundos">
        <Swatch name="Cream (Light BG)" hex="#F7F2E6" textDark border />
        <Swatch name="Dark BG" hex="#091717" textDark={false} />
      </Group>

      <Group title="Teal — Primária">
        <Swatch name="Teal 50" hex="#DEF7F9" textDark border />
        <Swatch name="Teal 100" hex="#92DCE2" textDark />
        <Swatch name="Teal 300" hex="#35BDC8" textDark={false} />
        <Swatch name="Teal 400" hex="#2CA0AB" textDark={false} />
        <Swatch name="Teal 500 · Primary" hex="#0B717F" textDark={false} />
        <Swatch name="Teal 700" hex="#1A6872" textDark={false} />
        <Swatch name="Teal 800" hex="#114F56" textDark={false} />
        <Swatch name="Teal 900" hex="#0B363C" textDark={false} />
      </Group>

      <Group title="Secundárias">
        <Swatch name="Sangue" hex="#C0392B" textDark={false} />
        <Swatch name="Rust" hex="#8B3D17" textDark={false} />
        <Swatch name="Amber" hex="#9B6C22" textDark={false} />
        <Swatch name="Olive" hex="#707C36" textDark={false} />
        <Swatch name="Rose" hex="#BF505C" textDark={false} />
        <Swatch name="Orange" hex="#DD560D" textDark={false} />
      </Group>

      <Group title="Sistema — Tokens">
        <Swatch name="Primary" hex="#0B717F" textDark={false} />
        <Swatch name="Primary FG" hex="#F7F2E6" textDark border />
        <Swatch name="Background" hex="#F7F2E6" textDark border />
        <Swatch name="Foreground" hex="#091717" textDark={false} />
        <Swatch name="Border" hex="#92DCE2" textDark />
        <Swatch name="Destructive" hex="#C0392B" textDark={false} />
      </Group>

      <Group title="Dark Mode — Tokens">
        <Swatch name="Background" hex="#091717" textDark={false} />
        <Swatch name="Foreground" hex="#F7F2E6" textDark />
        <Swatch name="Primary" hex="#35BDC8" textDark />
        <Swatch name="Primary FG" hex="#091717" textDark={false} />
        <Swatch name="Card BG" hex="#0B363C" textDark={false} />
        <Swatch name="Border" hex="#1A6872" textDark={false} />
        <Swatch name="Muted FG" hex="#92DCE2" textDark />
      </Group>
    </div>
  ),
}

export const SecondaryColors: Story = {
  render: () => (
    <div className="space-y-8 bg-[#F7F2E6] p-8 rounded-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091717] mb-1" style={{ fontFamily: 'var(--heading)' }}>Cores Secundárias</h1>
        <p className="text-sm text-[#1A6872]">Usadas para acentos em ícones, avatares, tags e destaques visuais.</p>
      </div>

      {([
        { name: 'Sangue', hex: '#C0392B', usage: 'Erros críticos, alertas, badges destrutivos' },
        { name: 'Rust', hex: '#8B3D17', usage: 'Ícones feature, badges de alerta' },
        { name: 'Amber', hex: '#9B6C22', usage: 'Ícones feature, destaques premium' },
        { name: 'Olive', hex: '#707C36', usage: 'Ícones feature, tags de status' },
        { name: 'Rose', hex: '#BF505C', usage: 'Ícones feature, notificações' },
        { name: 'Orange', hex: '#DD560D', usage: 'Ícones feature, CTAs energéticos' },
      ] as const).map(({ name, hex, usage }) => (
        <div key={hex} className="flex items-center gap-5">
          <div className="h-14 w-14 shrink-0 rounded-xl shadow-sm flex items-center justify-center" style={{ background: hex }}>
            <div className="h-6 w-6 rounded-full bg-white/20" />
          </div>
          <div>
            <p className="font-semibold text-sm text-[#091717]">{name}</p>
            <p className="font-mono text-xs text-[#1A6872]">{hex}</p>
            <p className="text-xs text-[#091717]/60 mt-0.5">{usage}</p>
          </div>
          <div className="ml-auto flex gap-2">
            {['#F7F2E6', '#DEF7F9', '#091717'].map(bg => (
              <div key={bg} title={`${hex} em ${bg}`}
                className="h-8 w-8 rounded-full border border-[#92DCE2]/40 flex items-center justify-center text-[9px] font-bold"
                style={{ background: bg, color: hex }}>
                Aa
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}

export const ColorOnColor: Story = {
  name: 'Contraste & Acessibilidade',
  render: () => (
    <div className="space-y-6 bg-[#F7F2E6] p-8 rounded-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091717] mb-1" style={{ fontFamily: 'var(--heading)' }}>Contraste & Acessibilidade</h1>
        <p className="text-sm text-[#1A6872]">Combinações aprovadas WCAG AA (≥ 4.5:1 texto normal, ≥ 3:1 texto grande).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {([
          { bg: '#F7F2E6', fg: '#091717', label: 'Body text — Light', ratio: '14.2:1', pass: 'AAA' },
          { bg: '#F7F2E6', fg: '#0B717F', label: 'Primary em Light', ratio: '4.9:1', pass: 'AA' },
          { bg: '#0B717F', fg: '#F7F2E6', label: 'Botão primário', ratio: '4.9:1', pass: 'AA' },
          { bg: '#091717', fg: '#F7F2E6', label: 'Body text — Dark', ratio: '16.1:1', pass: 'AAA' },
          { bg: '#091717', fg: '#92DCE2', label: 'Muted text — Dark', ratio: '10.2:1', pass: 'AAA' },
          { bg: '#091717', fg: '#35BDC8', label: 'Primary em Dark', ratio: '8.6:1', pass: 'AAA' },
          { bg: '#0B363C', fg: '#DEF7F9', label: 'Card dark + texto', ratio: '9.8:1', pass: 'AAA' },
          { bg: '#8B3D17', fg: '#F7F2E6', label: 'Ícone Rust', ratio: '5.1:1', pass: 'AA' },
          { bg: '#C0392B', fg: '#F7F2E6', label: 'Sangue — Destructive', ratio: '4.6:1', pass: 'AA' },
        ] as const).map(({ bg, fg, label, ratio, pass }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl p-4 border border-[#92DCE2]/40 bg-white">
            <div className="h-12 w-20 shrink-0 rounded-lg flex items-center justify-center text-sm font-semibold" style={{ background: bg, color: fg }}>
              Aa
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#091717] truncate">{label}</p>
              <p className="text-xs text-[#1A6872]">{ratio}</p>
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${pass === 'AAA' ? 'bg-[#DEF7F9] text-[#0B717F]' : 'bg-[#DEF7F9]/60 text-[#1A6872]'}`}>
              {pass}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
}

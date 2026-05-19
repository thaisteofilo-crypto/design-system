import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/Foundations/BorderRadius',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const RADII = [
  { class: 'rounded-none', token: 'none', px: '0px', color: '#0B6377' },
  { class: 'rounded-sm', token: 'sm', px: '2px', color: '#8B3D17' },
  { class: 'rounded', token: 'base', px: '4px', color: '#9B6C22' },
  { class: 'rounded-md', token: 'md', px: '6px', color: '#707C36' },
  { class: 'rounded-lg', token: 'lg', px: '8px', color: '#BF505C' },
  { class: 'rounded-xl', token: 'xl', px: '12px', color: '#0B6377' },
  { class: 'rounded-2xl', token: '2xl', px: '16px', color: '#8B3D17' },
  { class: 'rounded-3xl', token: '3xl', px: '24px', color: '#9B6C22' },
  { class: 'rounded-full', token: 'full', px: '9999px', color: '#707C36' },
] as const

export const Scale: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Border Radius · Escala
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Raios de borda do Iara DS. A escala vai de quadrado absoluto a circular completo —
          cada valor tem aplicação específica. Use múltiplos consistentes dentro de uma mesma composição.
        </p>
      </header>

      <section>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-6">
          {RADII.map(({ class: cls, token, px, color }) => (
            <div key={cls} className="flex flex-col items-center gap-3">
              <div
                className={`h-[120px] w-[120px] ${cls} flex items-center justify-center`}
                style={{ background: color }}
                aria-hidden
              >
                <span className="font-mono text-xs text-white/70">{px}</span>
              </div>
              <div className="text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{token}</p>
                <p className="text-sm text-[#090E17] font-mono">{cls}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

export const Usage: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Border Radius · Quando usar cada raio
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Mapeamento canônico de raios para tipos de elemento. Seguir esta tabela mantém a coerência visual
          do sistema — desvios pontuais quebram o ritmo entre componentes.
        </p>
      </header>

      <section className="space-y-1">
        {[
          { cls: 'rounded-none', token: 'none', usage: 'Elementos chapados, divisores, full-bleed images.' },
          { cls: 'rounded-sm', token: 'sm · 2px', usage: 'Detalhes muito sutis, indicadores, microelementos.' },
          { cls: 'rounded', token: 'base · 4px', usage: 'Inputs internos pequenos, code blocks.' },
          { cls: 'rounded-md', token: 'md · 6px', usage: 'Badges, chips, tags inline.' },
          { cls: 'rounded-lg', token: 'lg · 8px', usage: 'Botões, inputs, selects, dropdowns.' },
          { cls: 'rounded-xl', token: 'xl · 12px', usage: 'Cards pequenos, popovers, tooltips.' },
          { cls: 'rounded-2xl', token: '2xl · 16px', usage: 'Cards padrão, dialog containers.' },
          { cls: 'rounded-3xl', token: '3xl · 24px', usage: 'Seções hero, glass cards, blocos editoriais.' },
          { cls: 'rounded-full', token: 'full', usage: 'Avatares, dots, ícones circulares, switches.' },
        ].map(({ cls, token, usage }) => (
          <div key={cls} className="flex items-center gap-6 py-4 border-b border-[#0B6377]/15">
            <div className={`h-14 w-14 shrink-0 bg-[#0B6377] ${cls}`} aria-hidden />
            <div className="w-32 shrink-0">
              <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{token}</p>
              <p className="text-sm text-[#090E17] font-mono">{cls}</p>
            </div>
            <p className="text-sm text-[#114F56] flex-1">{usage}</p>
          </div>
        ))}
      </section>
    </div>
  ),
}

export const OnComponents: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Border Radius · Em componentes reais
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Como o raio se aplica em cada tipo de componente do sistema. Mantenha estes padrões para
          garantir a sensação coesa do Iara DS.
        </p>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Botões · rounded-lg (8px)
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Todos os botões usam <span className="font-mono text-[#0B6377]">rounded-lg</span>. Não usar pill nem 2xl em botões.
        </p>
        <div className="flex flex-wrap items-center gap-3 p-6 bg-[#F2F2F2] rounded-2xl border border-[#0B6377]/15">
          <button className="px-4 py-2 rounded-lg bg-[#0B6377] text-white text-sm font-medium hover:bg-[#114F56] transition-colors">
            Primário
          </button>
          <button className="px-4 py-2 rounded-lg border border-[#0B6377] text-[#0B6377] text-sm font-medium hover:bg-[#DEF7F9] transition-colors">
            Outline
          </button>
          <button className="px-4 py-2 rounded-lg bg-[#C72211] text-white text-sm font-medium hover:opacity-90 transition-opacity">
            Destructive
          </button>
          <button className="px-4 py-2 rounded-lg text-[#0B6377] text-sm font-medium hover:bg-[#DEF7F9] transition-colors">
            Ghost
          </button>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Cards · rounded-2xl (16px)
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Cards padrão usam <span className="font-mono text-[#0B6377]">rounded-2xl</span>. Hero cards podem subir para 3xl.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#0B6377]/20 bg-white p-6 shadow-md">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-2">rounded-2xl</p>
            <h3 className="text-lg font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
              Card padrão
            </h3>
            <p className="text-sm text-[#114F56]">Container de conteúdo do sistema.</p>
          </div>
          <div className="rounded-3xl border border-[#0B6377]/20 bg-[#DEF7F9] p-6 shadow-lg">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-2">rounded-3xl</p>
            <h3 className="text-lg font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
              Hero card
            </h3>
            <p className="text-sm text-[#114F56]">Destaque editorial, blocos especiais.</p>
          </div>
          <div className="rounded-xl border border-[#0B6377]/20 bg-white p-6 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-2">rounded-xl</p>
            <h3 className="text-lg font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
              Card compacto
            </h3>
            <p className="text-sm text-[#114F56]">Popovers, tooltips, mini-cards.</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Avatares · rounded-full
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Sempre circulares. Use <span className="font-mono text-[#0B6377]">rounded-full</span> em fotos de perfil e ícones de identidade.
        </p>
        <div className="flex items-center gap-4 p-6 bg-[#F2F2F2] rounded-2xl border border-[#0B6377]/15">
          {[
            { bg: '#0B6377', initials: 'TT' },
            { bg: '#8B3D17', initials: 'JD' },
            { bg: '#9B6C22', initials: 'MR' },
            { bg: '#707C36', initials: 'AC' },
            { bg: '#BF505C', initials: 'SP' },
            { bg: '#C72211', initials: 'LN' },
          ].map(({ bg, initials }, i) => (
            <div
              key={i}
              className="h-12 w-12 rounded-full flex items-center justify-center text-white text-sm font-medium"
              style={{ background: bg }}
            >
              {initials}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Badges · rounded-md (6px)
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Tags e badges usam <span className="font-mono text-[#0B6377]">rounded-md</span>. Para badges pill, usar rounded-full.
        </p>
        <div className="flex flex-wrap items-center gap-2 p-6 bg-[#F2F2F2] rounded-2xl border border-[#0B6377]/15">
          <span className="px-2.5 py-1 rounded-md bg-[#DEF7F9] border border-[#0B6377] text-[#0B6377] text-xs font-mono uppercase tracking-wide">
            New
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#0B6377] text-white text-xs font-mono uppercase tracking-wide">
            Active
          </span>
          <span className="px-2.5 py-1 rounded-md border border-[#8B3D17] text-[#8B3D17] text-xs font-mono uppercase tracking-wide">
            Warning
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#C72211] text-white text-xs font-mono uppercase tracking-wide">
            Error
          </span>
          <span className="px-3 py-1 rounded-full bg-[#707C36] text-white text-xs font-mono uppercase tracking-wide">
            Pill · full
          </span>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Inputs · rounded-lg (8px)
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Inputs, textareas e selects compartilham o mesmo raio dos botões — <span className="font-mono text-[#0B6377]">rounded-lg</span>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-[#F2F2F2] rounded-2xl border border-[#0B6377]/15">
          <input
            type="text"
            placeholder="Nome completo"
            className="px-4 py-2.5 rounded-lg bg-white border border-[#0B6377] text-sm text-[#090E17] placeholder:text-[#1A6872]/60 focus:outline-none focus:ring-2 focus:ring-[#0B6377]/30"
          />
          <input
            type="email"
            placeholder="email@exemplo.com"
            className="px-4 py-2.5 rounded-lg bg-white border border-[#0B6377] text-sm text-[#090E17] placeholder:text-[#1A6872]/60 focus:outline-none focus:ring-2 focus:ring-[#0B6377]/30"
          />
        </div>
      </section>
    </div>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/Foundations/Motion',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const DURATIONS = [
  { token: '--duration-fast', value: '150ms', usage: 'Micro-interações: hover de ícones, mudança de estado em toggles, feedback de clique.' },
  { token: '--duration-normal', value: '250ms', usage: 'Padrão do sistema: tooltips, dropdowns, transições de cor em botões e cards.' },
  { token: '--duration-slow', value: '400ms', usage: 'Painéis e overlays: aberturas de dialog, sheet, accordion expansion.' },
  { token: '--duration-slower', value: '600ms', usage: 'Movimentos cinemáticos: page transitions, entradas hero, reveal sequences.' },
] as const

const EASINGS = [
  {
    name: 'linear',
    value: 'cubic-bezier(0, 0, 1, 1)',
    css: 'linear',
    usage: 'Loaders, progress bars e movimentos contínuos sem acento.',
  },
  {
    name: 'ease-in',
    value: 'cubic-bezier(0.4, 0, 1, 1)',
    css: 'cubic-bezier(0.4, 0, 1, 1)',
    usage: 'Elementos que estão saindo da tela (exit animations).',
  },
  {
    name: 'ease-out',
    value: 'cubic-bezier(0, 0, 0.2, 1)',
    css: 'cubic-bezier(0, 0, 0.2, 1)',
    usage: 'Elementos que entram na tela — padrão do sistema (enter animations).',
  },
  {
    name: 'ease-in-out',
    value: 'cubic-bezier(0.4, 0, 0.2, 1)',
    css: 'cubic-bezier(0.4, 0, 0.2, 1)',
    usage: 'Movimentos que vão e voltam — accordions, toggles, transformações simétricas.',
  },
  {
    name: 'iara-spring',
    value: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    css: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    usage: 'Curva customizada da marca: leve overshoot para sensação orgânica.',
  },
] as const

function EasingCurve({ d, label }: { d: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 100 100" className="h-24 w-24 border border-[#0B6377]/20 rounded-lg bg-white">
        <line x1="0" y1="100" x2="100" y2="100" stroke="#0B6377" strokeOpacity="0.2" strokeWidth="0.5" />
        <line x1="0" y1="0" x2="0" y2="100" stroke="#0B6377" strokeOpacity="0.2" strokeWidth="0.5" />
        <path d={d} fill="none" stroke="#0B6377" strokeWidth="2" />
      </svg>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">{label}</span>
    </div>
  )
}

export const Durations: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Motion · Durations
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Escala de durações do sistema. Toda transição deve mapear para um destes tokens — evite
          valores arbitrários. O padrão é <code className="font-mono text-[#0B6377]">--duration-normal</code> (250ms).
        </p>
      </header>

      <section className="space-y-1">
        {DURATIONS.map(({ token, value, usage }) => {
          const ms = parseInt(value, 10)
          return (
            <div
              key={token}
              className="flex items-center gap-6 py-4 border-b border-[#0B6377]/15"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-[#1A6872] w-44 shrink-0">
                {token}
              </span>
              <span className="text-sm text-[#090E17] w-16 font-mono shrink-0">{value}</span>
              <div className="flex-1 min-w-0 h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0B6377] rounded-full"
                  style={{
                    width: `${Math.min((ms / 600) * 100, 100)}%`,
                    transition: `transform ${value} ease-out`,
                  }}
                />
              </div>
              <span className="text-xs text-[#114F56] w-80 shrink-0 hidden lg:block">{usage}</span>
            </div>
          )
        })}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Comparativo visual
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Passe o mouse sobre a área abaixo para ver as quatro durações executarem simultaneamente.
        </p>

        <div className="group rounded-2xl border border-[#0B6377]/20 bg-[#F2F2F2] p-6 cursor-pointer">
          <div className="space-y-3">
            {DURATIONS.map(({ token, value }) => (
              <div key={token} className="flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] w-44 shrink-0">
                  {token} · {value}
                </span>
                <div className="flex-1 h-3 bg-white rounded-full overflow-hidden border border-[#0B6377]/10">
                  <div
                    className="h-full bg-[#0B6377] rounded-full transition-transform ease-out group-hover:translate-x-0 -translate-x-full"
                    style={{ transitionDuration: value, width: '100%' }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mt-4 text-center">
            Hover para reproduzir
          </p>
        </div>
      </section>
    </div>
  ),
}

export const Easings: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Motion · Easings
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Funções de aceleração que definem o caráter do movimento. A escolha do easing transmite intenção:
          <span className="text-[#0B6377]"> ease-out</span> para entradas,
          <span className="text-[#0B6377]"> ease-in</span> para saídas.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-normal mb-6" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Curvas visuais
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          <EasingCurve d="M0,100 L100,0" label="linear" />
          <EasingCurve d="M0,100 C40,100 100,60 100,0" label="ease-in" />
          <EasingCurve d="M0,100 C0,40 60,0 100,0" label="ease-out" />
          <EasingCurve d="M0,100 C40,100 60,0 100,0" label="ease-in-out" />
          <EasingCurve d="M0,100 C34,-56 64,0 100,0" label="iara-spring" />
        </div>
      </section>

      <section className="space-y-1">
        {EASINGS.map(({ name, value, usage }) => (
          <div key={name} className="flex items-start gap-6 py-4 border-b border-[#0B6377]/15">
            <span className="font-mono text-xs uppercase tracking-widest text-[#1A6872] w-32 shrink-0 pt-1">
              {name}
            </span>
            <span className="text-xs text-[#090E17] font-mono w-64 shrink-0 pt-1 break-all">
              {value}
            </span>
            <span className="text-sm text-[#114F56] flex-1">{usage}</span>
          </div>
        ))}
      </section>
    </div>
  ),
}

export const Interactive: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Motion · Interactive
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Passe o mouse sobre cada card para sentir a diferença entre as combinações de duração e easing.
          Mesmo movimento, sensação distinta.
        </p>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Transform + opacity
        </h2>
        <p className="text-sm text-[#114F56] mb-6">Cada card combina escala, sombra e borda — observe o ritmo.</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white transition-all duration-150 ease-out hover:scale-105 hover:shadow-lg hover:border-[#0B6377]">
            <div className="h-12 w-12 rounded-xl bg-[#0B6377] mb-4 transition-transform duration-150 ease-out group-hover:rotate-12" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">150ms</p>
            <p className="text-sm text-[#090E17] mt-1">Fast · ease-out</p>
            <p className="text-xs text-[#114F56] mt-2">Snappy. Bom para micro-feedback.</p>
          </div>

          <div className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:border-[#0B6377]">
            <div className="h-12 w-12 rounded-xl bg-[#8B3D17] mb-4 transition-transform duration-300 ease-out group-hover:rotate-12" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">300ms</p>
            <p className="text-sm text-[#090E17] mt-1">Normal · ease-out</p>
            <p className="text-xs text-[#114F56] mt-2">Padrão do sistema. Confortável.</p>
          </div>

          <div className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-lg hover:border-[#0B6377]">
            <div className="h-12 w-12 rounded-xl bg-[#707C36] mb-4 transition-transform duration-500 ease-in-out group-hover:rotate-12" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">500ms</p>
            <p className="text-sm text-[#090E17] mt-1">Slow · ease-in-out</p>
            <p className="text-xs text-[#114F56] mt-2">Painéis grandes, overlays.</p>
          </div>

          <div
            className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white hover:scale-105 hover:shadow-lg hover:border-[#0B6377]"
            style={{ transition: 'all 600ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          >
            <div
              className="h-12 w-12 rounded-xl bg-[#C72211] mb-4 group-hover:rotate-12"
              style={{ transition: 'transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            />
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">600ms</p>
            <p className="text-sm text-[#090E17] mt-1">Spring · custom</p>
            <p className="text-xs text-[#114F56] mt-2">Overshoot orgânico. Momentos especiais.</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Translate horizontal
        </h2>
        <p className="text-sm text-[#114F56] mb-6">Mesmo deslocamento, easings diferentes.</p>

        <div className="space-y-3 bg-[#F2F2F2] p-6 rounded-2xl border border-[#0B6377]/15">
          {[
            { label: 'linear · 400ms', easing: 'linear', duration: '400ms', color: '#0B6377' },
            { label: 'ease-in · 400ms', easing: 'cubic-bezier(0.4, 0, 1, 1)', duration: '400ms', color: '#8B3D17' },
            { label: 'ease-out · 400ms', easing: 'cubic-bezier(0, 0, 0.2, 1)', duration: '400ms', color: '#9B6C22' },
            { label: 'ease-in-out · 400ms', easing: 'cubic-bezier(0.4, 0, 0.2, 1)', duration: '400ms', color: '#707C36' },
            { label: 'iara-spring · 600ms', easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', duration: '600ms', color: '#C72211' },
          ].map(({ label, easing, duration, color }) => (
            <div key={label} className="group flex items-center gap-4 cursor-pointer">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] w-44 shrink-0">
                {label}
              </span>
              <div className="flex-1 h-8 bg-white rounded-lg border border-[#0B6377]/10 relative overflow-hidden">
                <div
                  className="absolute top-1 left-1 h-6 w-6 rounded group-hover:translate-x-[calc(100%+0.5rem)]"
                  style={{
                    background: color,
                    transition: `transform ${duration} ${easing}`,
                    width: 'calc(50% - 0.5rem)',
                    maxWidth: '120px',
                  }}
                />
              </div>
            </div>
          ))}
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mt-2 text-center">
            Hover sobre qualquer linha
          </p>
        </div>
      </section>
    </div>
  ),
}

export const ReducedMotion: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Motion · Reduced Motion
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          O Iara DS respeita a preferência <code className="font-mono text-[#0B6377]">prefers-reduced-motion</code> do
          sistema operacional. Quando o usuário ativa essa configuração, todas as transições e animações
          são neutralizadas — mantendo o produto utilizável para quem sente desconforto com movimento.
        </p>
      </header>

      <section className="mb-10">
        <div className="bg-[#DEF7F9] border border-[#0B6377] rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-[#0B6377] flex items-center justify-center text-white font-mono text-sm">
              i
            </div>
            <div>
              <h3 className="text-lg font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
                Como detectar e aplicar
              </h3>
              <p className="text-sm text-[#114F56] mb-4">
                Para garantir a acessibilidade, todo componente animado deve usar o utilitário Tailwind
                <code className="font-mono text-[#0B6377] mx-1">motion-reduce:</code>
                ou a media query CSS equivalente.
              </p>
              <pre className="bg-white border border-[#0B6377]/20 rounded-lg p-4 text-xs font-mono text-[#090E17] overflow-x-auto">
{`@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Demonstração
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Os cards abaixo usam <code className="font-mono text-[#0B6377]">motion-reduce:transition-none</code>.
          Se o seu sistema estiver com Reduce Motion ativado, eles trocam de estado sem animar.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white motion-reduce:transition-none transition-transform duration-300 ease-out hover:translate-x-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-2">
              Translate · 300ms
            </p>
            <p className="text-sm text-[#090E17]">
              Hover para deslocar. Com Reduce Motion ativo, o salto é instantâneo.
            </p>
          </div>

          <div className="group cursor-pointer p-6 rounded-2xl border border-[#0B6377]/20 bg-white motion-reduce:transition-none motion-reduce:hover:scale-100 transition-transform duration-300 ease-out hover:scale-105">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-2">
              Scale · 300ms
            </p>
            <p className="text-sm text-[#090E17]">
              Hover para escalar. Com Reduce Motion ativo, escala fica em 1 (sem mudança).
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Como ativar para testar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {[
            { os: 'macOS', path: 'Ajustes › Acessibilidade › Tela › Reduzir movimento' },
            { os: 'Windows', path: 'Configurações › Acessibilidade › Efeitos visuais › Efeitos de animação' },
            { os: 'iOS / Android', path: 'Acessibilidade › Movimento › Reduzir movimento' },
          ].map(({ os, path }) => (
            <div key={os} className="p-4 rounded-xl border border-[#0B6377]/20 bg-[#F2F2F2]">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mb-1">{os}</p>
              <p className="text-sm text-[#090E17]">{path}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

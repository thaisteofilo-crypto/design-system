import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/Foundations/Elevation',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const SHADOWS = [
  { name: 'shadow-none', token: 'none', value: 'none', usage: 'Elementos chapados, divisores, conteúdo inline.' },
  { name: 'shadow-sm', token: 'sm', value: '0 1px 2px rgb(0 0 0 / 0.05)', usage: 'Sutil. Inputs, badges sobre fundo claro.' },
  { name: 'shadow-md', token: 'md', value: '0 4px 6px -1px rgb(0 0 0 / 0.1)', usage: 'Cards padrão, tooltip pequeno.' },
  { name: 'shadow-lg', token: 'lg', value: '0 10px 15px -3px rgb(0 0 0 / 0.1)', usage: 'Cards de destaque, popovers, dropdowns.' },
  { name: 'shadow-xl', token: 'xl', value: '0 20px 25px -5px rgb(0 0 0 / 0.1)', usage: 'Modais médios, sheets laterais.' },
  { name: 'shadow-2xl', token: '2xl', value: '0 25px 50px -12px rgb(0 0 0 / 0.25)', usage: 'Modais centrais, overlays principais.' },
] as const

export const Light: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Elevation · Light Mode
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          A escala de sombras estabelece a hierarquia espacial entre superfícies. Use camadas crescentes para sinalizar
          proximidade do elemento ao usuário — quanto mais alta a sombra, mais "flutuante" o componente.
        </p>
      </header>

      <section className="rounded-2xl bg-[#F2F2F2] p-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 place-items-center">
          {SHADOWS.map(({ name, token, value }) => (
            <div key={name} className="flex flex-col items-center gap-4">
              <div
                className={`h-[200px] w-[200px] rounded-2xl bg-white border border-[#0B6377]/10 ${name}`}
                aria-label={name}
              />
              <div className="text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{token}</p>
                <p className="text-sm text-[#090E17] font-mono">{name}</p>
                <p className="font-mono text-[10px] text-[#114F56] mt-1 max-w-[180px] break-all">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

export const Dark: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-black">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#F2F2F2' }}>
          Elevation · Dark Mode
        </h1>
        <p className="text-sm text-[#92DCE2] max-w-2xl">
          Em fundos escuros, sombras tradicionais perdem efeito. O Iara DS substitui por
          <span className="text-[#35BDC8]"> glow teal</span> e bordas iluminadas — separação por luz, não por profundidade.
        </p>
      </header>

      <section className="rounded-2xl bg-[#0B363C] p-10 border border-[#1A6872]">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 place-items-center">
          {[
            { token: 'none', shadow: 'none', label: 'shadow-none' },
            { token: 'sm', shadow: '0 0 0 1px rgb(53 189 200 / 0.15)', label: 'glow-sm' },
            { token: 'md', shadow: '0 0 16px -4px rgb(53 189 200 / 0.25)', label: 'glow-md' },
            { token: 'lg', shadow: '0 0 24px -4px rgb(53 189 200 / 0.35)', label: 'glow-lg' },
            { token: 'xl', shadow: '0 8px 32px -8px rgb(53 189 200 / 0.5)', label: 'glow-xl' },
            { token: '2xl', shadow: '0 12px 48px -8px rgb(53 189 200 / 0.6), 0 0 0 1px rgb(53 189 200 / 0.3)', label: 'glow-2xl' },
          ].map(({ token, shadow, label }) => (
            <div key={label} className="flex flex-col items-center gap-4">
              <div
                className="h-[200px] w-[200px] rounded-2xl bg-black border border-[#1A6872]"
                style={{ boxShadow: shadow }}
                aria-label={label}
              />
              <div className="text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-[#92DCE2]">{token}</p>
                <p className="text-sm text-[#DEF7F9] font-mono">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

export const Glass: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Elevation · Glass / Frosted
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Superfícies translúcidas com <span className="text-[#0B6377]">backdrop-blur</span> criam profundidade sem peso.
          Funcionam sobre imagens, gradientes ou fundos vibrantes — combinam transparência, blur e borda sutil.
        </p>
      </header>

      <section
        className="rounded-2xl p-10 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, #0B6377 0%, transparent 50%), radial-gradient(circle at 80% 80%, #C72211 0%, transparent 50%), radial-gradient(circle at 50% 50%, #9B6C22 0%, transparent 60%), #090E17',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'frosted-sm', blur: 'backdrop-blur-sm', usage: 'Subtle veil. Ideal para barras de navegação fixas.' },
            { name: 'frosted-md', blur: 'backdrop-blur-md', usage: 'Padrão. Tooltips e popovers sobre conteúdo.' },
            { name: 'frosted-xl', blur: 'backdrop-blur-xl', usage: 'Forte. Modais em destaque sobre hero imagery.' },
          ].map(({ name, blur, usage }) => (
            <div key={name} className="flex flex-col items-center gap-4">
              <div
                className={`h-[200px] w-full rounded-2xl border border-white/30 ${blur} bg-white/15 p-6 flex flex-col justify-end`}
                aria-label={name}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">{name}</p>
                <p className="text-sm text-white font-mono">{blur}</p>
              </div>
              <p className="text-xs text-[#DEF7F9] text-center max-w-[200px]">{usage}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Glass escuro
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Variante para overlays sobre cores claras — usa <span className="font-mono text-[#0B6377]">bg-black/30</span>.
        </p>

        <div
          className="rounded-2xl p-10 relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, #DEF7F9 0%, transparent 60%), radial-gradient(circle at 70% 30%, #92DCE2 0%, transparent 50%), #F2F2F2',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'dark-frosted-sm', blur: 'backdrop-blur-sm' },
              { name: 'dark-frosted-md', blur: 'backdrop-blur-md' },
              { name: 'dark-frosted-xl', blur: 'backdrop-blur-xl' },
            ].map(({ name, blur }) => (
              <div
                key={name}
                className={`h-[200px] rounded-2xl border border-black/20 ${blur} bg-black/30 p-6 flex flex-col justify-end`}
                aria-label={name}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">{name}</p>
                <p className="text-sm text-white font-mono">{blur}</p>
              </div>
            ))}
          </div>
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
          Elevation · Quando usar cada nível
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Cada nível de sombra tem um propósito específico. Evite misturar muitas elevações na mesma tela —
          isso enfraquece a hierarquia. Como regra: no máximo três níveis ativos por viewport.
        </p>
      </header>

      <section className="space-y-1">
        {SHADOWS.map(({ name, token, usage }) => (
          <div key={name} className="flex items-center gap-6 py-4 border-b border-[#0B6377]/15">
            <div
              className={`h-16 w-16 shrink-0 rounded-xl bg-white border border-[#0B6377]/10 ${name}`}
              aria-hidden
            />
            <div className="w-24 shrink-0">
              <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{token}</p>
              <p className="text-sm text-[#090E17] font-mono">{name}</p>
            </div>
            <p className="text-sm text-[#114F56] flex-1">{usage}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Recomendações por componente
        </h2>
        <p className="text-sm text-[#114F56] mb-6">Mapeamento canônico do Iara DS.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { component: 'Button', shadow: 'shadow-none', note: 'Botões devem se manter chapados. Hover usa cor, não elevação.' },
            { component: 'Input / Textarea', shadow: 'shadow-sm', note: 'Sombra mínima para destacar do fundo.' },
            { component: 'Card padrão', shadow: 'shadow-md', note: 'Container de conteúdo, sempre visível.' },
            { component: 'Dropdown / Popover', shadow: 'shadow-lg', note: 'Sobreposição leve, fecha ao clicar fora.' },
            { component: 'Sheet lateral', shadow: 'shadow-xl', note: 'Painel deslizante com overlay backdrop.' },
            { component: 'Dialog / Modal', shadow: 'shadow-2xl', note: 'Foco total do usuário, bloqueia interação atrás.' },
          ].map(({ component, shadow, note }) => (
            <div key={component} className="flex items-start gap-4 p-4 rounded-xl border border-[#0B6377]/20 bg-[#F2F2F2]">
              <div className={`h-12 w-12 shrink-0 rounded-lg bg-white border border-[#0B6377]/10 ${shadow}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#090E17]">{component}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mt-1">{shadow}</p>
                <p className="text-xs text-[#114F56] mt-1.5">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

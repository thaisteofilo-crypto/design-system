import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/Foundations/Spacing',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const SPACING = [
  { token: 'space-1', px: 4, rem: '0.25rem' },
  { token: 'space-2', px: 8, rem: '0.5rem' },
  { token: 'space-3', px: 12, rem: '0.75rem' },
  { token: 'space-4', px: 16, rem: '1rem' },
  { token: 'space-5', px: 20, rem: '1.25rem' },
  { token: 'space-6', px: 24, rem: '1.5rem' },
  { token: 'space-8', px: 32, rem: '2rem' },
  { token: 'space-10', px: 40, rem: '2.5rem' },
  { token: 'space-12', px: 48, rem: '3rem' },
  { token: 'space-16', px: 64, rem: '4rem' },
  { token: 'space-20', px: 80, rem: '5rem' },
  { token: 'space-24', px: 96, rem: '6rem' },
  { token: 'space-32', px: 128, rem: '8rem' },
] as const

export const Scale: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Spacing · Escala
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          O Iara DS usa uma escala baseada em múltiplos de <span className="text-[#0B6377]">4px</span>.
          Toda margem, padding e gap deve mapear para um token desta tabela — nunca valores arbitrários.
          A consistência da escala mantém o ritmo vertical e horizontal coerente em todo o produto.
        </p>
      </header>

      <section className="space-y-1">
        <div className="flex items-center gap-6 py-3 border-b-2 border-[#0B6377]/30">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] w-24 shrink-0">Token</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] w-16 shrink-0">px</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] w-20 shrink-0">rem</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">Visual</span>
        </div>
        {SPACING.map(({ token, px, rem }) => (
          <div key={token} className="flex items-center gap-6 py-3 border-b border-[#0B6377]/15">
            <span className="font-mono text-xs uppercase tracking-widest text-[#1A6872] w-24 shrink-0">
              {token}
            </span>
            <span className="text-sm text-[#090E17] w-16 font-mono shrink-0">{px}px</span>
            <span className="text-sm text-[#114F56] w-20 font-mono shrink-0">{rem}</span>
            <div className="h-6 bg-[#0B6377] rounded-sm shrink-0" style={{ width: `${px}px` }} />
          </div>
        ))}
      </section>
    </div>
  ),
}

export const Padding: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Spacing · Padding
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Padding interno em cards e containers. Cada amostra mostra a área de conteúdo (claro) contra o
          padding aplicado (teal) — a relação entre os dois define a densidade visual.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { class: 'p-4', label: 'p-4', px: '16px', usage: 'Compacto: badges com conteúdo, cells de tabela.' },
          { class: 'p-6', label: 'p-6', px: '24px', usage: 'Padrão: cards de conteúdo, dialogs.' },
          { class: 'p-8', label: 'p-8', px: '32px', usage: 'Espaçoso: seções hero, cards de destaque.' },
        ].map(({ class: cls, label, px, usage }) => (
          <div key={label} className="space-y-4">
            <div className={`bg-[#0B6377]/15 rounded-2xl border border-[#0B6377]/30 ${cls}`}>
              <div className="bg-white rounded-lg border border-[#0B6377]/20 p-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">conteúdo</p>
                <p className="text-sm text-[#090E17] mt-2">
                  Área útil do card. O espaço teal ao redor é o padding aplicado pelo token.
                </p>
              </div>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{label} · {px}</p>
              <p className="text-xs text-[#114F56] mt-1">{usage}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Padding assimétrico
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Combine <span className="font-mono text-[#0B6377]">px-*</span> e <span className="font-mono text-[#0B6377]">py-*</span> para componentes horizontais como botões e badges.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { class: 'px-3 py-1.5', label: 'px-3 py-1.5', usage: 'Badge small' },
            { class: 'px-4 py-2', label: 'px-4 py-2', usage: 'Button md' },
            { class: 'px-6 py-3', label: 'px-6 py-3', usage: 'Button lg' },
            { class: 'px-8 py-4', label: 'px-8 py-4', usage: 'CTA principal' },
          ].map(({ class: cls, label, usage }) => (
            <div key={label} className="flex flex-col items-start gap-2">
              <div className={`bg-[#0B6377] rounded-lg text-white text-sm ${cls}`}>Botão</div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872]">{label}</p>
              <p className="text-xs text-[#114F56]">{usage}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
}

export const Gap: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Spacing · Gap (flex / grid)
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          A propriedade <span className="font-mono text-[#0B6377]">gap</span> define o espaço entre filhos
          de containers flex ou grid. Prefira gap em vez de margem entre itens — mantém o container limpo
          e elimina problemas de margem colapsada.
        </p>
      </header>

      <section className="space-y-8">
        {[
          { class: 'gap-2', label: 'gap-2', px: '8px', usage: 'Itens densos: tags, chips inline.' },
          { class: 'gap-4', label: 'gap-4', px: '16px', usage: 'Padrão para listas de cards pequenos.' },
          { class: 'gap-6', label: 'gap-6', px: '24px', usage: 'Cards médios em grids de feature.' },
          { class: 'gap-8', label: 'gap-8', px: '32px', usage: 'Seções espaçosas, dashboards.' },
        ].map(({ class: cls, label, px, usage }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{label} · {px}</p>
              <p className="text-xs text-[#114F56]">{usage}</p>
            </div>
            <div className={`flex ${cls} p-4 rounded-2xl bg-[#F2F2F2] border border-[#0B6377]/15`}>
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className="h-16 flex-1 rounded-lg bg-white border border-[#0B6377]/20 flex items-center justify-center font-mono text-xs text-[#1A6872]"
                >
                  {i}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Grid com gap
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Em grids 2D, gap pode ser assimétrico — <span className="font-mono text-[#0B6377]">gap-x-*</span> e
          <span className="font-mono text-[#0B6377]"> gap-y-*</span> controlam cada eixo separadamente.
        </p>

        <div className="grid grid-cols-3 gap-x-8 gap-y-4 p-4 rounded-2xl bg-[#F2F2F2] border border-[#0B6377]/15">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-lg bg-white border border-[#0B6377]/20 flex items-center justify-center font-mono text-xs text-[#1A6872]"
            >
              item {i + 1}
            </div>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#1A6872] mt-3">
          gap-x-8 (32px) · gap-y-4 (16px)
        </p>
      </section>
    </div>
  ),
}

export const Layout: Story = {
  render: () => (
    <div className="p-8 max-w-5xl mx-auto bg-white">
      <header className="mb-10">
        <h1 className="text-3xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Spacing · Layout containers
        </h1>
        <p className="text-sm text-[#114F56] max-w-2xl">
          Larguras máximas canônicas para containers principais. Mantenha o conteúdo dentro destes limites
          para garantir legibilidade — linhas muito longas reduzem comprensão.
        </p>
      </header>

      <section className="space-y-6">
        {[
          { class: 'max-w-sm', label: 'max-w-sm', px: '384px', usage: 'Forms compactos, login, sidebars.' },
          { class: 'max-w-md', label: 'max-w-md', px: '448px', usage: 'Dialogs, cards isolados, modals médios.' },
          { class: 'max-w-2xl', label: 'max-w-2xl', px: '672px', usage: 'Conteúdo de leitura, artigos, prose.' },
          { class: 'max-w-4xl', label: 'max-w-4xl', px: '896px', usage: 'Painéis administrativos, dashboards focados.' },
          { class: 'max-w-5xl', label: 'max-w-5xl', px: '1024px', usage: 'Seções de landing, foundations.' },
          { class: 'max-w-7xl', label: 'max-w-7xl', px: '1280px', usage: 'Container global do produto.' },
        ].map(({ class: cls, label, px, usage }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-xs uppercase tracking-widest text-[#1A6872]">{label} · {px}</p>
              <p className="text-xs text-[#114F56]">{usage}</p>
            </div>
            <div className={`${cls} h-12 rounded-lg bg-[#0B6377]/15 border border-[#0B6377]/30 flex items-center px-4`}>
              <span className="font-mono text-xs text-[#0B6377]">conteúdo {px}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-normal mb-2" style={{ fontFamily: 'var(--heading)', color: '#090E17' }}>
          Vertical rhythm
        </h2>
        <p className="text-sm text-[#114F56] mb-6">
          Espaçamento vertical entre seções de uma página. A escala segue progressão geométrica para criar
          ritmo perceptível entre blocos de conteúdo de pesos diferentes.
        </p>

        <div className="rounded-2xl bg-[#F2F2F2] border border-[#0B6377]/15 p-6">
          <div className="space-y-2">
            {[
              { stack: 'space-y-4', usage: 'Itens correlacionados de uma lista' },
              { stack: 'space-y-8', usage: 'Subgrupos dentro de uma seção' },
              { stack: 'space-y-16', usage: 'Entre seções principais de uma landing' },
              { stack: 'space-y-24', usage: 'Entre blocos hero e conteúdo' },
              { stack: 'space-y-32', usage: 'Pausas dramáticas em pages editoriais' },
            ].map(({ stack, usage }) => (
              <div key={stack} className="flex items-center gap-4 py-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#1A6872] w-32 shrink-0">
                  {stack}
                </span>
                <span className="text-sm text-[#090E17]">{usage}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  ),
}

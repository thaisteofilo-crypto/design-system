# Design System — CLAUDE.md

Contexto persistente para continuar o trabalho entre sessões.

---

## Stack

| Item | Versão |
|---|---|
| React | 19 |
| Vite | 8 |
| TypeScript | 6 |
| Tailwind CSS | v4 (`@tailwindcss/vite`, sem config file) |
| shadcn/ui | base-nova style (usa `@base-ui/react` em vez de Radix) |
| Storybook | 10.4 (`@storybook/react-vite`) |
| Framer Motion | 12 |
| Lucide React | 1.16 |
| CVA | class-variance-authority |

```
npm run storybook   → dev em localhost:6006
npm run dev         → app Vite em localhost:5173
```

---

## Marca e Cores

### Paleta principal
```
#0B717F  primary teal          (botões, ícones, links — light mode)
#091717  dark background       (fundo seções dark, quase preto)
#F7F2E6  cream background      (fundo seções light, foreground em dark)
```

### Tons teal
```
#DEF7F9  muito claro    (subtitle em light, foreground suave em dark)
#92DCE2  claro          (muted text em dark • 11:1 contraste, bordas light)
#35BDC8  médio claro    (botão primário em dark, valores de stats)
#2CA0AB  médio          (hover botão dark)
#1A6872  médio escuro   (muted text light, bordas dark)
#114F56  escuro         (border token dark)
#0B363C  muito escuro   (card/secondary bg em dark)
```

### Cores secundárias (usadas em paletas rotativas de ícones, avatares, stats, pricing)
```
#C0392B  sangue / crimson  (erros críticos, destructive, alerts)
#8B3D17  rust/laranja escuro
#9B6C22  âmbar/dourado
#707C36  verde oliva
#BF505C  rosa/vermelho
#DD560D  laranja vivo
```

Paletas rotativas nos componentes de seção:
```tsx
ICON_PALETTE   = [#0B717F, #8B3D17, #9B6C22, #707C36, #C0392B, #BF505C, #DD560D]
AVATAR_PALETTE = [#0B717F, #8B3D17, #9B6C22, #C0392B, #707C36, #BF505C, #DD560D]
PLAN_ACCENTS   = [#0B717F, #8B3D17, #C0392B, #707C36, #9B6C22]
STAT_COLORS_LIGHT = [#0B717F, #8B3D17, #C0392B, #707C36, #9B6C22, #DD560D]
STAT_COLORS_DARK  = [#35BDC8, #DD560D, #92DCE2, #9B6C22, #BF505C, #C0392B]
```

### CSS tokens Tailwind (HSL) — em `src/index.css`
Light mode (`@layer base :root`):
- `--primary: 186 67% 20%` (#114F56 — 8.26:1 AAA on cream)
- `--background: 42 52% 94%`
- `--muted-foreground: 186 67% 20%` (#114F56 — 8.26:1 AAA on cream)
- `--border-shadcn: 184 50% 47%` (#3FA8B2 — 3.02:1 AAA UI on cream)

Dark mode (`@media (prefers-color-scheme: dark)`):
- `--primary: 185 58% 50%` (#35BDC8 — 7.86:1 AAA on #091717)
- `--background: 180 44% 6%`
- `--muted-foreground: 184 55% 73%` (#92DCE2 — 11.48:1 AAA on #091717)
- `--border-shadcn: 186 62% 34%` (#207F8C — 3.02:1 AAA UI on #091717)

### Padrão de cores inline (seções)
Nunca usar `#000`, `#fff`, `bg-black`, `bg-white` no design system.
```
light bg         bg-[#F7F2E6]
dark bg          bg-[#091717]
heading light    text-[#091717]
heading dark     text-[#F7F2E6]
body light       text-[#091717]          (near-black — legibilidade máxima)
body dark        text-[#DEF7F9]          (quase branco — alta legibilidade)
muted light      text-[#091717]/75       (near-black com opacidade — 7.5:1 AAA)
muted dark       text-[#92DCE2]          (teal claro — 10.2:1 contraste)
border light     border-[#92DCE2]
border dark      border-[#1A6872]
btn primary lgt  bg-[#0B717F] text-[#F7F2E6] hover:bg-[#1A6872]
btn primary drk  bg-[#35BDC8] text-[#091717] hover:bg-[#2CA0AB]
btn outline lgt  border-[#92DCE2] text-[#0B717F] hover:bg-[#DEF7F9]
btn outline drk  border-[#1A6872] text-[#DEF7F9] hover:bg-[#1A6872]/30
```

---

## Tipografia

Fontes carregadas via Google Fonts em `.storybook/preview-head.html` e `index.html`.

```
--heading: 'Instrument Serif', Georgia, serif           → h1, h2, títulos seções, preços, quotes
--sans:    'Instrument Sans', system-ui, sans-serif      → body, labels, UI
--mono:    'Space Mono', ui-monospace, Consolas, mono     → badges/tags, alert titles, detalhes, avisos
```

Também mapeado via Tailwind `@theme {}` como `--font-mono: 'Cutive Mono', ...` — use `font-mono` class do Tailwind.

Badge e AlertTitle já aplicam `font-mono tracking-wide` nas suas classes base — não precisa adicionar por uso.

Usar Instrument Serif nos títulos:
```tsx
style={{ fontFamily: "var(--heading)" }}
```

---

## Arquitetura de componentes

```
src/
├── components/
│   ├── ui/               ← shadcn/ui base (Button, Badge, Card, Tabs, etc.)
│   ├── sections/         ← seções de landing page
│   └── [NomeComponente]/ ← componentes animados (Framer Motion)
├── stories/
│   ├── foundations/      ← Colors, Typography, Tokens, Icons
│   ├── forms/            ← stories dos forms
│   ├── feedback/         ← Badge, Alert, Progress, Skeleton
│   ├── layout/           ← Card, Tabs, Accordion, Separator
│   └── overlays/         ← Dialog, Sheet, Popover, Tooltip, Table, Avatar
└── index.css             ← tokens globais + dark mode
```

### Storybook — title conventions
```
'Design System/UI/NomeComponente'       ← shadcn components
'Design System/Sections/NomeSecao'      ← section components
'Design System/Foundations/NomeTopic'   ← foundations
'DESIGN SYSTEM/NomeComponente'          ← componentes animados (maiúsculo)
```

---

## Componentes UI prontos (`src/components/ui/`)

| Componente | Arquivo | Notas |
|---|---|---|
| Button | button.tsx | `rounded-xl` (12px), variants: default/outline/secondary/ghost/destructive/link |
| Badge | badge.tsx | |
| Card | card.tsx | |
| GlassCard | glass-card.tsx | variants: frosted/dark/black, blur: sm/md/lg/xl |
| Input, Textarea | input.tsx, textarea.tsx | |
| Select | select.tsx | sempre usar `<Label htmlFor>` para acessibilidade |
| Checkbox, Switch, RadioGroup | … | |
| Slider | slider.tsx | `data-[orientation=horizontal]:*` fix aplicado |
| Tabs | tabs.tsx | variants: default/line; `data-[orientation=…]` fix aplicado |
| Accordion | accordion.tsx | |
| Toggle, ToggleGroup | toggle.tsx, toggle-group.tsx | `data-[orientation=…]` fix |
| Breadcrumb | breadcrumb.tsx | |
| Dialog, Sheet, Popover, Tooltip, DropdownMenu | … | |
| Avatar, Table, Progress, Skeleton, Sonner | … | |
| ScrollArea | scroll-area.tsx | `data-[orientation=…]` fix |
| Separator | separator.tsx | `data-[orientation=…]` fix |

---

## Seções prontas (`src/components/sections/`)

| Seção | Props principais | Variantes |
|---|---|---|
| HeroSection | title, titleHighlight, badge, primaryCta, secondaryCta | light/dark/glass + left/center |
| FeatureSection | features[], columns, variant | cards/minimal/numbered |
| StatsSection | stats[], variant | light/dark/bordered |
| PricingSection | plans[], variant | light/dark; plan.featured=true → card teal |
| CTASection | primaryCta, secondaryCta, variant | light/dark/teal/glass |
| TestimonialSection | testimonials[], variant, dark | cards/minimal/large |
| FAQSection | faqs[], variant, layout | light/dark + single/two-column |

---

## Fundações no Storybook

- `Colors.stories.tsx` — paleta completa da marca
- `Typography.stories.tsx` — escala de tipos Instrument Serif/Sans
- `Tokens.stories.tsx` — spacing, border-radius, shadows
- `Icons.stories.tsx` — 80+ ícones Lucide categorizados

---

## Regras críticas — não esquecer

### 1. `data-orientation` no base-ui
O `@base-ui/react` define `data-orientation="horizontal"` (não `data-horizontal`).
```tsx
// ✅ correto
"data-[orientation=horizontal]:h-2"

// ❌ errado (nunca funciona)
"data-horizontal:h-2"
```
Componentes afetados: Slider, Separator, Tabs, ScrollArea, ToggleGroup.

### 2. Button com `render={<a>}` exige `nativeButton={false}`
```tsx
<Button
  nativeButton={!href}
  render={href ? <a href={href} /> : undefined}
>
```

### 3. Select precisa de Label para acessibilidade
```tsx
<Label htmlFor="select-id">Label</Label>
<SelectTrigger id="select-id">…</SelectTrigger>
```

### 4. Tailwind v4 — sem `tailwind.config.js`
Tokens definidos via `@theme {}` em `src/index.css`. Não criar arquivo de config.

### 5. Botões usam rounded-xl (12px)
`rounded-xl` no base do `buttonVariants` — inspirado na Perplexity (raio 8–12px). Não usar `rounded-full` (pill).

---

## O que queremos melhorar

- [ ] Mais variantes de seção (com imagens, vídeo, grids assimétricos)
- [ ] Componente `NavigationMenu` / header com as cores da marca
- [ ] Componente `Footer` de seção
- [ ] Página de demonstração completa montada com as seções
- [ ] Tokens das cores secundárias (#8B3D17, #9B6C22 etc.) integrados ao sistema
- [ ] Dark mode toggle no Storybook funcionando com `.dark` class
- [ ] Componentes de formulário com validação (react-hook-form)
- [x] Reduced motion respeitado globalmente (CSS @media prefers-reduced-motion)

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

### Cores de marca principais
| Nome | Hex | Uso |
|---|---|---|
| Iara | `#0B6377` | Primary — botões, ícones, links (light mode) |
| Una | `#090E17` | Dark background — fundo seções dark |
| Alva | `#77C5D5` | Teal claro — destaques, accent suave |

### Tons da marca (escala teal)
| Nome | Hex | Uso |
|---|---|---|
| Orvalho | `#DEF7F9` | Subtitle light, foreground suave dark |
| Maré | `#92DCE2` | Muted text dark (11:1), bordas light |
| Jala | `#35BDC8` | Botão primário dark, stats |
| Mara | `#2CA0AB` | Hover botão dark |
| Omi | `#1A6872` | Muted text light, bordas dark |
| Pego | `#114F56` | Border token |
| Ibu | `#0B363C` | Card/secondary bg dark |

### Cores secundárias
| Nome | Hex | Uso |
|---|---|---|
| Barro | `#8B3D17` | Rust / laranja escuro |
| Mel | `#9B6C22` | Âmbar / dourado |
| Mata | `#707C36` | Verde oliva |
| Jambo | `#BF505C` | Rosa / vermelho |
| Brasa | `#DD560D` | Laranja vivo |
| Urucum | `#C72211` | Erros críticos, destructive, alerts |

### Base (escala de cinza neutro)
```
#000000  gray-0
#101010  gray-950
#202020  gray-900
#303030  gray-800
#484848  gray-700
#5E5E5E  gray-600
#A4A4A4  gray-400
#BCBCBC  gray-300
#D4D4D4  gray-200
#E7E7E7  gray-100
#F2F2F2  gray-50    ← fundo light mode
#ffffff  white
```

### Paletas rotativas nos componentes de seção
```tsx
ICON_PALETTE   = [#0B6377, #8B3D17, #9B6C22, #707C36, #C72211, #BF505C, #DD560D]
AVATAR_PALETTE = [#0B6377, #8B3D17, #9B6C22, #C72211, #707C36, #BF505C, #DD560D]
PLAN_ACCENTS   = [#0B6377, #8B3D17, #C72211, #707C36, #9B6C22]
STAT_COLORS_LIGHT = [#0B6377, #8B3D17, #C72211, #707C36, #9B6C22, #DD560D]
STAT_COLORS_DARK  = [#35BDC8, #DD560D, #92DCE2, #9B6C22, #BF505C, #C72211]
```

### CSS tokens Tailwind (HSL) — em `src/index.css`
Light mode (`@layer base :root`):
- `--primary: 191 83% 25%` (Iara #0B6377)
- `--background: 0 0% 95%` (#F2F2F2)
- `--muted-foreground: 187 63% 27%` (Omi #1A6872)
- `--border-shadcn: 185 59% 42%` (Mara #2CA0AB — ~4.5:1 AAA UI)

Dark mode (`@media (prefers-color-scheme: dark)`):
- `--primary: 185 58% 50%` (Jala #35BDC8)
- `--background: 219 44% 6%` (Una #090E17)
- `--muted-foreground: 184 55% 73%` (Maré #92DCE2)
- `--border-shadcn: 191 70% 34%`

### Padrão de cores inline (seções)
Nunca usar `#000`, `#fff`, `bg-black`, `bg-white` no design system.
```
light bg         bg-[#F2F2F2]
dark bg          bg-[#090E17]
heading light    text-[#090E17]
heading dark     text-[#F2F2F2]
body light       text-[#090E17]
body dark        text-[#DEF7F9]          (Orvalho — alta legibilidade)
muted light      text-[#090E17]/75
muted dark       text-[#92DCE2]          (Maré — 10.2:1 contraste)
border light     border-[#92DCE2]
border dark      border-[#1A6872]
btn primary lgt  bg-[#0B6377] text-[#F2F2F2] hover:bg-[#1A6872]
btn primary drk  bg-[#35BDC8] text-[#090E17] hover:bg-[#2CA0AB]
btn outline lgt  border-[#92DCE2] text-[#0B6377] hover:bg-[#DEF7F9]
btn outline drk  border-[#1A6872] text-[#DEF7F9] hover:bg-[#1A6872]/30
```

### Tailwind utilities disponíveis (via @theme)
```tsx
bg-iara / text-iara          #0B6377
bg-una / text-una            #090E17
bg-alva / text-alva          #77C5D5
bg-orvalho / text-orvalho    #DEF7F9
bg-mare / text-mare          #92DCE2
bg-jala / text-jala          #35BDC8
bg-mara / text-mara          #2CA0AB
bg-omi / text-omi            #1A6872
bg-pego / text-pego          #114F56
bg-ibu / text-ibu            #0B363C
bg-barro / text-barro        #8B3D17
bg-mel / text-mel            #9B6C22
bg-mata / text-mata          #707C36
bg-jambo / text-jambo        #BF505C
bg-brasa / text-brasa        #DD560D
bg-urucum / text-urucum      #C72211
bg-gray-50 → bg-gray-950     #F2F2F2 → #101010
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

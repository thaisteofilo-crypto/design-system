import type { Meta, StoryObj } from "@storybook/react-vite"
import { DiscoverCategoriesSection } from "./DiscoverCategoriesSection"

const meta = {
  title: "Design System/Sections/DiscoverCategoriesSection",
  component: DiscoverCategoriesSection,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof DiscoverCategoriesSection>

export default meta
type Story = StoryObj<typeof meta>

const cosmosNavLinks = [
  { label: "Discover", href: "#", active: true },
  { label: "Shop", href: "#" },
]

const cosmosCategories = [
  { label: "Featured", active: true },
  { label: "Graphic Design" },
  { label: "Architecture" },
  { label: "Nature" },
  { label: "Art" },
  { label: "Love" },
  { label: "Typography" },
  { label: "Home Decor" },
  { label: "Fashion" },
  { label: "Motion" },
  { label: "UI/UX" },
  { label: "Quotes" },
  { label: "Branding" },
  { label: "Interior Design" },
  { label: "Spirituality" },
]

const cosmosClusters = [
  { title: "01", username: "studio.cosmos", verified: true },
  { title: "Home Decor", username: "interior.archive", verified: true },
  { title: "Helvetica", username: "type.daily" },
  { title: "Sound & Vision", username: "audiophile", verified: true },
  { title: "Mid-Century", username: "modernist" },
  { title: "Botanica", username: "green.thumb", verified: true },
]

/**
 * Discover section dark — referência visual estilo Cosmos com top bar,
 * tabs horizontais de categorias e grid horizontal de clusters.
 */
export const Dark: Story = {
  args: {
    logo: "COSMOS",
    navLinks: cosmosNavLinks,
    searchPlaceholder: "Try 'diagrams depicting sound'",
    ctaSecondary: { label: "Log In", href: "#" },
    ctaPrimary: { label: "Sign Up", href: "#" },
    categories: cosmosCategories,
    clustersTitle: "Clusters",
    clusters: cosmosClusters,
    variant: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
}

/**
 * Variante clara — mesma estrutura sobre bg-white, com paleta clara
 * nos cards de cluster.
 */
export const Light: Story = {
  args: {
    logo: "IARA",
    navLinks: [
      { label: "Discover", href: "#", active: true },
      { label: "Shop", href: "#" },
      { label: "Sobre", href: "#" },
    ],
    searchPlaceholder: "Procure 'tipografia editorial'",
    ctaSecondary: { label: "Entrar", href: "#" },
    ctaPrimary: { label: "Criar conta", href: "#" },
    categories: cosmosCategories,
    clustersTitle: "Clusters",
    clusters: cosmosClusters,
    variant: "light",
  },
}

/**
 * Versão enxuta — poucas categorias e apenas 3 clusters,
 * útil para previews compactos ou primeiras impressões.
 */
export const Minimal: Story = {
  args: {
    logo: "IARA",
    navLinks: [
      { label: "Discover", href: "#", active: true },
      { label: "Shop", href: "#" },
    ],
    searchPlaceholder: "Buscar inspiração…",
    ctaSecondary: { label: "Entrar", href: "#" },
    ctaPrimary: { label: "Criar conta", href: "#" },
    categories: [
      { label: "Featured", active: true },
      { label: "Design" },
      { label: "Arte" },
      { label: "Tipografia" },
    ],
    clustersTitle: "Em destaque",
    clusters: [
      { title: "Tipos", username: "type.lab", verified: true },
      { title: "Cores", username: "color.story" },
      { title: "Texturas", username: "tactile", verified: true },
    ],
    variant: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
}

/**
 * Tema editorial brasileiro — clusters curados em torno de tipografia,
 * artes visuais, som e poesia.
 */
export const Curado: Story = {
  args: {
    logo: "IARA",
    navLinks: [
      { label: "Descobrir", href: "#", active: true },
      { label: "Acervo", href: "#" },
      { label: "Revista", href: "#" },
    ],
    searchPlaceholder: "Procure 'cartazes de cinema novo'",
    ctaSecondary: { label: "Entrar", href: "#" },
    ctaPrimary: { label: "Assinar", href: "#" },
    categories: [
      { label: "Curado", active: true },
      { label: "Tipografia" },
      { label: "Artes visuais" },
      { label: "Som" },
      { label: "Poesia" },
      { label: "Arquitetura" },
      { label: "Moda" },
      { label: "Fotografia" },
      { label: "Cinema" },
      { label: "Design gráfico" },
    ],
    clustersTitle: "Coleções",
    clusters: [
      {
        title: "Tipografia",
        username: "tropical.types",
        verified: true,
        letter: "T",
      },
      {
        title: "Artes visuais",
        username: "galeria.iara",
        verified: true,
        letter: "A",
      },
      { title: "Som", username: "estudio.maré", letter: "S" },
      {
        title: "Poesia concreta",
        username: "noigandres",
        verified: true,
        letter: "P",
      },
      { title: "Cartazes", username: "off.set", letter: "C" },
      {
        title: "Modernismo",
        username: "semana.22",
        verified: true,
        letter: "M",
      },
      { title: "Bossa", username: "joão.gilberto", letter: "B" },
    ],
    variant: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
}

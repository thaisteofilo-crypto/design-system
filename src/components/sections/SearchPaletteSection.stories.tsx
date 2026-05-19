import type { Meta, StoryObj } from "@storybook/react-vite"
import { SearchPaletteSection } from "./SearchPaletteSection"

const meta = {
  title: "Design System/Sections/SearchPaletteSection",
  component: SearchPaletteSection,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof SearchPaletteSection>

export default meta
type Story = StoryObj<typeof meta>

const trendingCosmos = [
  { label: "pablo picasso" },
  { label: "packaging" },
  { label: "poetry" },
  { label: "topiary gardens" },
  { label: "collage" },
  { label: "bauhaus" },
  { label: "mid-century" },
  { label: "brutalism" },
]

const trendingDesign = [
  { label: "design system" },
  { label: "color theory" },
  { label: "typography" },
  { label: "grids" },
  { label: "motion" },
]

const cosmosColors = [
  { hex: "#A67A19", label: "ochre" },
  { hex: "#CB1E1E", label: "scarlet" },
  { hex: "#6BA661", label: "moss" },
  { hex: "#949494", label: "stone" },
  { hex: "#333333", label: "graphite" },
]

const brandColors = [
  { hex: "#0B6377", label: "iara" },
  { hex: "#35BDC8", label: "jala" },
  { hex: "#DD560D", label: "brasa" },
  { hex: "#BF505C", label: "jambo" },
  { hex: "#707C36", label: "mata" },
]

const categoriesDefault = [
  { label: "Interior Design" },
  { label: "Archeology" },
  { label: "Love" },
  { label: "Botanical" },
  { label: "Photography" },
  { label: "Sculpture" },
]

export const Dark: Story = {
  args: {
    searchPlaceholder: "Buscar inspiração...",
    trending: trendingCosmos,
    colors: cosmosColors,
    categories: categoriesDefault,
    variant: "dark",
  },
}

export const Light: Story = {
  args: {
    searchPlaceholder: "Buscar inspiração...",
    trending: trendingCosmos,
    colors: cosmosColors,
    categories: categoriesDefault,
    variant: "light",
  },
}

export const ComHeader: Story = {
  args: {
    badge: "Buscar",
    title: "Encontre inspiração",
    subtitle:
      "Explore tendências, paletas e categorias curadas. Comece com uma busca ou clique em qualquer chip para mergulhar.",
    searchPlaceholder: "Buscar inspiração...",
    trending: trendingDesign,
    colors: brandColors,
    categories: categoriesDefault,
    variant: "dark",
  },
}

export const ComHeaderLight: Story = {
  args: {
    badge: "Buscar",
    title: "Encontre inspiração",
    subtitle:
      "Explore tendências, paletas e categorias curadas. Comece com uma busca ou clique em qualquer chip para mergulhar.",
    searchPlaceholder: "Buscar inspiração...",
    trending: trendingDesign,
    colors: brandColors,
    categories: categoriesDefault,
    variant: "light",
  },
}

export const MinimalSemCategorias: Story = {
  args: {
    searchPlaceholder: "Digite para buscar...",
    trending: trendingCosmos,
    colors: cosmosColors,
    categories: [],
    variant: "dark",
  },
}

export const SoTrending: Story = {
  args: {
    searchPlaceholder: "Buscar tendências...",
    trending: trendingCosmos,
    colors: [],
    categories: [],
    variant: "dark",
  },
}

export const CategoriasCustom: Story = {
  args: {
    badge: "Coleções",
    title: "Curadoria visual",
    searchPlaceholder: "Buscar coleção...",
    trending: [
      { label: "minimal" },
      { label: "maximal" },
      { label: "monochrome" },
    ],
    colors: brandColors,
    categories: [
      { label: "Iara", gradient: "from-[#0B6377] to-[#35BDC8]" },
      { label: "Barro", gradient: "from-[#8B3D17] to-[#DD560D]" },
      { label: "Jambo", gradient: "from-[#BF505C] to-[#C72211]" },
      { label: "Mata", gradient: "from-[#707C36] to-[#9B6C22]" },
      { label: "Ibu", gradient: "from-[#114F56] to-[#0B363C]" },
      { label: "Maré", gradient: "from-[#DEF7F9] to-[#92DCE2]" },
    ],
    variant: "dark",
  },
}

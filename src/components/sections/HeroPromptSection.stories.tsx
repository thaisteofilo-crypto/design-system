import type { Meta, StoryObj } from "@storybook/react-vite"
import { HeroPromptSection } from "./HeroPromptSection"

const meta = {
  title: "Design System/Sections/HeroPromptSection",
  component: HeroPromptSection,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["light", "dark"],
      description: "Color scheme: light (white bg) or dark (black bg).",
    },
    badge: {
      control: "text",
      description: "Optional pill badge shown above the prompt card.",
    },
    title: {
      control: "text",
      description: "Main prompt headline (Instrument Serif).",
    },
    cursor: {
      control: "text",
      description: "Text shown after the pulsing cursor on the second line.",
    },
    ctaLabel: {
      control: "text",
      description: "Label for the rounded-full CTA button (bottom-right).",
    },
    ctaHref: {
      control: "text",
      description: "Destination href for the CTA.",
    },
  },
} satisfies Meta<typeof HeroPromptSection>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default light variant. White background, central white prompt card with
 * 5 rotated brand-colored preview mockups in the background.
 */
export const Light: Story = {
  args: {
    badge: "New release",
    title: "Make this design move",
    cursor: "with motion",
    ctaLabel: "Get started",
    ctaHref: "#",
    variant: "light",
  },
}

/**
 * Dark variant. Black section background, central card uses Ibu #0B363C
 * with a Jala teal border. Cards rotate the same brand palette.
 */
export const Dark: Story = {
  args: {
    badge: "Now in beta",
    title: "Make this design move",
    cursor: "with motion",
    ctaLabel: "Get started",
    ctaHref: "#",
    variant: "dark",
  },
}

/**
 * Portuguese content variant — demonstrates the section with longer
 * serif copy and the cursor line in PT-BR.
 */
export const Portugues: Story = {
  args: {
    badge: "Novo no Iara DS",
    title: "Construa interfaces que importam",
    cursor: "com propósito",
    ctaLabel: "Começar agora",
    ctaHref: "#",
    variant: "light",
  },
}

/**
 * Custom CTA + custom background cards. Shows how to override the
 * default rotated preview mocks via the `cards` prop.
 */
export const CTACustom: Story = {
  args: {
    badge: "Templates",
    title: "Ship landing pages in minutes",
    cursor: "not weeks",
    ctaLabel: "Browse templates",
    ctaHref: "#templates",
    variant: "dark",
    cards: [
      {
        title: "Pricing",
        subtitle: "3-tier comparison",
        gradient: "from-[#35BDC8] to-[#0B6377]",
        rotation: "-rotate-6",
        position: "top-[8%] left-[6%]",
      },
      {
        title: "Features",
        subtitle: "Bento layout",
        gradient: "from-[#DD560D] to-[#8B3D17]",
        rotation: "rotate-6",
        position: "top-[12%] right-[4%]",
      },
      {
        title: "Roadmap",
        subtitle: "Timeline view",
        gradient: "from-[#9B6C22] to-[#707C36]",
        rotation: "-rotate-4",
        position: "bottom-[10%] left-[6%]",
      },
      {
        title: "Changelog",
        subtitle: "Release notes",
        gradient: "from-[#C72211] to-[#BF505C]",
        rotation: "rotate-3",
        position: "bottom-[8%] right-[8%]",
      },
      {
        title: "Brand",
        subtitle: "Color tokens",
        gradient: "from-[#114F56] to-[#0B363C]",
        rotation: "-rotate-2",
        position: "top-[44%] left-[42%]",
      },
    ],
  },
}

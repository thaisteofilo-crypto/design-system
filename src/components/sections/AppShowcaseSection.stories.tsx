import type { Meta, StoryObj } from "@storybook/react-vite"
import { Smartphone, Download } from "lucide-react"
import { AppShowcaseSection } from "./AppShowcaseSection"

const meta = {
  title: "Design System/Sections/AppShowcaseSection",
  component: AppShowcaseSection,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof AppShowcaseSection>

export default meta
type Story = StoryObj<typeof meta>

const defaultDesktopMock = {
  userName: "Laura",
  userHandle: "@laura",
  followingCount: "1.1K Following",
}

export const Dark: Story = {
  args: {
    title: "Disponível na web e no celular",
    subtitle: "Encontre inspiração onde quer que ela aconteça",
    cta: {
      label: "Baixe o app",
      href: "#",
      icon: Smartphone,
    },
    desktopMock: defaultDesktopMock,
    variant: "dark",
  },
}

export const Light: Story = {
  args: {
    title: "Available on web and mobile",
    subtitle: "Find inspiration, anywhere it strikes",
    cta: {
      label: "Download the App",
      href: "#",
      icon: Download,
    },
    desktopMock: defaultDesktopMock,
    variant: "light",
  },
}

export const Reversed: Story = {
  args: {
    title: "Leve sua biblioteca para qualquer lugar",
    subtitle: "Sincronia entre dispositivos em tempo real",
    cta: {
      label: "Baixar agora",
      href: "#",
      icon: Download,
    },
    desktopMock: {
      userName: "Marina",
      userHandle: "@marina.studio",
      followingCount: "8.3K Following",
    },
    variant: "dark",
    reversed: true,
  },
}

export const WithBadge: Story = {
  args: {
    badge: "iOS · Android",
    title: "Crie em qualquer dispositivo",
    subtitle: "Apps nativos para iPhone, iPad e Android",
    cta: {
      label: "Baixar grátis",
      href: "#",
      icon: Smartphone,
    },
    desktopMock: {
      userName: "Rafael",
      userHandle: "@rafael.designs",
      followingCount: "2.4K Following",
    },
    variant: "dark",
  },
}

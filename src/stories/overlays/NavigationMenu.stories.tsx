import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sparkles, Layers, BookOpen, BarChart3 } from "lucide-react"

const meta = {
  title: "Design System/UI/NavigationMenu",
  component: NavigationMenu,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof NavigationMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex min-h-[360px] w-full items-start justify-center pt-8">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Produto</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#features">
                <Sparkles className="mr-2 inline h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                Funcionalidades
              </NavigationMenuLink>
              <NavigationMenuLink href="#integrations">
                <Layers className="mr-2 inline h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                Integrações
              </NavigationMenuLink>
              <NavigationMenuLink href="#changelog">
                <BookOpen className="mr-2 inline h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                Changelog
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Preços</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),
}

export const MultipleDropdowns: Story = {
  render: () => (
    <div className="flex min-h-[360px] w-full items-start justify-center pt-8">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Produto</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#a">Visão geral</NavigationMenuLink>
              <NavigationMenuLink href="#b">Funcionalidades</NavigationMenuLink>
              <NavigationMenuLink href="#c">Integrações</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Soluções</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#1">Para startups</NavigationMenuLink>
              <NavigationMenuLink href="#2">Para empresas</NavigationMenuLink>
              <NavigationMenuLink href="#3">Para agências</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Recursos</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#blog">Blog</NavigationMenuLink>
              <NavigationMenuLink href="#guides">Guias</NavigationMenuLink>
              <NavigationMenuLink href="#api">API</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing" active>
              Preços
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),
}

export const WithRichContent: Story = {
  render: () => (
    <div className="flex min-h-[420px] w-full items-start justify-center pt-8">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Plataforma</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[420px] p-3">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="#analytics"
                  className="group flex flex-col gap-1 rounded-md p-3 text-[#090E17] hover:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30"
                >
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                    <span className="text-sm font-medium">Analytics</span>
                  </div>
                  <span className="text-xs text-[#114F56] dark:text-[#92DCE2]">
                    Insights em tempo real do seu produto.
                  </span>
                </a>
                <a
                  href="#integrations"
                  className="group flex flex-col gap-1 rounded-md p-3 text-[#090E17] hover:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                    <span className="text-sm font-medium">Integrações</span>
                  </div>
                  <span className="text-xs text-[#114F56] dark:text-[#92DCE2]">
                    Conecte com mais de 100 ferramentas.
                  </span>
                </a>
                <a
                  href="#docs"
                  className="group flex flex-col gap-1 rounded-md p-3 text-[#090E17] hover:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                    <span className="text-sm font-medium">Documentação</span>
                  </div>
                  <span className="text-xs text-[#114F56] dark:text-[#92DCE2]">
                    Guias completos e referência de API.
                  </span>
                </a>
                <a
                  href="#changelog"
                  className="group flex flex-col gap-1 rounded-md p-3 text-[#090E17] hover:bg-[#DEF7F9] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/30"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#0B6377] dark:text-[#35BDC8]" />
                    <span className="text-sm font-medium">Novidades</span>
                  </div>
                  <span className="text-xs text-[#114F56] dark:text-[#92DCE2]">
                    Veja o que lançamos nas últimas semanas.
                  </span>
                </a>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Preços</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  ),
}

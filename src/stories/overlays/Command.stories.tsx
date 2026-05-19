import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  FileText,
  Settings,
  User,
  Calendar,
  Mail,
  Search,
  Trash2,
  Plus,
  LogOut,
  Moon,
} from "lucide-react"

const meta = {
  title: "Design System/UI/Command",
  component: Command,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Command>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Command className="w-[420px]">
      <CommandInput placeholder="Buscar comando..." />
      <CommandList>
        <CommandEmpty>Nenhum resultado.</CommandEmpty>
        <CommandGroup heading="Sugestões">
          <CommandItem onSelect={(v) => console.log("selected", v)}>
            <FileText />
            Novo documento
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Calendar />
            Abrir calendário
            <CommandShortcut>⌘O</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Mail />
            Enviar email
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Configurações">
          <CommandItem>
            <User />
            Perfil
            <CommandShortcut>⇧⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings />
            Preferências
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Moon />
            Mudar tema
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const SearchOnly: Story = {
  render: () => (
    <Command className="w-[420px]">
      <CommandInput placeholder="Buscar arquivos, pessoas, ações..." />
      <CommandList>
        <CommandEmpty>Nada encontrado. Tente outras palavras.</CommandEmpty>
        <CommandGroup heading="Arquivos">
          <CommandItem value="readme.md">
            <FileText />
            README.md
          </CommandItem>
          <CommandItem value="package.json">
            <FileText />
            package.json
          </CommandItem>
          <CommandItem value="tsconfig.json">
            <FileText />
            tsconfig.json
          </CommandItem>
          <CommandItem value="vite.config.ts">
            <FileText />
            vite.config.ts
          </CommandItem>
          <CommandItem value="src/index.css">
            <FileText />
            src/index.css
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

export const WithSelectionState: Story = {
  render: () => {
    function Demo() {
      const [selected, setSelected] = useState<string | null>(null)
      return (
        <div className="flex w-[420px] flex-col gap-3">
          <Command>
            <CommandInput placeholder="Buscar ação..." />
            <CommandList>
              <CommandEmpty>Nenhum resultado.</CommandEmpty>
              <CommandGroup heading="Ações rápidas">
                <CommandItem onSelect={(v) => setSelected(v)}>
                  <Plus />
                  Criar projeto
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={(v) => setSelected(v)}>
                  <Search />
                  Buscar no workspace
                  <CommandShortcut>⌘F</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={(v) => setSelected(v)} disabled>
                  <Trash2 />
                  Mover para lixeira
                </CommandItem>
                <CommandItem onSelect={(v) => setSelected(v)}>
                  <LogOut />
                  Sair
                  <CommandShortcut>⇧⌘Q</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
          <div
            role="status"
            className="rounded-md border border-[#0B6377]/25 bg-[#F2F2F2] px-3 py-2 text-sm text-[#090E17] dark:border-[#1A6872] dark:bg-[#0B363C] dark:text-[#DEF7F9]"
          >
            Último selecionado:{" "}
            <span className="font-mono">{selected ?? "—"}</span>
          </div>
        </div>
      )
    }
    return <Demo />
  },
}

export const Empty: Story = {
  render: () => (
    <Command className="w-[420px]">
      <CommandInput placeholder="Digite algo que não existe..." defaultValue="zzzz" />
      <CommandList>
        <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
        <CommandGroup heading="Sugestões">
          <CommandItem>
            <FileText />
            Novo documento
          </CommandItem>
          <CommandItem>
            <Settings />
            Configurações
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

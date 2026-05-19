import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

const meta: Meta<typeof ScrollArea> = {
  title: 'Design System/UI/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof meta>

const tags = [
  'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Vite', 'Storybook',
  '@base-ui/react', 'CVA', 'Radix UI', 'Framer Motion', 'Lucide', 'Zod',
  'React Hook Form', 'TanStack Query', 'Zustand', 'Next.js', 'Astro',
  'Remix', 'tRPC', 'Prisma',
]

export const Default: Story = {
  render: () => (
    <div className="flex items-center justify-center p-8 h-screen">
      <ScrollArea className="h-72 w-64 rounded-lg border" aria-label="Component library tags">
        <div className="p-4">
          <h4 className="mb-4 text-sm font-medium">Component library tags</h4>
          {tags.map((tag) => (
            <div key={tag}>
              <div className="text-sm py-1.5">{tag}</div>
              <Separator className="my-1" />
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
}

export const HorizontalScroll: Story = {
  render: () => (
    <div className="flex items-center justify-center p-8 h-screen">
      <ScrollArea className="w-80 whitespace-nowrap rounded-lg border" aria-label="Horizontal gallery">
        <div className="flex gap-3 p-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="shrink-0 w-32 h-24 rounded-lg bg-muted flex items-center justify-center text-sm text-muted-foreground"
            >
              Item {i + 1}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  ),
}

export const LongList: Story = {
  render: () => (
    <div className="flex items-center justify-center p-8 h-screen">
      <ScrollArea className="h-96 w-72 rounded-lg border" aria-label="User list">
        <div className="flex flex-col">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-2.5 text-sm border-b last:border-0 hover:bg-muted/50 cursor-pointer"
            >
              <div className="size-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium shrink-0">
                {String.fromCharCode(65 + (i % 26))}
              </div>
              <span>User {i + 1}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
}

export const ChatMessages: Story = {
  render: () => (
    <div className="flex items-center justify-center p-8 h-screen">
      <ScrollArea className="h-80 w-80 rounded-lg border bg-[#DEF7F9]/60" aria-label="Chat messages">
        <div className="flex flex-col gap-3 p-4">
          {[
            { from: 'them', text: 'Hey! Loved the new components.' },
            { from: 'me', text: 'Thanks! Just shipped the Sheet and Dialog.' },
            { from: 'them', text: 'The animations are really smooth.' },
            { from: 'me', text: 'Using @base-ui/react under the hood.' },
            { from: 'them', text: 'Makes sense. Any docs coming soon?' },
            { from: 'me', text: 'Yes, Storybook stories are ready!' },
            { from: 'them', text: 'Perfect. Will share with the team.' },
            { from: 'me', text: 'Appreciate it. Let me know if you need help.' },
          ].map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-xl px-3 py-2 text-sm ${
                  msg.from === 'me'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background text-foreground border'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
}

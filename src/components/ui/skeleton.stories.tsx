import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton, SkeletonContainer } from '@/components/ui/skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'Design System/UI/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    className: 'h-4 w-48',
  },
}

export const Circle: Story = {
  args: {
    className: 'size-10 rounded-full',
  },
}

export const Card: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-72">
      <Skeleton className="h-40 w-full rounded-xl" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-col gap-2 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    </div>
  ),
}

export const TextLines: Story = {
  render: () => (
    <div className="flex flex-col gap-2 w-72">
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </div>
  ),
}

export const UserProfile: Story = {
  render: () => (
    <div className="flex items-center gap-4 w-72">
      <Skeleton className="size-14 rounded-full shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  ),
}

export const Table: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-full max-w-lg">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="size-8 rounded-full" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  ),
}

/**
 * WCAG 2.1 SC 4.1.3 — Loading states must be announced to assistive technologies.
 * Use <SkeletonContainer> to wrap skeleton shapes: it adds role="status",
 * aria-busy="true" and aria-live="polite" so screen readers announce loading.
 * Individual <Skeleton> shapes are aria-hidden by default (decorative).
 */
export const LoadingState: Story = {
  name: 'Loading State (WCAG 4.1.3)',
  render: () => (
    <SkeletonContainer aria-label="Carregando perfil do usuário" className="gap-3 w-72">
      <div className="flex items-center gap-3">
        <Skeleton className="size-14 rounded-full shrink-0" />
        <div className="flex flex-col gap-2 flex-1">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </SkeletonContainer>
  ),
}

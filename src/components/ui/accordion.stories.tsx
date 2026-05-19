import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const meta: Meta<typeof Accordion> = {
  title: 'Design System/UI/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Accordion className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>What is a design system?</AccordionTrigger>
        <AccordionContent>
          A design system is a collection of reusable components, guidelines,
          and standards that help teams build products consistently and
          efficiently.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How do I get started?</AccordionTrigger>
        <AccordionContent>
          Install the package, configure Tailwind CSS, and import the components
          you need. Check the documentation for full setup instructions.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Can I customize the components?</AccordionTrigger>
        <AccordionContent>
          Yes. All components accept a className prop for custom styling. You
          can also override the default tokens in your Tailwind configuration.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const MultipleOpen: Story = {
  render: () => (
    <Accordion multiple className="w-96">
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping &amp; delivery</AccordionTrigger>
        <AccordionContent>
          We offer free standard shipping on orders over $50. Express delivery
          is available for an additional fee at checkout.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns &amp; refunds</AccordionTrigger>
        <AccordionContent>
          Items can be returned within 30 days of purchase in their original
          condition. Refunds are processed within 5–7 business days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>Customer support</AccordionTrigger>
        <AccordionContent>
          Our support team is available Monday through Friday, 9am–6pm EST. You
          can reach us via email, chat, or phone.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

/**
 * Keyboard navigation:
 * - Tab / Shift+Tab move focus to accordion triggers.
 * - Enter or Space toggle the focused item open/closed.
 * - ↑ / ↓ move focus between triggers (within the accordion).
 * - Home / End jump to first / last trigger.
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <Accordion className="w-96">
      <AccordionItem value="k1">
        <AccordionTrigger>Press Enter or Space to expand</AccordionTrigger>
        <AccordionContent>
          Use ↑ / ↓ to move between triggers. Home/End jump to first/last.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="k2">
        <AccordionTrigger>Second item — navigate with arrow keys</AccordionTrigger>
        <AccordionContent>
          Each panel is a landmark region labelled by its trigger heading.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="k3">
        <AccordionTrigger>Third item</AccordionTrigger>
        <AccordionContent>
          Escape does not close accordions by default. Use Enter/Space to toggle.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const DefaultOpen: Story = {
  render: () => (
    <Accordion defaultValue={['setup']} className="w-96">
      <AccordionItem value="setup">
        <AccordionTrigger>Initial setup</AccordionTrigger>
        <AccordionContent>
          Run <code className="font-mono text-xs bg-muted px-1 rounded">npx shadcn@latest init</code> to
          initialize the design system in your project.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="components">
        <AccordionTrigger>Adding components</AccordionTrigger>
        <AccordionContent>
          Use <code className="font-mono text-xs bg-muted px-1 rounded">npx shadcn@latest add button</code> to
          add individual components to your project.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

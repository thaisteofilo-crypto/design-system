import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const meta = {
  title: 'Layout/Accordion',
  component: Accordion,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  render: () => (
    <Accordion className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>O que é um Design System?</AccordionTrigger>
        <AccordionContent>
          Um Design System é um conjunto de padrões, componentes e diretrizes
          que garantem consistência visual e funcional em produtos digitais. Ele
          serve como fonte única de verdade para designers e desenvolvedores.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Por que usar shadcn/ui?</AccordionTrigger>
        <AccordionContent>
          O shadcn/ui oferece componentes acessíveis, customizáveis e sem
          dependências de runtime desnecessárias. Os componentes são copiados
          para o projeto, permitindo total controle sobre o código e estilos.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Como funciona o Tailwind CSS v4?</AccordionTrigger>
        <AccordionContent>
          O Tailwind CSS v4 traz uma nova arquitetura baseada em CSS nativo,
          com variáveis CSS para temas, melhor performance de build e suporte
          aprimorado a dark mode e animações modernas.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const MultipleOpen: Story = {
  render: () => (
    <Accordion multiple className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Seção 1 — Introdução</AccordionTrigger>
        <AccordionContent>
          Conteúdo da primeira seção. Com multiple ativado, várias seções
          podem ficar abertas ao mesmo tempo, sem fechar as outras.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Seção 2 — Conceitos avançados</AccordionTrigger>
        <AccordionContent>
          Conteúdo da segunda seção. O usuário pode abrir esta seção enquanto
          a anterior continua expandida, facilitando a comparação de conteúdo.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Seção 3 — Próximos passos</AccordionTrigger>
        <AccordionContent>
          Conteúdo da terceira seção com informações sobre como avançar no
          aprendizado e quais recursos explorar a seguir.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const FAQ: Story = {
  render: () => (
    <div className="w-[500px]">
      <h2 className="text-xl font-semibold mb-4">Perguntas frequentes</h2>
      <Accordion>
        {[
          {
            value: 'faq-0',
            q: 'Como faço para cancelar minha assinatura?',
            a: 'Acesse Configurações > Plano e clique em "Cancelar assinatura". O cancelamento é efetivo no fim do período vigente.',
          },
          {
            value: 'faq-1',
            q: 'Posso mudar meu plano a qualquer momento?',
            a: 'Sim! Você pode fazer upgrade ou downgrade do plano a qualquer hora. Alterações de upgrade são aplicadas imediatamente.',
          },
          {
            value: 'faq-2',
            q: 'Os dados ficam seguros após o cancelamento?',
            a: 'Seus dados ficam disponíveis por 30 dias após o cancelamento. Após esse período, são permanentemente removidos dos nossos servidores.',
          },
          {
            value: 'faq-3',
            q: 'Existe suporte técnico disponível?',
            a: 'Sim, oferecemos suporte via chat e e-mail. Usuários do plano Pro têm acesso a suporte prioritário com resposta em até 2 horas.',
          },
        ].map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  ),
}

export const WithDefaultOpen: Story = {
  render: () => (
    <Accordion defaultValue={['item-2']} className="w-96">
      <AccordionItem value="item-1">
        <AccordionTrigger>Item fechado</AccordionTrigger>
        <AccordionContent>
          Este item começa fechado por padrão.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Item aberto por padrão</AccordionTrigger>
        <AccordionContent>
          Este item é exibido expandido quando o componente é renderizado,
          graças ao prop defaultValue.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Outro item fechado</AccordionTrigger>
        <AccordionContent>
          Este item também começa fechado.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

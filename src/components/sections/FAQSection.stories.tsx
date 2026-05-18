import type { Meta, StoryObj } from '@storybook/react-vite'
import { FAQSection } from './FAQSection'

const meta = {
  title: 'Design System/Sections/FAQSection',
  component: FAQSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof FAQSection>

export default meta
type Story = StoryObj<typeof meta>

const faqs = [
  {
    question: 'O design system funciona com qualquer projeto React?',
    answer:
      'Sim. Os componentes são construídos com React 19 e TypeScript, sem dependência de nenhum framework específico. Funcionam com Next.js, Remix, Vite ou qualquer setup que suporte React.',
  },
  {
    question: 'Preciso usar Tailwind CSS obrigatoriamente?',
    answer:
      'Os componentes usam Tailwind CSS v4 para estilização, então é necessário tê-lo configurado no projeto. A configuração é simples e documentada no guia de instalação.',
  },
  {
    question: 'Posso customizar as cores e fontes?',
    answer:
      'Completamente. Todo o sistema é baseado em tokens CSS (variáveis). Para mudar a paleta ou a tipografia, basta sobrescrever as variáveis no seu arquivo CSS global — os componentes herdam automaticamente.',
  },
  {
    question: 'Os componentes são acessíveis (WCAG)?',
    answer:
      'Sim. Usamos Base UI como primitivo base, que já traz comportamento acessível por padrão: foco visível, roles ARIA corretos, navegação por teclado e suporte a leitores de tela.',
  },
  {
    question: 'Como faço para atualizar para novas versões?',
    answer:
      'O sistema segue semantic versioning. Atualizações de patch e minor são não-breaking. Para versões major, publicamos um guia de migração detalhado com as mudanças e passos necessários.',
  },
  {
    question: 'Há suporte para modo escuro?',
    answer:
      'Sim. Os componentes respondem ao prefers-color-scheme do sistema e também suportam a prop variant="dark" nas seções. As variáveis CSS são definidas separadamente para cada modo.',
  },
  {
    question: 'Posso usar apenas alguns componentes sem importar o sistema todo?',
    answer:
      'Cada componente é um módulo independente. Você importa somente o que usa, então o bundle final contém apenas o necessário. Tree-shaking funciona perfeitamente.',
  },
  {
    question: 'Existe suporte comercial disponível?',
    answer:
      'Sim. Oferecemos planos de suporte com SLA, revisões de implementação e consultoria para times que precisam de ajuda na adoção. Entre em contato pelo email de vendas.',
  },
]

export const SingleColumnLight: Story = {
  args: {
    badge: 'FAQ',
    title: 'Perguntas frequentes',
    subtitle: 'Não encontrou o que procura? Fale com nosso time.',
    faqs,
    variant: 'light',
    layout: 'single',
  },
}

export const SingleColumnDark: Story = {
  args: {
    badge: 'FAQ',
    title: 'Perguntas frequentes',
    subtitle: 'Não encontrou o que procura? Fale com nosso time.',
    faqs,
    variant: 'dark',
    layout: 'single',
  },
}

export const TwoColumnLight: Story = {
  args: {
    badge: 'FAQ',
    title: 'Tudo que você precisa saber',
    subtitle:
      'Respondemos as dúvidas mais comuns sobre instalação, customização e suporte.',
    faqs,
    variant: 'light',
    layout: 'two-column',
  },
}

export const TwoColumnDark: Story = {
  args: {
    badge: 'FAQ',
    title: 'Tudo que você precisa saber',
    subtitle:
      'Respondemos as dúvidas mais comuns sobre instalação, customização e suporte.',
    faqs,
    variant: 'dark',
    layout: 'two-column',
  },
}

export const NoHeaderLight: Story = {
  args: {
    faqs: faqs.slice(0, 4),
    variant: 'light',
    layout: 'single',
  },
}

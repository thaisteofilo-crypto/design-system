import type { Meta, StoryObj } from '@storybook/react-vite'
import { TestimonialGridSection } from './TestimonialGridSection'

const meta = {
  title: 'Design System/Sections/TestimonialGridSection',
  component: TestimonialGridSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof TestimonialGridSection>

export default meta
type Story = StoryObj<typeof meta>

const items = [
  {
    company: 'Fintech Veloz',
    companyInitial: 'F',
    quote:
      'Reduzimos o tempo de onboarding de novos devs de duas semanas para dois dias. O design system eliminou todas as discussões sobre "como fazer esse botão".',
    stat: { value: '−87%', label: 'tempo de onboarding' },
    accentColor: '#0B6377',
  },
  {
    company: 'Startup Orbita',
    companyInitial: 'O',
    quote:
      'Finalmente temos consistência visual entre o app mobile e o web. A tipagem TypeScript dos componentes é impecável.',
    stat: { value: '3×', label: 'velocidade de entrega de features' },
    accentColor: '#8B3D17',
    featured: true,
  },
  {
    company: 'Growth Co.',
    companyInitial: 'G',
    quote:
      'Nossa taxa de conversão subiu 18% depois que migramos as landing pages para os componentes do sistema. A qualidade visual fez diferença real.',
    stat: { value: '+18%', label: 'taxa de conversão' },
    accentColor: '#9B6C22',
  },
  {
    company: 'Agência Prism',
    companyInitial: 'P',
    quote:
      'O Storybook bem configurado nos permite fazer revisões de UI assíncronas com o time de design. Fluxo de trabalho completamente transformado.',
    stat: { value: '40h', label: 'economizadas por sprint' },
    accentColor: '#707C36',
  },
  {
    company: 'SaaS Builder',
    companyInitial: 'S',
    quote:
      'Os tokens de design mapeados para variáveis CSS facilitam muito a customização por cliente. Usamos no nosso produto white-label.',
    stat: { value: '12', label: 'clientes white-label ativos' },
    accentColor: '#BF505C',
  },
  {
    company: 'DataOps BR',
    companyInitial: 'D',
    quote:
      'Integrei em um projeto existente em menos de uma tarde. A documentação é clara e os exemplos cobrem os casos de uso reais.',
    stat: { value: '<4h', label: 'para integração completa' },
    accentColor: '#DD560D',
  },
]

export const Light: Story = {
  args: {
    badge: 'Casos de sucesso',
    title: 'Times que constroem mais rápido',
    subtitle:
      'Veja como empresas de todos os tamanhos aceleraram seus processos com o design system.',
    items,
    variant: 'light',
  },
}

export const Dark: Story = {
  args: {
    badge: 'Casos de sucesso',
    title: 'Times que constroem mais rápido',
    subtitle:
      'Veja como empresas de todos os tamanhos aceleraram seus processos com o design system.',
    items,
    variant: 'dark',
  },
}

export const WithoutSubtitle: Story = {
  args: {
    badge: 'Clientes',
    title: 'O que nossos clientes constroem',
    items: items.slice(0, 3),
    variant: 'light',
  },
}

export const SingleFeatured: Story = {
  name: 'Single Featured Card',
  args: {
    title: 'Um resultado que fala por si',
    items: [
      {
        company: 'Startup Orbita',
        companyInitial: 'O',
        quote:
          'Conseguimos lançar nosso produto em tempo recorde. O sistema de componentes nos deu a base que precisávamos para iterar rápido sem perder qualidade.',
        stat: { value: '3×', label: 'velocidade de entrega' },
        accentColor: '#0B6377',
        featured: true,
      },
    ],
    variant: 'light',
  },
}

export const NoStats: Story = {
  name: 'Cards sem estatísticas',
  args: {
    badge: 'Depoimentos',
    title: 'A voz de quem usa no dia a dia',
    items: items.map(({ stat: _stat, ...rest }) => rest),
    variant: 'light',
  },
}

export const DarkSixCards: Story = {
  name: 'Dark — seis cards',
  args: {
    badge: 'Resultados reais',
    title: 'Impacto mensurável em cada time',
    subtitle: 'Números reais de clientes que adotaram o sistema em produção.',
    items,
    variant: 'dark',
  },
}

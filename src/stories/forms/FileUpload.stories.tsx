import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FileUpload } from '@/components/ui/file-upload'
import { Label } from '@/components/ui/label'

const meta = {
  title: 'Design System/Forms/FileUpload',
  component: FileUpload,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[28rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => {
    const [files, setFiles] = useState<File[]>([])
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor="upload-default">Anexar arquivo</Label>
        <FileUpload id="upload-default" onFilesSelected={setFiles} />
        <p className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]">
          {files.length} arquivo(s) selecionado(s)
        </p>
      </div>
    )
  },
}

export const SomenteImagens: Story = {
  render: () => {
    const [files, setFiles] = useState<File[]>([])
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor="upload-img">Foto de perfil</Label>
        <FileUpload
          id="upload-img"
          accept="image/*"
          maxSize={2 * 1024 * 1024}
          onFilesSelected={setFiles}
          hint="Arraste uma imagem ou clique para selecionar"
        />
        <p className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]">
          {files.length} imagem(ns) selecionada(s)
        </p>
      </div>
    )
  },
}

export const Multiplos: Story = {
  render: () => {
    const [files, setFiles] = useState<File[]>([])
    return (
      <div className="flex flex-col gap-2">
        <Label htmlFor="upload-multi">Documentos do projeto</Label>
        <FileUpload
          id="upload-multi"
          multiple
          accept=".pdf,.docx,.txt"
          maxSize={5 * 1024 * 1024}
          onFilesSelected={setFiles}
        />
        <p className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]">
          {files.length} documento(s) anexado(s)
        </p>
      </div>
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <FileUpload
      disabled
      accept="image/*"
      hint="Upload desativado"
    />
  ),
}

export const ComLimiteEstreito: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Label htmlFor="upload-small">PDF até 100KB</Label>
      <FileUpload id="upload-small" accept=".pdf" maxSize={100 * 1024} />
      <p className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]">
        Tente subir um arquivo maior para ver o erro.
      </p>
    </div>
  ),
}

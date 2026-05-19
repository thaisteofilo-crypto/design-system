import * as React from "react"
import { AlertCircle, File as FileIcon, Upload, X } from "lucide-react"

import { cn } from "@/lib/utils"

interface FileUploadProps {
  onFilesSelected?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  /** Max size in bytes. */
  maxSize?: number
  disabled?: boolean
  className?: string
  id?: string
  name?: string
  /** Override the displayed primary instruction text. */
  hint?: string
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  const value = bytes / Math.pow(1024, i)
  return `${value.toFixed(value >= 10 || i === 0 ? 0 : 1)} ${units[i]}`
}

function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true
  const accepted = accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  if (accepted.length === 0) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accepted.some((pattern) => {
    if (pattern.startsWith(".")) {
      return name.endsWith(pattern)
    }
    if (pattern.endsWith("/*")) {
      const prefix = pattern.slice(0, -1) // keep trailing "/"
      return type.startsWith(prefix)
    }
    return type === pattern
  })
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      onFilesSelected,
      accept,
      multiple,
      maxSize,
      disabled,
      className,
      id,
      name,
      hint,
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const [files, setFiles] = React.useState<File[]>([])
    const [errors, setErrors] = React.useState<string[]>([])
    const [isDragging, setIsDragging] = React.useState(false)
    const reactId = React.useId()
    const inputId = id ?? `file-upload-${reactId}`
    const helpId = `file-upload-help-${reactId}`

    const handleFiles = React.useCallback(
      (incoming: FileList | File[]) => {
        const list = Array.from(incoming)
        const newErrors: string[] = []
        const valid: File[] = []
        for (const file of list) {
          if (!matchesAccept(file, accept)) {
            newErrors.push(
              `"${file.name}": tipo de arquivo não aceito.`
            )
            continue
          }
          if (maxSize && file.size > maxSize) {
            newErrors.push(
              `"${file.name}": ${formatBytes(file.size)} excede o limite de ${formatBytes(maxSize)}.`
            )
            continue
          }
          valid.push(file)
        }
        setErrors(newErrors)
        if (valid.length === 0) return
        const next = multiple ? [...files, ...valid] : valid.slice(0, 1)
        setFiles(next)
        onFilesSelected?.(next)
      },
      [accept, maxSize, multiple, files, onFilesSelected]
    )

    function removeFile(index: number) {
      const next = files.filter((_, i) => i !== index)
      setFiles(next)
      onFilesSelected?.(next)
      // reset input so the same file can be re-added later
      if (inputRef.current) inputRef.current.value = ""
    }

    function openDialog() {
      if (disabled) return
      inputRef.current?.click()
    }

    function onDrop(e: React.DragEvent) {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)
      if (disabled) return
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files)
      }
    }

    function onDragOver(e: React.DragEvent) {
      e.preventDefault()
      e.stopPropagation()
      if (disabled) return
      setIsDragging(true)
    }

    function onDragLeave(e: React.DragEvent) {
      e.preventDefault()
      e.stopPropagation()
      // only unset if leaving the drop zone itself
      if (e.currentTarget === e.target) setIsDragging(false)
    }

    function onKeyDown(e: React.KeyboardEvent) {
      if (disabled) return
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        openDialog()
      }
    }

    const acceptHint = accept
      ? `Aceita: ${accept}`
      : "Qualquer tipo de arquivo"
    const sizeHint = maxSize ? `Máx: ${formatBytes(maxSize)}` : null

    return (
      <div
        ref={ref}
        data-slot="file-upload"
        className={cn("w-full", className)}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-describedby={helpId}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFiles(e.target.files)
            }
          }}
        />

        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          aria-describedby={helpId}
          onClick={openDialog}
          onKeyDown={onKeyDown}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragEnter={onDragOver}
          onDragLeave={onDragLeave}
          data-slot="file-upload-dropzone"
          data-dragging={isDragging || undefined}
          data-disabled={disabled || undefined}
          className={cn(
            "flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center transition-colors outline-none motion-reduce:transition-none",
            "border-[#0B6377]/40 bg-[#F2F2F2] text-[#090E17]",
            "hover:bg-[#DEF7F9]/60",
            "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50",
            "dark:border-[#35BDC8]/60 dark:bg-[#0B363C] dark:text-[#DEF7F9] dark:hover:bg-[#1A6872]/40",
            isDragging &&
              "border-solid border-[#0B6377] bg-[#DEF7F9] dark:border-[#35BDC8] dark:bg-[#1A6872]/60",
            disabled && "pointer-events-none cursor-not-allowed opacity-50"
          )}
        >
          <Upload
            aria-hidden="true"
            className="size-8 text-[#0B6377] dark:text-[#92DCE2]"
          />
          <div className="text-sm font-medium">
            {hint ?? "Arraste arquivos ou clique para selecionar"}
          </div>
          <div
            id={helpId}
            className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]"
          >
            {acceptHint}
            {sizeHint ? ` · ${sizeHint}` : ""}
          </div>
        </div>

        {errors.length > 0 && (
          <div
            role="alert"
            data-slot="file-upload-errors"
            className={cn(
              "mt-2 flex items-start gap-2 rounded-md border px-3 py-2 text-sm",
              "border-[#C72211]/40 bg-[#C72211]/10 text-[#C72211]",
              "dark:border-[#C72211]/50 dark:bg-[#C72211]/15 dark:text-[#DEF7F9]"
            )}
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#C72211]"
            />
            <ul className="flex-1 space-y-0.5">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {files.length > 0 && (
          <ul
            data-slot="file-upload-list"
            className="mt-3 space-y-2"
            aria-label="Arquivos selecionados"
          >
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                data-slot="file-upload-item"
                className={cn(
                  "flex items-center gap-3 rounded-md border px-3 py-2",
                  "border-[#0B6377]/40 bg-white",
                  "dark:border-[#1A6872] dark:bg-[#0B363C]"
                )}
              >
                <FileIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#0B6377] dark:text-[#92DCE2]"
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm text-[#090E17] dark:text-[#DEF7F9]">
                    {file.name}
                  </span>
                  <span className="font-mono text-xs text-[#114F56] dark:text-[#92DCE2]">
                    {formatBytes(file.size)}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Remover ${file.name}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(idx)
                  }}
                  className={cn(
                    "inline-flex size-7 shrink-0 items-center justify-center rounded-md transition-colors outline-none",
                    "text-[#114F56] hover:bg-[#DEF7F9] hover:text-[#0B6377]",
                    "dark:text-[#92DCE2] dark:hover:bg-[#1A6872]/50 dark:hover:text-[#DEF7F9]",
                    "focus-visible:ring-2 focus-visible:ring-[#0B6377]/50"
                  )}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
)
FileUpload.displayName = "FileUpload"

export { FileUpload }
export type { FileUploadProps }

import { useCallback, useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, FileText, X, Sparkles, ImagePlus } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

const SAMPLE_SVG_PREVIEW =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#818cf8"/><stop offset="100%" stop-color="#f472b6"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><circle cx="82" cy="36" r="16" fill="rgba(255,255,255,0.65)"/><path d="M0 95 Q45 55 80 80 T120 70 V120 H0 Z" fill="rgba(15,23,42,0.45)"/></svg>`,
  )

interface PreviewFile {
  id: string
  name: string
  size: string
  preview?: string
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function DropzoneDemo() {
  const [files, setFiles] = useState<PreviewFile[]>([
    { id: 'sample-1', name: 'liquid-glass-kit.fig', size: '4.2 MB' },
    { id: 'sample-2', name: 'keynote-2026.key', size: '12.6 MB' },
  ])

  const onDrop = useCallback((accepted: File[]) => {
    const mapped: PreviewFile[] = accepted.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: file.name,
      size: formatBytes(file.size),
      preview: file.type.startsWith('image/')
        ? URL.createObjectURL(file)
        : undefined,
    }))
    setFiles((prev) => [...mapped, ...prev].slice(0, 6))
  }, [])

  useEffect(() => {
    const addSampleImage = () => {
    setFiles((prev) =>
      [
        {
          id: `sample-img-${Date.now()}`,
          name: `aurora-wallpaper-${prev.length + 1}.png`,
          size: '2.4 MB',
          preview: SAMPLE_SVG_PREVIEW,
        },
        ...prev,
      ].slice(0, 6),
    )
  }

  return () => {
      files.forEach((f) => {
        if (f.preview) URL.revokeObjectURL(f.preview)
      })
    }
  }, [files])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 6,
  })

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id)
      if (target?.preview) URL.revokeObjectURL(target.preview)
      return prev.filter((f) => f.id !== id)
    })
  }

  const addSampleImage = () => {
    setFiles((prev) =>
      [
        {
          id: `sample-img-${Date.now()}`,
          name: `aurora-wallpaper-${prev.length + 1}.png`,
          size: '2.4 MB',
          preview: SAMPLE_SVG_PREVIEW,
        },
        ...prev,
      ].slice(0, 6),
    )
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-6">
        <div
          {...getRootProps()}
          className={`group flex cursor-pointer flex-col items-center justify-center rounded-[24px] border-2 border-dashed px-6 py-8 text-center transition-all duration-200 ${
            isDragActive
              ? 'scale-[1.01] border-[#0a84ff] bg-[#0a84ff]/15'
              : 'border-white/25 bg-black/18 hover:border-white/45 hover:bg-white/[0.08]'
          }`}
        >
          <input {...getInputProps()} />
          <div
            className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
              isDragActive
                ? 'scale-110 bg-[#0a84ff] text-white shadow-lg'
                : 'bg-white/16 text-white ring-1 ring-white/25 group-hover:scale-105'
            }`}
          >
            <UploadCloud className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-white">
            {isDragActive ? '松开即可投送文件' : '拖拽文件到此，或点击选取'}
          </p>
          <p className="mt-1 text-xs text-white/65">
            图片即时生成缩略图 · 仅本地预览不上传服务器
          </p>
        </div>

        <div className="mt-5">
          <div className="mb-2.5 flex items-center justify-between text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Sparkles className="h-3.5 w-3.5 text-white/75" />
              本地文件队列 ({files.length}/6)
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={addSampleImage}
                className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/90 transition hover:bg-white/20"
              >
                <ImagePlus className="h-3 w-3" />
                添加示例图
              </button>
              {files.length > 0 && (
                <button
                  type="button"
                  onClick={() => setFiles([])}
                  className="text-white/60 hover:text-white"
                >
                  清空
                </button>
              )}
            </div>
          </div>

          {files.length === 0 ? (
            <div className="rounded-2xl bg-black/15 py-5 text-center text-xs text-white/55 ring-1 ring-white/10">
              队列为空，拖一张截图进来试试
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between gap-2.5 rounded-full bg-white/10 py-2 pl-2.5 pr-3 ring-1 ring-white/16 transition hover:bg-white/15"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {file.preview ? (
                      <img
                        src={file.preview}
                        alt={file.name}
                        className="h-8 w-8 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white/85">
                        <FileText className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-white">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-white/55">{file.size}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    className="rounded-full p-1 text-white/60 hover:bg-white/20 hover:text-white"
                    aria-label={`移除 ${file.name}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </LiquidGlass>
    </div>
  )
}

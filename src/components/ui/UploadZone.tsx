import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useNavigate } from 'react-router-dom'
import { Upload, FileText } from 'lucide-react'
import { usePdflyStore } from '@/store/usePdflyStore'
import { getPageCount, generateId, formatBytes } from '@/lib/pdfUtils'

interface UploadZoneProps {
  onUpload?: (fileId: string) => void
  className?: string
  compact?: boolean
}

export default function UploadZone({ onUpload, className = '', compact = false }: UploadZoneProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { addFile, addToast } = usePdflyStore()
  const navigate = useNavigate()

  const handleFile = useCallback(async (file: File) => {
    if (file.size > 50 * 1024 * 1024) {
      addToast('error', 'File too large. Max 50 MB.')
      return
    }
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      addToast('error', 'Only PDF files are supported.')
      return
    }
    setIsLoading(true)
    try {
      const pageCount = await getPageCount(file)
      const id = generateId()
      const url = URL.createObjectURL(file)
      addFile({ id, name: file.name, size: file.size, pageCount, uploadedAt: new Date(), url })
      addToast('success', `${file.name} loaded (${formatBytes(file.size)}, ${pageCount} pages)`)
      if (onUpload) onUpload(id)
      else navigate(`/editor/${id}`)
    } catch {
      addToast('error', 'Could not read PDF. Is it a valid file?')
    } finally {
      setIsLoading(false)
    }
  }, [addFile, addToast, navigate, onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => files[0] && handleFile(files[0]),
    accept: { 'application/pdf,image/png,image/jpeg,image/jpg': ['.pdf'] },
    maxFiles: 1,
    disabled: isLoading,
  })

  if (compact) {
    return (
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200
          ${isDragActive ? 'border-primary bg-primary-light/50' : 'border-black/15 hover:border-primary hover:bg-primary-light/30'}
          ${className}`}
      >
        <input {...getInputProps()} />
        <div className="flex items-center justify-center gap-2 text-sm text-[#6B6B67]">
          <Upload size={15} className={isDragActive ? 'text-primary' : ''} />
          {isLoading ? 'Loading...' : isDragActive ? 'Drop PDF here' : 'Drop a PDF or click to browse'}
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200
        ${isDragActive ? 'border-primary bg-primary-light/50 scale-[1.01]' : 'border-black/[0.18] hover:border-primary hover:bg-primary-light/30'}
        ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}
        ${className}`}
    >
      <input {...getInputProps()} />
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors
        ${isDragActive ? 'bg-primary' : 'bg-primary-light'}`}>
        {isDragActive
          ? <FileText size={26} className="text-white" />
          : <Upload size={26} className="text-primary" />
        }
      </div>
      <h3 className="font-display text-lg font-semibold mb-2">
        {isLoading ? 'Loading your PDF...' : isDragActive ? 'Drop it here!' : 'Upload a file to get started'}
      </h3>
      <p className="text-sm text-[#6B6B67] mb-4">
        {isLoading ? 'Reading page count and metadata...' : 'Drag & drop or click to browse — PDF, JPG or PNG files up to 50 MB'}
      </p>
      {!isLoading && (
        <span className="inline-block bg-primary text-white text-sm font-medium px-5 py-2 rounded-lg">
          Choose file
        </span>
      )}
    </div>
  )
}

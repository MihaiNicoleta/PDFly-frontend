import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, ArrowLeft, Plus, Trash2, Lock, Eye, EyeOff } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import UploadZone from '@/components/ui/UploadZone'
import { usePdflyStore } from '@/store/usePdflyStore'
import { mergePdfs, splitPdf, downloadBytes, formatBytes, imagesToPdf, addTextWatermark, addPageNumbers, deletePdfPages } from '@/lib/pdfUtils'
import { compressPdf, convertPdf, protectPdf, extractTextWithOcr } from '@/services/pdfApi'
import { getFileFromUrl, downloadBlob } from '@/services/fileHelpers'
import { Helmet } from 'react-helmet-async'

const TOOL_META = {
      compress: {
        title: 'Compress PDF',
        desc: 'Reduce file size while preserving quality.',
        emoji: '🗜️',
        seoTitle: 'Compress PDF Online Free | PDFEditorly',
        seoDesc:
          'Compress PDF files online for free. Reduce PDF size quickly and securely in your browser.',
      },

      merge: {
        title: 'Merge PDFs',
        desc: 'Combine multiple PDF files into one.',
        emoji: '🔀',
        seoTitle: 'Merge PDF Files Online Free | PDFEditorly',
        seoDesc:
          'Merge multiple PDF files into one document online for free.',
      },

      split: {
        title: 'Split PDF',
        desc: 'Extract pages or ranges into separate files.',
        emoji: '✂️',
        seoTitle: 'Split PDF Online Free | PDFEditorly',
        seoDesc:
          'Split PDF files online for free. Extract pages from any PDF quickly and securely.',
      },

      convert: {
        title: 'Convert File',
        desc: 'Convert PDF to images, docx or images to PDF.',
        emoji: '🔄',
        seoTitle: 'Convert PDF Online Free | PDFEditorly',
        seoDesc:
          'Convert PDF files to JPG, PNG or DOCX online for free.',
      },

      ocr: {
        title: 'OCR',
        desc: 'Extract text from scanned documents with AI.',
        emoji: '🔍',
        seoTitle: 'PDF OCR Online Free | PDFEditorly',
        seoDesc:
          'Extract text from scanned PDFs online using AI-powered OCR.',
      },

      protect: {
        title: 'Protect PDF',
        desc: 'Password-encrypt your PDF document.',
        emoji: '🔒',
        seoTitle: 'Protect PDF Online Free | PDFEditorly',
        seoDesc:
          'Password protect and encrypt PDF files online for free.',
      },

      sign: {
        title: 'Sign PDF',
        desc: 'Apply a digital signature to your PDF.',
        emoji: '✍️',
        seoTitle: 'Sign PDF Online Free | PDFEditorly',
        seoDesc:
          'Add digital signatures to PDF documents online for free.',
      },

      edit: {
        title: 'PDF Editor',
        desc: 'Edit, annotate and modify your PDF.',
        emoji: '✏️',
        seoTitle: 'Edit PDF Online Free | PDFEditorly',
        seoDesc:
          'Edit PDF files online for free. Add text, annotations and signatures directly in your browser.',
      },

      watermark: {
        title: 'Add Watermark',
        desc: 'Add text watermark to every PDF page.',
        emoji: '💧',
        seoTitle: 'Add Watermark to PDF Online | PDFEditorly',
        seoDesc:
          'Add custom text watermarks to PDF documents online for free.',
      },

      numbers: {
        title: 'Add Page Numbers',
        desc: 'Insert page numbers into your PDF.',
        emoji: '🔢',
        seoTitle: 'Add Page Numbers to PDF Online | PDFEditorly',
        seoDesc:
          'Insert page numbers into PDF documents online for free.',
      },

      delete: {
        title: 'Delete Pages',
        desc: 'Remove selected pages from your PDF.',
        emoji: '🗑️',
        seoTitle: 'Delete PDF Pages Online Free | PDFEditorly',
        seoDesc:
          'Delete pages from PDF files online for free.',
      },
    }

function getFileExtension(name: string) {
  return name.split('.').pop()?.toLowerCase() || ''
}

function isImageFile(file: File) {
  const ext = getFileExtension(file.name)
  return file.type.startsWith('image/') || ['jpg', 'jpeg', 'png'].includes(ext)
}

function isPdfFile(file: File) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

function normalizeImageFile(file: File) {
  const ext = getFileExtension(file.name)

  if (file.type) {
    return file
  }

  if (ext === 'png') {
    return new File([file], file.name, { type: 'image/png' })
  }

  if (ext === 'jpg' || ext === 'jpeg') {
    return new File([file], file.name, { type: 'image/jpeg' })
  }

  return file
}

export default function ToolPage({
  toolOverride,
}: {
  toolOverride?: string
}) {
  
  const { tool: routeTool } = useParams<{ tool: string }>()
  const tool = toolOverride || routeTool || 'compress'

  const navigate = useNavigate()
  const { files, addToast } = usePdflyStore()

  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [done, setDone] = useState(false)
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium')
  const [splitRange, setSplitRange] = useState({ start: 1, end: 1 })
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [convertFormat, setConvertFormat] = useState('jpg')
  const [ocrResult, setOcrResult] = useState('')
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL')
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.25)
  const [pageNumberStart, setPageNumberStart] = useState(1)
  const [pagesToDelete, setPagesToDelete] = useState('')

  const [pageNumberPosition, setPageNumberPosition] =
    useState<'bottom-center' | 'bottom-right' | 'top-right'>(
      'bottom-center'
    )

  const meta = TOOL_META[tool || ''] || TOOL_META.compress
  const loadedFiles = uploadedFiles
    .map(id => files.find(f => f.id === id))
    .filter(Boolean) as typeof files

  function handleUpload(fileId: string) {
    setUploadedFiles(prev => tool === 'merge' ? [...prev, fileId] : [fileId])
    setDone(false)
    setOcrResult('')

    if (tool === 'convert') {
      const uploaded = files.find(f => f.id === fileId)
      const name = uploaded?.name.toLowerCase() || ''

      if (name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.png')) {
        setConvertFormat('pdf')
      } else {
        setConvertFormat('jpg')
      }
    }
  }

  async function fileFromLoaded(index = 0) {
    const selected = loadedFiles[index]

    if (!selected?.url) {
      throw new Error('Missing file URL')
    }

    return getFileFromUrl(selected.url, selected.name)
  }

    function parsePages(input: string): number[] {
    return input
      .split(',')
      .flatMap(part => {
        const trimmed = part.trim()

        if (trimmed.includes('-')) {
          const [start, end] = trimmed.split('-').map(Number)

          if (!start || !end || start > end) return []

          return Array.from(
            { length: end - start + 1 },
            (_, index) => start + index
          )
        }

        const page = Number(trimmed)
        return page ? [page] : []
      })
      .filter((page, index, array) => page > 0 && array.indexOf(page) === index)
  }

  async function handleProcess() {
    if (loadedFiles.length === 0) {
      addToast('error', 'Upload a file first.')
      return
    }

    setIsProcessing(true)

    try {
      if (tool === 'merge') {
        const rawFiles = await Promise.all(
          loadedFiles.map(file => getFileFromUrl(file.url!, file.name))
        )

        const bytes = await mergePdfs(rawFiles)

        downloadBytes(bytes, 'merged.pdf')
        addToast('success', 'PDFs merged successfully!')
        setDone(true)

      } else if (tool === 'split') {
        const file = await fileFromLoaded()

        const results = await splitPdf(file, [
          { start: splitRange.start, end: splitRange.end },
        ])

        downloadBytes(results[0], `split_p${splitRange.start}-${splitRange.end}.pdf`)
        addToast('success', 'PDF split successfully!')
        setDone(true)

      } else if (tool === 'compress') {
        const file = await fileFromLoaded()

        addToast('info', 'Compressing PDF...')

        const blob = await compressPdf(file)

        downloadBlob(blob, `compressed_${file.name}`)
        addToast('success', 'PDF compressed successfully')
        setDone(true)

      } else if (tool === 'convert') {
        const rawFile = await fileFromLoaded()

        // image -> pdf
        if (convertFormat === 'pdf') {
          if (!isImageFile(rawFile)) {
            addToast('error', 'Upload a JPG or PNG image to convert it to PDF.')
            return
          }

          const imageFile = normalizeImageFile(rawFile)

          addToast('info', 'Converting image to PDF...')

          const bytes = await imagesToPdf([imageFile])
          const outputName = `${imageFile.name.replace(/\.[^/.]+$/, '')}.pdf`

          downloadBytes(bytes, outputName)

          addToast('success', 'Image converted to PDF successfully!')
          setDone(true)
          return
        }

        if (!['jpg', 'png', 'docx'].includes(convertFormat)) {
          addToast('error', 'Unsupported conversion format.')
          return
        }

        if (!isPdfFile(rawFile)) {
          addToast('error', 'Upload a PDF to convert it to JPG or PNG or DOCX.')
          return
        }

        addToast('info', `Converting PDF to ${convertFormat.toUpperCase()}...`)

        const blob = await convertPdf(rawFile, convertFormat)
        const outputName =
          convertFormat === 'docx'
            ? `${rawFile.name.replace(/\.pdf$/i, '')}.docx`
            : `${rawFile.name.replace(/\.pdf$/i, '')}_${convertFormat}.zip`
        downloadBlob(blob, outputName)
        addToast('success', `PDF converted to ${convertFormat.toUpperCase()} successfully`)
        setDone(true)

      } else if (tool === 'ocr') {
        const file = await fileFromLoaded()

        addToast('info', 'Running OCR... This may take a few seconds.')

        const extractedText = await extractTextWithOcr(file)

        setOcrResult(extractedText)

        addToast('success', 'OCR complete!')
        setDone(true)

      } else if (tool === 'numbers') {

        const file = await fileFromLoaded()

        if (!isPdfFile(file)) {
          addToast('error', 'Upload a PDF first.')
          return
        }

        addToast('info', 'Adding page numbers...')

        const bytes = await addPageNumbers(file, {
          startFrom: pageNumberStart,
          fontSize: 12,
          position: pageNumberPosition,
        })

        downloadBytes(bytes, `numbered_${file.name}`)

        addToast('success', 'Page numbers added successfully!')
        setDone(true)
      }
      else if (tool === 'protect') {
        if (!password.trim()) {
          addToast('error', 'Enter a password first.')
          return
        }

        const file = await fileFromLoaded()

        addToast('info', 'Protecting PDF...')

        const blob = await protectPdf(file, password.trim())

        downloadBlob(blob, `protected_${file.name}`)

        addToast('success', 'PDF protected successfully')
        setDone(true)

        } else if (tool === 'watermark') {
        const file = await fileFromLoaded()

        if (!isPdfFile(file)) {
          addToast('error', 'Upload a PDF to add watermark.')
          return
        }

        if (!watermarkText.trim()) {
          addToast('error', 'Enter watermark text.')
          return
        }

        addToast('info', 'Adding watermark...')

        const bytes = await addTextWatermark(file, watermarkText.trim(), {
          opacity: watermarkOpacity,
          fontSize: 48,
          rotation: -35,
        })

        downloadBytes(bytes, `watermarked_${file.name}`)

        addToast('success', 'Watermark added successfully!')
        setDone(true)
      }
      else if (tool === 'delete') {
        const file = await fileFromLoaded()

        if (!isPdfFile(file)) {
          addToast('error', 'Upload a PDF first.')
          return
        }

        const pages = parsePages(pagesToDelete)

        if (pages.length === 0) {
          addToast('error', 'Enter pages to delete, for example: 2,4-6.')
          return
        }

        if (loadedFiles[0]?.pageCount && pages.length >= loadedFiles[0].pageCount) {
          addToast('error', 'You cannot delete all pages.')
          return
        }

        addToast('info', 'Deleting pages...')

        const bytes = await deletePdfPages(file, pages)

        downloadBytes(bytes, `deleted_pages_${file.name}`)

        addToast('success', 'Pages deleted successfully!')
        setDone(true) 
       }
      else if (tool === 'sign') {
        navigate(`/editor/${loadedFiles[0].id}`)

      } else if (tool === 'edit') {
        navigate(`/editor/${loadedFiles[0].id}`)
      }
    } catch (error) {
      console.error(error)
      addToast('error', 'Something went wrong. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="bg-bg dark:bg-[#0F0F0E] min-h-screen text-[#1A1A18] dark:text-white">
          <Helmet>
            <title>{meta.seoTitle}</title>

            <meta name="description" content={meta.seoDesc}/>

            <meta property="og:title" content={meta.seoTitle}/>

            <meta property="og:description" content={meta.seoDesc}/>

            <meta property="og:type" content="website"/>

            <meta property="og:url" content={`https://www.pdfeditorly.com/tools/${tool}`}/>

            <link rel="canonical" href={`https://www.pdfeditorly.com/tools/${tool}`}/>
          </Helmet>
      <TopBar variant="app" />

      <div className="max-w-2xl mx-auto px-6 pt-24 pb-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-[#6B6B67] dark:text-[#A8A89F] hover:text-[#1A1A18] dark:hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={15} />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{meta.emoji}</span>
            <h1 className="font-display text-3xl font-bold tracking-[-1px]">
              {meta.title}
            </h1>
          </div>
          <p className="text-[#6B6B67] dark:text-[#A8A89F]">{meta.desc}</p>
        </motion.div>

        {tool !== 'merge' ? (
          loadedFiles.length === 0 ? (
            <UploadZone onUpload={handleUpload} className="mb-6" />
          ) : (
            <div className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center text-lg">
                  {loadedFiles[0].name.match(/\.(jpg|jpeg|png)$/i) ? '🖼️' : '📄'}
                </div>
                <div>
                  <p className="text-sm font-medium">{loadedFiles[0].name}</p>
                  <p className="text-xs text-[#6B6B67] dark:text-[#A8A89F]">
                    {formatBytes(loadedFiles[0].size)}
                    {loadedFiles[0].pageCount ? ` · ${loadedFiles[0].pageCount} pages` : ''}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setUploadedFiles([])
                  setDone(false)
                  setOcrResult('')
                }}
                className="p-1.5 rounded-lg hover:bg-red-50 text-[#6B6B67] dark:text-[#A8A89F] hover:text-red-500 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          )
        ) : (
          <div className="mb-6">
            {loadedFiles.map((file, index) => (
              <div
                key={file.id}
                className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-xl p-3 mb-2 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[#6B6B67] dark:text-[#A8A89F] font-mono text-xs w-4">
                    {index + 1}.
                  </span>
                  <div className="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center text-sm">
                    📄
                  </div>
                  <div>
                    <p className="text-xs font-medium">{file.name}</p>
                    <p className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F]">
                      {formatBytes(file.size)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setUploadedFiles(prev => prev.filter(id => id !== file.id))}
                  className="p-1 rounded hover:bg-red-50 text-[#6B6B67] dark:text-[#A8A89F] hover:text-red-500"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}

            <UploadZone onUpload={handleUpload} compact className="mt-2" />

            {loadedFiles.length > 0 && (
              <div className="flex items-center gap-2 mt-2 text-xs text-[#6B6B67] dark:text-[#A8A89F]">
                <Plus size={12} />
                Add more files above to merge
              </div>
            )}
          </div>
        )}
        <div className="mb-8 text-sm text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed space-y-6">

          {tool === 'merge' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                  Merge PDF files online
                </h2>

                <p>
                  Merge multiple PDF files into one document directly in your browser with PDFEditorly.
                  Combine invoices, reports, contracts or scanned pages into a single PDF in seconds.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  How to merge PDF files
                </h3>

                <ol className="list-decimal pl-5 space-y-1">
                  <li>Upload two or more PDF files.</li>
                  <li>Arrange them in the order you want.</li>
                  <li>Click Merge PDFs.</li>
                  <li>Download the combined PDF instantly.</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  Is it secure?
                </h3>

                <p>
                  Yes. PDF merging happens directly in your browser whenever possible,
                  meaning your files are not permanently stored on a server.
                </p>
              </div>
            </div>
          )}

          {tool === 'compress' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                  Compress PDF online for free
                </h2>

                <p>
                  Reduce PDF file size online while preserving document quality.
                  PDFEditorly helps you compress PDFs for email, sharing and storage.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  How to compress PDF files
                </h3>

                <ol className="list-decimal pl-5 space-y-1">
                  <li>Upload your PDF file.</li>
                  <li>Select compression quality.</li>
                  <li>Click Compress PDF.</li>
                  <li>Download the smaller file.</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  Why compress PDFs?
                </h3>

                <p>
                  Smaller PDF files upload faster, are easier to share
                  and take less storage space.
                </p>
              </div>
            </div>
          )}

          {tool === 'split' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                  Split PDF files online
                </h2>

                <p>
                  Extract pages or page ranges from any PDF file quickly and securely.
                  Create smaller PDFs from large documents in seconds.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  How to split PDF files
                </h3>

                <ol className="list-decimal pl-5 space-y-1">
                  <li>Upload your PDF.</li>
                  <li>Select the page range to extract.</li>
                  <li>Click Split PDF.</li>
                  <li>Download the new file.</li>
                </ol>
              </div>
            </div>
          )}

          {tool === 'watermark' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                  Add watermark to PDF online
                </h2>

                <p>
                  Add custom text watermarks to PDF documents online for free.
                  Protect your documents with labels such as CONFIDENTIAL, DRAFT or COPY.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  Why use watermarks?
                </h3>

                <p>
                  Watermarks help prevent unauthorized sharing and clearly mark document ownership.
                </p>
              </div>
            </div>
          )}
          {tool === 'numbers' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                Add page numbers to PDF online
              </h2>

              <p>
                Add page numbers to your PDF documents online for free.
                Number pages automatically and choose where the numbers appear on the page.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                How to add page numbers to a PDF
              </h3>

              <ol className="list-decimal pl-5 space-y-1">
                <li>Upload your PDF file.</li>
                <li>Choose the starting page number.</li>
                <li>Select the number position.</li>
                <li>Download your numbered PDF.</li>
              </ol>
            </div>
          </div>
        )}

        {tool === 'protect' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                Password protect PDF online
              </h2>

              <p>
                Protect your PDF files with a password and prevent unauthorized access.
                PDFEditorly lets you encrypt PDF documents online quickly and securely.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                How to protect a PDF
              </h3>

              <ol className="list-decimal pl-5 space-y-1">
                <li>Upload your PDF document.</li>
                <li>Enter a secure password.</li>
                <li>Click Protect PDF.</li>
                <li>Download the password-protected file.</li>
              </ol>
            </div>
          </div>
        )}

        {tool === 'ocr' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                OCR PDF online
              </h2>

              <p>
                Extract text from scanned PDFs using online OCR.
                Convert scanned documents, images and printed pages into selectable text.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                How PDF OCR works
              </h3>

              <ol className="list-decimal pl-5 space-y-1">
                <li>Upload a scanned PDF file.</li>
                <li>Run OCR text extraction.</li>
                <li>Copy the extracted text.</li>
                <li>Use it in documents, notes or search.</li>
              </ol>
            </div>
          </div>
        )}

        {tool === 'convert' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                Convert PDF online
              </h2>

              <p>
                Convert PDF files to JPG, PNG or DOCX online.
                You can also convert JPG and PNG images into PDF documents directly in your browser.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                Supported conversions
              </h3>

              <ul className="list-disc pl-5 space-y-1">
                <li>PDF to JPG</li>
                <li>PDF to PNG</li>
                <li>PDF to DOCX</li>
                <li>JPG or PNG to PDF</li>
              </ul>
            </div>
          </div>
        )}

        {tool === 'sign' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                Sign PDF online
              </h2>

              <p>
                Sign PDF documents online by adding your signature directly to the file.
                Use PDFEditorly to place and resize signatures in your browser.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                How to sign a PDF
              </h3>

              <ol className="list-decimal pl-5 space-y-1">
                <li>Upload your PDF document.</li>
                <li>Open the PDF editor.</li>
                <li>Add your signature.</li>
                <li>Save or download the signed PDF.</li>
              </ol>
            </div>
          </div>
        )}

          {tool === 'delete' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1A18] dark:text-white mb-2">
                  Delete PDF pages online
                </h2>

                <p>
                  Remove unwanted pages from PDF documents directly in your browser.
                  Quickly clean up scanned documents, reports or presentations.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1A18] dark:text-white mb-1">
                  How to delete pages from a PDF
                </h3>

                <ol className="list-decimal pl-5 space-y-1">
                  <li>Upload your PDF file.</li>
                  <li>Enter the pages you want to remove.</li>
                  <li>Click Delete Pages.</li>
                  <li>Download the updated PDF.</li>
                </ol>
              </div>
            </div>
          )}

        </div>

        {loadedFiles.length > 0 && !done && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl p-5 mb-5"
          >
            {tool === 'compress' && (
              <div>
                <p className="text-sm font-medium mb-3">Compression quality</p>

                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map(option => (
                    <button
                      key={option}
                      onClick={() => setQuality(option)}
                      className={`py-2 rounded-lg border text-sm font-medium capitalize transition-all ${
                        quality === option
                          ? 'border-primary bg-primary-light text-primary-dark'
                          : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F] hover:border-black/20'
                      }`}
                    >
                      {option}
                      <p className="text-[10px] font-normal mt-0.5">
                        {option === 'low'
                          ? 'Smallest file'
                          : option === 'medium'
                            ? 'Balanced'
                            : 'Best quality'}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-4 bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                  Estimated reduction:{' '}
                  <strong>
                    {quality === 'low' ? '~80%' : quality === 'medium' ? '~60%' : '~30%'}
                  </strong>{' '}
                  of original size
                </div>
              </div>
            )}
            {
            tool === 'watermark' && (
            <div>
              <p className="text-sm font-medium mb-3">Watermark text</p>

              <input
                value={watermarkText}
                onChange={event => setWatermarkText(event.target.value)}
                placeholder="CONFIDENTIAL"
                className="input-field mb-3"
              />

              <label className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mb-1 block">
                Opacity: {Math.round(watermarkOpacity * 100)}%
              </label>

              <input
                type="range"
                min={0.1}
                max={0.6}
                step={0.05}
                value={watermarkOpacity}
                onChange={event => setWatermarkOpacity(Number(event.target.value))}
                className="w-full accent-primary"
              />

              <div className="mt-4 bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                Adds a semi-transparent text watermark to every PDF page.
              </div>
            </div>
          )}
        {tool === 'delete' && (
        <div>
          <p className="text-sm font-medium mb-3">Pages to delete</p>

          <input
            value={pagesToDelete}
            onChange={event => setPagesToDelete(event.target.value)}
            placeholder="Example: 2,4-6"
            className="input-field mb-3"
          />

          <div className="bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
            Enter page numbers separated by commas. You can also use ranges like <strong>2-5</strong>.
          </div>

          <p className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mt-2">
            Document has {loadedFiles[0]?.pageCount} pages.
          </p>
        </div>
         )}
          {tool === 'numbers' && (
            <div>
              <p className="text-sm font-medium mb-3">
                Page numbering options
              </p>

              <label className="text-xs text-[#6B6B67] dark:text-[#A8A89F] block mb-1">
                Start from
              </label>

              <input
                type="number"
                min={1}
                value={pageNumberStart}
                onChange={event =>
                  setPageNumberStart(Number(event.target.value))
                }
                className="input-field mb-3"
              />

              <label className="text-xs text-[#6B6B67] dark:text-[#A8A89F] block mb-1">
                Position
              </label>

              <select
                value={pageNumberPosition}
                onChange={event =>
                  setPageNumberPosition(event.target.value as any)
                }
                className="input-field"
              >
                <option value="bottom-center">Bottom center</option>
                <option value="bottom-right">Bottom right</option>
                <option value="top-right">Top right</option>
              </select>

              <div className="mt-4 bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                Adds page numbers to every PDF page.
              </div>
            </div>
          )}
            {tool === 'split' && (
              <div>
                <p className="text-sm font-medium mb-3">Page range to extract</p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mb-1 block">
                      From page
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={loadedFiles[0]?.pageCount}
                      value={splitRange.start}
                      onChange={event =>
                        setSplitRange(range => ({
                          ...range,
                          start: Number(event.target.value),
                        }))
                      }
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mb-1 block">
                      To page
                    </label>
                    <input
                      type="number"
                      min={splitRange.start}
                      max={loadedFiles[0]?.pageCount}
                      value={splitRange.end}
                      onChange={event =>
                        setSplitRange(range => ({
                          ...range,
                          end: Number(event.target.value),
                        }))
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <p className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mt-2">
                  Document has {loadedFiles[0]?.pageCount} pages total
                </p>
              </div>
            )}

            {tool === 'convert' && (
              <div>
                <p className="text-sm font-medium mb-3">Convert to format</p>

                <div className="grid grid-cols-3 gap-2">
                  {['jpg', 'png', 'pdf','docx'].map(format => (
                    <button
                      key={format}
                      onClick={() => setConvertFormat(format)}
                      className={`py-2 rounded-lg border text-sm font-medium uppercase transition-all ${
                        convertFormat === format
                          ? 'border-primary bg-primary-light text-primary-dark'
                          : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F] hover:border-black/20'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>

                <div className="mt-4 bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                  {convertFormat === 'pdf'
                    ? 'Convert a JPG or PNG image into a PDF in your browser.'
                    : 'Convert this PDF into images or into a docx file.'}
                </div>
              </div>
            )}

            {tool === 'protect' && (
              <div>
                <p className="text-sm font-medium mb-3">Set a password</p>

                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    placeholder="Enter password..."
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    className="input-field pr-10"
                  />
                  <button
                    onClick={() => setShowPw(value => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6B67] dark:text-[#A8A89F]"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                <div className="flex items-start gap-2 mt-3 bg-warn rounded-xl p-3 text-xs text-[#7A5500]">
                  <Lock size={13} className="mt-0.5 flex-shrink-0" />
                  <span>Password encryption requires the Spring backend.</span>
                </div>
              </div>
            )}

            {tool === 'ocr' && (
              <div className="bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                <strong>AI-powered OCR</strong> — Extracts text from scanned documents and images inside PDFs.
                OCR may take 5–30 seconds depending on document size.
              </div>
            )}

            {tool === 'merge' && loadedFiles.length >= 2 && (
              <div className="bg-primary-light rounded-xl p-3 text-xs text-primary-dark">
                Ready to merge <strong>{loadedFiles.length} PDFs</strong> in the order shown above. All processing happens in your browser.
              </div>
            )}
          </motion.div>
        )}

        {loadedFiles.length > 0 && !done && (
          <button
            onClick={handleProcess}
            disabled={isProcessing || (tool === 'merge' && loadedFiles.length < 2)}
            className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2 rounded-xl disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                {meta.emoji} {meta.title}
              </>
            )}
          </button>
        )}

        {tool === 'ocr' && ocrResult && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5"
          >
            <div className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Extracted text</p>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(ocrResult)
                    addToast('success', 'Copied!')
                  }}
                  className="text-xs text-primary hover:underline"
                >
                  Copy
                </button>
              </div>

              <pre className="text-xs text-[#6B6B67] dark:text-[#A8A89F] font-mono whitespace-pre-wrap leading-relaxed bg-bg dark:bg-[#0F0F0E] rounded-xl p-3 border border-black/10 dark:border-white/10">
                {ocrResult}
              </pre>
            </div>
          </motion.div>
        )}

        {done && tool !== 'ocr' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-5 bg-primary-light border border-primary-mid rounded-2xl p-6 text-center"
          >
            <div className="text-3xl mb-3">✅</div>
            <h3 className="font-display text-lg font-semibold text-primary-dark mb-1">
              Done!
            </h3>
            <p className="text-sm text-primary-dark/70 mb-4">
              Your file has been processed successfully.
            </p>

            <div className="flex gap-2 justify-center">
              <button
                onClick={() => {
                  setUploadedFiles([])
                  setDone(false)
                  setOcrResult('')
                }}
                className="btn-ghost px-5 py-2 text-sm"
              >
                Process another
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex items-center gap-1.5 px-5 py-2 text-sm"
              >
                <Download size={14} />
                Go to dashboard
              </button>
            </div>
          </motion.div>
        )}

        <div className="mt-10 border border-dashed border-black/15 rounded-2xl p-5 text-center">
          <p className="text-[11px] font-mono text-[#A8A89F] mb-1">
            [ Advertisement ]
          </p>
          <p className="text-xs text-[#A8A89F]">
            Replace with Google AdSense — <code className="bg-bg dark:bg-[#0F0F0E] px-1 rounded">300×250</code>
          </p>
        </div>
      </div>
    </div>
  )
}
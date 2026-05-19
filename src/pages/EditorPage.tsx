import {
  useState, useEffect, useRef,
  PointerEvent as RPointerEvent
} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import * as pdfjsLib from 'pdfjs-dist'
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib'
import {
  Download, ZoomIn, ZoomOut, ChevronLeft, ChevronRight,
  Undo, Redo, Save, Layers, Scissors, Archive,
  RefreshCw, ScanText, Lock, PenTool, Type,
  Highlighter, Square, MessageSquare, MousePointer,
  Trash2, Image as ImageIcon, RotateCw, AlignLeft, Droplets
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import SignaturePad from '@/components/editor/SignaturePad'
import { usePdflyStore } from '@/store/usePdflyStore'
import { formatBytes } from '@/lib/pdfUtils'
import { Helmet } from 'react-helmet-async'

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

type ToolId = 'select'|'text'|'annotate'|'highlight'|'draw'|'shapes'|'signature'|'image'|'eraser'
type ShapeType = 'rect'|'ellipse'|'arrow'|'line'

interface BaseAnn {
  id: string
  page: number
  x: number
  y: number
  w: number
  h: number
}

interface TextAnn extends BaseAnn {
  kind: 'text'
  content: string
  fontSize: number
  color: string
  bold: boolean
  italic: boolean
}

interface NoteAnn extends BaseAnn {
  kind: 'note'
  content: string
}

interface HlAnn extends BaseAnn {
  kind: 'highlight'
  color: string
}

interface ShapeAnn extends BaseAnn {
  kind: 'shape'
  shape: ShapeType
  strokeColor: string
  fillColor: string
  strokeWidth: number
}

interface DrawAnn extends BaseAnn {
  kind: 'draw'
  points: { x: number; y: number }[]
  color: string
  strokeW: number
}

interface ImageAnn extends BaseAnn {
  kind: 'image'
  src: string
}

interface SignatureAnn extends BaseAnn {
  kind: 'signature'
  src: string
}

type Ann = TextAnn | NoteAnn | HlAnn | ShapeAnn | DrawAnn | ImageAnn | SignatureAnn

type ToolDef = { id: ToolId; icon: React.ReactNode; label: string; badge?: string; ai?: boolean }

const LEFT_TOOLS: ToolDef[] = [
  { id: 'select', icon: <MousePointer size={13} />, label: 'Select & Move' },
  { id: 'text', icon: <Type size={13} />, label: 'Add Text' },
  { id: 'annotate', icon: <MessageSquare size={13} />, label: 'Sticky Note' },
  { id: 'highlight', icon: <Highlighter size={13} />, label: 'Highlight' },
  { id: 'draw', icon: <PenTool size={13} />, label: 'Draw' },
  { id: 'shapes', icon: <Square size={13} />, label: 'Shapes' },
  { id: 'signature', icon: <AlignLeft size={13} />, label: 'Signature', badge: 'New' },
  { id: 'image', icon: <ImageIcon size={13} />, label: 'Image' },
  { id: 'eraser', icon: <Trash2 size={13} />, label: 'Eraser' },
]

const OPERATIONS = [
  { id: 'compress', icon: <Archive size={13} />, label: 'Compress', route: '/compress-pdf' },
  { id: 'merge', icon: <Layers size={13} />, label: 'Merge', route: '/merge-pdf' },
  { id: 'split', icon: <Scissors size={13} />, label: 'Split', route: '/split-pdf' },
  { id: 'convert', icon: <RefreshCw size={13} />, label: 'Convert', route: '/convert-pdf' },
  { id: 'ocr', icon: <ScanText size={13} />, label: 'OCR', route: '/ocr-pdf', ai: true },
  { id: 'protect', icon: <Lock size={13} />, label: 'Protect', route: '/protect-pdf' },
  { id: 'rotate', icon: <RotateCw size={13} />, label: 'Rotate', route: '/rotate-pdf' },
  {id:'watermark', icon:<Droplets size={13}/>, label:'Watermark', route:'/watermark-pdf'},
]

const HL_COLORS = [
  'rgba(255,235,59,0.5)',
  'rgba(129,236,236,0.5)',
  'rgba(253,121,168,0.5)',
  'rgba(0,184,148,0.4)',
]

const PEN_COLORS = ['#1A1A18', '#1D9E75', '#E24B4A', '#185FA5', '#FAC775', '#6c5ce7']
const HANDLE_SIZE = 8

function uid() {
  return crypto.randomUUID()
}

export default function EditorPage() {
  const { fileId } = useParams()
  const navigate = useNavigate()
  const { files, addToast } = usePdflyStore()
  const file = files.find(f => f.id === fileId)

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1.0)
  const [pdfLoading, setPdfLoading] = useState(true)
  const [pdfSize, setPdfSize] = useState({ w: 595, h: 842 })
  const [pageRotations, setPageRotations] = useState<Record<number, number>>({})

  const pdfRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const suppressClickClearRef = useRef(false)

  const [anns, setAnns] = useState<Ann[]>([])
  const [hist, setHist] = useState<Ann[][]>([[]])
  const [histIdx, setHistIdx] = useState(0)
  const [sel, setSel] = useState<string | null>(null)

  const [tool, setTool] = useState<ToolId>('select')
  const [showSigPad, setShowSigPad] = useState(false)
  const [rightTab, setRightTab] = useState<'props' | 'compress' | 'meta'>('props')
  const [editingId, setEditingId] = useState<string | null>(null)

  const [tSize, setTSize] = useState(16)
  const [tColor, setTColor] = useState('#1A1A18')
  const [tBold, setTBold] = useState(false)
  const [tItal, setTItal] = useState(false)

  const [hlColor, setHlColor] = useState(HL_COLORS[0])

  const [shapeKind, setShapeKind] = useState<ShapeType>('rect')
  const [shapeStroke, setShapeStroke] = useState('#1A1A18')
  const [shapeFill, setShapeFill] = useState('transparent')
  const [shapeW, setShapeW] = useState(2)

  const [drawColor, setDrawColor] = useState('#1A1A18')
  const [drawWidth, setDrawWidth] = useState(3)

  const dragRef = useRef<{
    type: 'move' | 'resize' | 'draw' | 'newshape'
    annId?: string
    handle?: string
    startX: number
    startY: number
    origX?: number
    origY?: number
    origW?: number
    origH?: number
    points?: { x: number; y: number }[]
    shapeStart?: { x: number; y: number }
    moved?: boolean
  } | null>(null)

  useEffect(() => {
    if (!file?.url) {
      navigate('/dashboard')
      return
    }

    setPdfLoading(true)
    pdfjsLib.getDocument(file.url).promise
      .then(doc => {
        setPdfDoc(doc)
        setNumPages(doc.numPages)
        setPdfLoading(false)
      })
      .catch(() => {
        addToast('error', 'Could not load PDF.')
        navigate('/dashboard')
      })
  }, [file?.url, navigate, addToast])

  useEffect(() => {
    if (!pdfDoc || !pdfRef.current) return

    let cancelled = false

    ;(async () => {
      const page = await pdfDoc.getPage(currentPage)
      const rotation = pageRotations[currentPage] ?? 0
      const viewport = page.getViewport({ scale: zoom, rotation })
      const canvas = pdfRef.current!
      const ctx = canvas.getContext('2d')!

      canvas.width = viewport.width
      canvas.height = viewport.height
      setPdfSize({ w: viewport.width / zoom, h: viewport.height / zoom })

      if (cancelled) return
      await page.render({ canvasContext: ctx, viewport }).promise
    })()

    return () => {
      cancelled = true
    }
  }, [pdfDoc, currentPage, zoom, pageRotations])

  function push(next: Ann[]) {
    const h = [...hist.slice(0, histIdx + 1), next]
    setHist(h)
    setHistIdx(h.length - 1)
    setAnns(next)
  }

  function undo() {
    if (histIdx > 0) {
      const i = histIdx - 1
      setHistIdx(i)
      setAnns(hist[i])
    }
  }

  function redo() {
    if (histIdx < hist.length - 1) {
      const i = histIdx + 1
      setHistIdx(i)
      setAnns(hist[i])
    }
  }

  const handleRotate = (direction: 'left' | 'right') => {
    setPageRotations(prev => {
      const current = prev[currentPage] ?? 0
      const next = direction === 'right' ? (current + 90) % 360 : (current + 270) % 360
      return { ...prev, [currentPage]: next }
    })

    setSel(null)
    setEditingId(null)
    addToast('success', `Page ${currentPage} rotated ${direction}.`)
  }

  function cssColorToPdfColor(color: string) {
    const normalized = color.trim()

    if (normalized.startsWith('#')) {
      const hex = normalized.replace('#', '')
      const fullHex = hex.length === 3
        ? hex.split('').map(ch => ch + ch).join('')
        : hex

      const value = Number.parseInt(fullHex, 16)

      if (!Number.isNaN(value)) {
        return rgb(
          ((value >> 16) & 255) / 255,
          ((value >> 8) & 255) / 255,
          (value & 255) / 255
        )
      }
    }

    const rgba = normalized.match(/rgba?\(([^)]+)\)/i)

    if (rgba) {
      const [r = 0, g = 0, b = 0] = rgba[1]
        .split(',')
        .map(part => Number.parseFloat(part.trim()))

      return rgb(
        Math.max(0, Math.min(255, r)) / 255,
        Math.max(0, Math.min(255, g)) / 255,
        Math.max(0, Math.min(255, b)) / 255
      )
    }

    return rgb(0, 0, 0)
  }

  function cssOpacity(color: string, fallback = 1) {
    const rgba = color.trim().match(/rgba\(([^)]+)\)/i)

    if (!rgba) {
      return fallback
    }

    const parts = rgba[1].split(',').map(part => Number.parseFloat(part.trim()))
    const alpha = parts[3]

    if (Number.isNaN(alpha)) {
      return fallback
    }

    return Math.max(0, Math.min(1, alpha))
  }

  function dataUrlToBytes(dataUrl: string) {
    const base64 = dataUrl.split(',')[1] || ''
    const binary = window.atob(base64)
    const bytes = new Uint8Array(binary.length)

    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i)
    }

    return bytes
  }

  function downloadPdfBytes(bytes: Uint8Array, name: string) {
    const blob = new Blob([bytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')

    a.href = url
    a.download = name
    a.click()

    URL.revokeObjectURL(url)
  }

  function wrapText(text: string, maxChars: number) {
    const words = text.split(/\s+/)
    const lines: string[] = []
    let current = ''

    for (const word of words) {
      const next = current ? `${current} ${word}` : word

      if (next.length > maxChars && current) {
        lines.push(current)
        current = word
      } else {
        current = next
      }
    }

    if (current) {
      lines.push(current)
    }

    return lines.length ? lines : ['']
  }

  async function handleDownloadEditedPdf() {
    if (!file?.url) {
      addToast('error', 'Missing PDF file.')
      return
    }

    try {
      const originalBytes = await fetch(file.url).then(response => response.arrayBuffer())
      const outputDoc = await PDFDocument.load(originalBytes)
      const normalFont = await outputDoc.embedFont(StandardFonts.Helvetica)
      const boldFont = await outputDoc.embedFont(StandardFonts.HelveticaBold)
      const italicFont = await outputDoc.embedFont(StandardFonts.HelveticaOblique)

      for (const ann of anns) {
        const page = outputDoc.getPage(ann.page - 1)

        if (!page) {
          continue
        }

        const { width: pageWidth, height: pageHeight } = page.getSize()
        const scaleX = pageWidth / pdfSize.w
        const scaleY = pageHeight / pdfSize.h

        const x = ann.x * scaleX
        const y = pageHeight - ((ann.y + ann.h) * scaleY)
        const w = ann.w * scaleX
        const h = ann.h * scaleY

        if (ann.kind === 'highlight') {
          page.drawRectangle({
            x,
            y,
            width: w,
            height: h,
            color: cssColorToPdfColor(ann.color),
            opacity: cssOpacity(ann.color, 0.45),
            borderOpacity: 0,
          })
        }

        if (ann.kind === 'text') {
          const font = ann.bold ? boldFont : ann.italic ? italicFont : normalFont
          const fontSize = ann.fontSize * scaleY
          const lines = ann.content.split(/\r?\n/).flatMap(line =>
            wrapText(line, Math.max(8, Math.floor(ann.w / Math.max(ann.fontSize * 0.55, 1))))
          )

          lines.forEach((line, index) => {
            page.drawText(line, {
              x: x + 2,
              y: y + h - fontSize - 2 - index * fontSize * 1.25,
              size: fontSize,
              font,
              color: cssColorToPdfColor(ann.color),
            })
          })
        }

        if (ann.kind === 'note') {
          page.drawRectangle({
            x,
            y,
            width: w,
            height: h,
            color: rgb(0.98, 0.93, 0.75),
            borderColor: rgb(0.98, 0.78, 0.45),
            borderWidth: 1,
          })

          page.drawText('Note', {
            x: x + 6,
            y: y + h - 16,
            size: 10 * scaleY,
            font: boldFont,
            color: rgb(0.48, 0.33, 0),
          })

          wrapText(ann.content, Math.max(10, Math.floor(ann.w / 6))).forEach((line, index) => {
            page.drawText(line, {
              x: x + 6,
              y: y + h - 32 - index * 13,
              size: 10 * scaleY,
              font: normalFont,
              color: rgb(0.48, 0.33, 0),
            })
          })
        }

        if (ann.kind === 'shape') {
          const strokeColor = cssColorToPdfColor(ann.strokeColor)
          const borderWidth = ann.strokeWidth * ((scaleX + scaleY) / 2)

          if (ann.shape === 'rect') {
            page.drawRectangle({
              x,
              y,
              width: w,
              height: h,
              borderColor: strokeColor,
              borderWidth,
              color: ann.fillColor === 'transparent' ? undefined : cssColorToPdfColor(ann.fillColor),
            })
          }

          if (ann.shape === 'ellipse') {
            page.drawEllipse({
              x: x + w / 2,
              y: y + h / 2,
              xScale: w / 2,
              yScale: h / 2,
              borderColor: strokeColor,
              borderWidth,
              color: ann.fillColor === 'transparent' ? undefined : cssColorToPdfColor(ann.fillColor),
            })
          }

          if (ann.shape === 'line' || ann.shape === 'arrow') {
            const start = { x, y: y + h }
            const end = { x: x + w, y }

            page.drawLine({
              start,
              end,
              thickness: borderWidth,
              color: strokeColor,
            })

            if (ann.shape === 'arrow') {
              const angle = Math.atan2(end.y - start.y, end.x - start.x)
              const arrowLength = 14 * ((scaleX + scaleY) / 2)
              const left = {
                x: end.x - arrowLength * Math.cos(angle - 0.5),
                y: end.y - arrowLength * Math.sin(angle - 0.5),
              }
              const right = {
                x: end.x - arrowLength * Math.cos(angle + 0.5),
                y: end.y - arrowLength * Math.sin(angle + 0.5),
              }

              page.drawLine({ start: end, end: left, thickness: borderWidth, color: strokeColor })
              page.drawLine({ start: end, end: right, thickness: borderWidth, color: strokeColor })
            }
          }
        }

        if (ann.kind === 'draw') {
          for (let i = 1; i < ann.points.length; i += 1) {
            const prev = ann.points[i - 1]
            const curr = ann.points[i]

            page.drawLine({
              start: {
                x: prev.x * scaleX,
                y: pageHeight - prev.y * scaleY,
              },
              end: {
                x: curr.x * scaleX,
                y: pageHeight - curr.y * scaleY,
              },
              thickness: ann.strokeW * ((scaleX + scaleY) / 2),
              color: cssColorToPdfColor(ann.color),
            })
          }
        }

        if (ann.kind === 'image' || ann.kind === 'signature') {
          const imageBytes = dataUrlToBytes(ann.src)
          const image = ann.src.includes('image/png')
            ? await outputDoc.embedPng(imageBytes)
            : await outputDoc.embedJpg(imageBytes)

          page.drawImage(image, {
            x,
            y,
            width: w,
            height: h,
          })
        }
      }

      const editedBytes = await outputDoc.save()
      downloadPdfBytes(editedBytes, `edited_${file.name}`)
      addToast('success', 'Edited PDF downloaded!')
    } catch (error) {
      console.error(error)
      addToast('error', 'Could not export edited PDF.')
    }
  }

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null
      const tag = active?.tagName
      const editable = active?.isContentEditable

      if (tag === 'INPUT' || tag === 'TEXTAREA' || editable) return

      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault()
        undo()
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault()
        redo()
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        addToast('success', 'Saved!')
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && sel) {
        push(anns.filter(a => a.id !== sel))
        setSel(null)
      }

      if (e.key === 'Escape') {
        setSel(null)
        setEditingId(null)
      }
    }

    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [sel, anns, histIdx, hist, addToast])

  function toCanvas(e: { clientX: number; clientY: number }): { x: number; y: number } {
    const canvas = pdfRef.current!
    const rect = canvas.getBoundingClientRect()

    return {
      x: (e.clientX - rect.left) / zoom,
      y: (e.clientY - rect.top) / zoom,
    }
  }

  function hitTest(cx: number, cy: number): Ann | undefined {
    return [...anns].reverse().find(a => {
      if (a.page !== currentPage) return false
      return cx >= a.x && cx <= a.x + a.w && cy >= a.y && cy <= a.y + a.h
    })
  }

  function handleHit(a: Ann, cx: number, cy: number): string | null {
    const hs = HANDLE_SIZE / zoom
    const handles: { id: string; x: number; y: number }[] = [
      { id: 'nw', x: a.x, y: a.y },
      { id: 'ne', x: a.x + a.w, y: a.y },
      { id: 'sw', x: a.x, y: a.y + a.h },
      { id: 'se', x: a.x + a.w, y: a.y + a.h },
      { id: 'n', x: a.x + a.w / 2, y: a.y },
      { id: 's', x: a.x + a.w / 2, y: a.y + a.h },
      { id: 'e', x: a.x + a.w, y: a.y + a.h / 2 },
      { id: 'w', x: a.x, y: a.y + a.h / 2 },
    ]

    const found = handles.find(h => Math.abs(cx - h.x) < hs && Math.abs(cy - h.y) < hs)
    return found?.id ?? null
  }

  function startMove(a: Ann, e: RPointerEvent<HTMLElement>) {
    if (tool !== 'select') return

    e.stopPropagation()
    overlayRef.current?.setPointerCapture(e.pointerId)

    const { x, y } = toCanvas(e)

    setSel(a.id)
    setEditingId(null)

    dragRef.current = {
      type: 'move',
      annId: a.id,
      startX: x,
      startY: y,
      origX: a.x,
      origY: a.y,
      origW: a.w,
      origH: a.h,
      moved: false,
    }
  }

  function onPointerDown(e: RPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)

    const { x: cx, y: cy } = toCanvas(e)

    if (tool === 'eraser') {
      const hit = hitTest(cx, cy)
      if (hit) {
        push(anns.filter(a => a.id !== hit.id))
        setSel(null)
      }
      return
    }

    if (tool === 'select') {
      if (sel) {
        const selAnn = anns.find(a => a.id === sel)
        if (selAnn) {
          const handle = handleHit(selAnn, cx, cy)
          if (handle) {
            dragRef.current = {
              type: 'resize',
              annId: sel,
              handle,
              startX: cx,
              startY: cy,
              origX: selAnn.x,
              origY: selAnn.y,
              origW: selAnn.w,
              origH: selAnn.h,
              moved: false,
            }
            return
          }
        }
      }

      const hit = hitTest(cx, cy)
      if (hit) {
        setSel(hit.id)
        setEditingId(null)
        dragRef.current = {
          type: 'move',
          annId: hit.id,
          startX: cx,
          startY: cy,
          origX: hit.x,
          origY: hit.y,
          origW: hit.w,
          origH: hit.h,
          moved: false,
        }
      } else {
        setSel(null)
        setEditingId(null)
      }
      return
    }

    if (tool === 'draw') {
      dragRef.current = { type: 'draw', startX: cx, startY: cy, points: [{ x: cx, y: cy }], moved: false }
      return
    }

    if (tool === 'highlight' || tool === 'shapes') {
      dragRef.current = { type: 'newshape', startX: cx, startY: cy, shapeStart: { x: cx, y: cy }, moved: false }
      return
    }

    if (tool === 'text') {
      const a: TextAnn = {
        id: uid(),
        kind: 'text',
        page: currentPage,
        x: cx,
        y: cy,
        w: 160,
        h: tSize * 2,
        content: 'Click to edit',
        fontSize: tSize,
        color: tColor,
        bold: tBold,
        italic: tItal,
      }

      suppressClickClearRef.current = true

      push([...anns, a])
      setSel(a.id)
      setEditingId(a.id)
      setTool('select')
      return
    }

    if (tool === 'annotate') {
      const a: NoteAnn = {
        id: uid(),
        kind: 'note',
        page: currentPage,
        x: cx,
        y: cy,
        w: 160,
        h: 90,
        content: 'Note...',
      }
      push([...anns, a])
      setSel(a.id)
      setTool('select')
    }

    if (tool === 'image') {
      const inp = document.createElement('input')
      inp.type = 'file'
      inp.accept = 'image/*'

      inp.onchange = () => {
        const f = inp.files?.[0]
        if (!f) return

        const r = new FileReader()
        r.onload = () => {
          const img = new Image()
          img.src = r.result as string
          img.onload = () => {
            const aspect = img.width / img.height
            const iw = Math.min(200, pdfSize.w * 0.35)
            const ih = iw / aspect
            const a: ImageAnn = {
              id: uid(),
              kind: 'image',
              page: currentPage,
              x: cx,
              y: cy,
              w: iw,
              h: ih,
              src: r.result as string,
            }
            push([...anns, a])
            setSel(a.id)
            setTool('select')
          }
        }
        r.readAsDataURL(f)
      }

      inp.click()
    }
  }

  function onPointerMove(e: RPointerEvent<HTMLDivElement>) {
    const d = dragRef.current
    if (!d) return

    const { x: cx, y: cy } = toCanvas(e)
    const dx = cx - d.startX
    const dy = cy - d.startY

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      dragRef.current = { ...d, moved: true }
    }

    if (d.type === 'move' && d.annId) {
      setAnns(prev => prev.map(a => a.id === d.annId
        ? {
            ...a,
            x: Math.max(0, (d.origX ?? 0) + dx),
            y: Math.max(0, (d.origY ?? 0) + dy),
          }
        : a
      ))
      return
    }

    if (d.type === 'resize' && d.annId && d.handle) {
      setAnns(prev => prev.map(a => {
        if (a.id !== d.annId) return a

        let { x, y, w, h } = {
          x: d.origX ?? a.x,
          y: d.origY ?? a.y,
          w: d.origW ?? a.w,
          h: d.origH ?? a.h,
        }

        const handle = d.handle!

        if (handle.includes('e')) w = Math.max(20, (d.origW ?? 20) + dx)
        if (handle.includes('s')) h = Math.max(20, (d.origH ?? 20) + dy)
        if (handle.includes('w')) {
          x = (d.origX ?? 0) + dx
          w = Math.max(20, (d.origW ?? 20) - dx)
        }
        if (handle.includes('n')) {
          y = (d.origY ?? 0) + dy
          h = Math.max(20, (d.origH ?? 20) - dy)
        }

        return { ...a, x, y, w, h }
      }))
      return
    }

    if (d.type === 'draw' && d.points) {
      d.points.push({ x: cx, y: cy })
      dragRef.current = { ...d, points: [...d.points] }
    }

    if (d.type === 'newshape' && d.shapeStart) {
      const sx = Math.min(d.shapeStart.x, cx)
      const sy = Math.min(d.shapeStart.y, cy)
      const sw = Math.abs(cx - d.shapeStart.x)
      const sh = Math.abs(cy - d.shapeStart.y)
      dragRef.current = { ...d, origX: sx, origY: sy, origW: sw, origH: sh }
    }

    if (d.type === 'draw' || d.type === 'newshape') {
      setAnns(a => [...a])
    }
  }

  function onPointerUp() {
    const d = dragRef.current
    if (!d) return

    const wasMoved = !!d.moved
    dragRef.current = null

    if (wasMoved) {
      suppressClickClearRef.current = true
    }

    if (d.type === 'move' || d.type === 'resize') {
      push([...anns])
      return
    }

    if (d.type === 'draw' && d.points && d.points.length > 1) {
      const xs = d.points.map(p => p.x)
      const ys = d.points.map(p => p.y)
      const mx = Math.min(...xs)
      const my = Math.min(...ys)
      const mxr = Math.max(...xs)
      const myr = Math.max(...ys)

      const a: DrawAnn = {
        id: uid(),
        kind: 'draw',
        page: currentPage,
        x: mx,
        y: my,
        w: mxr - mx || 1,
        h: myr - my || 1,
        points: d.points,
        color: drawColor,
        strokeW: drawWidth,
      }

      push([...anns, a])
      setSel(a.id)
      setTool('select')
      return
    }

    if (d.type === 'newshape' && (d.origW ?? 0) > 5 && (d.origH ?? 0) > 5) {
      const sx = d.origX ?? 0
      const sy = d.origY ?? 0
      const sw = d.origW ?? 20
      const sh = d.origH ?? 20

      if (tool === 'highlight') {
        const a: HlAnn = {
          id: uid(),
          kind: 'highlight',
          page: currentPage,
          x: sx,
          y: sy,
          w: sw,
          h: sh,
          color: hlColor,
        }
        push([...anns, a])
        setSel(a.id)
      } else {
        const a: ShapeAnn = {
          id: uid(),
          kind: 'shape',
          page: currentPage,
          x: sx,
          y: sy,
          w: sw,
          h: sh,
          shape: shapeKind,
          strokeColor: shapeStroke,
          fillColor: shapeFill,
          strokeWidth: shapeW,
        }
        push([...anns, a])
        setSel(a.id)
      }

      setTool('select')
    }
  }

  function renderAnn(a: Ann) {
    const isSelected = sel === a.id
    const isEditing = editingId === a.id
    const zx = a.x * zoom
    const zy = a.y * zoom
    const zw = a.w * zoom
    const zh = a.h * zoom

    const baseStyle: React.CSSProperties = {
      position: 'absolute',
      left: zx,
      top: zy,
      width: zw,
      height: zh,
      cursor: tool === 'select' ? (isSelected ? 'move' : 'pointer') : tool === 'eraser' ? 'cell' : 'crosshair',
      userSelect: isEditing ? 'text' : 'none',
      boxSizing: 'border-box',
      pointerEvents: 'auto',
      zIndex: isSelected ? 20 : 10,
    }

    let content: React.ReactNode = null

    if (a.kind === 'highlight') {
      content = (
        <div
          style={{ ...baseStyle, background: a.color, border: isSelected ? '1.5px dashed #1D9E75' : 'none' }}
          onPointerDown={tool === 'select' ? e => startMove(a, e) : undefined}
        />
      )
    }

    if (a.kind === 'shape') {
      const sw = a.strokeWidth
      const svgStyle: React.CSSProperties = {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        overflow: 'visible',
        pointerEvents: 'none',
      }

      let shape: React.ReactNode = null

      if (a.shape === 'rect') {
        shape = <rect x={sw / 2} y={sw / 2} width={Math.max(0, zw - sw)} height={Math.max(0, zh - sw)} stroke={a.strokeColor} strokeWidth={sw} fill={a.fillColor === 'transparent' ? 'none' : a.fillColor} />
      }

      if (a.shape === 'ellipse') {
        shape = <ellipse cx={zw / 2} cy={zh / 2} rx={Math.max(0, zw / 2 - sw / 2)} ry={Math.max(0, zh / 2 - sw / 2)} stroke={a.strokeColor} strokeWidth={sw} fill={a.fillColor === 'transparent' ? 'none' : a.fillColor} />
      }

      if (a.shape === 'line') {
        shape = <line x1={0} y1={0} x2={zw} y2={zh} stroke={a.strokeColor} strokeWidth={sw} />
      }

      if (a.shape === 'arrow') {
        const ang = Math.atan2(zh, zw)
        const len = 14
        shape = (
          <>
            <line x1={0} y1={0} x2={zw} y2={zh} stroke={a.strokeColor} strokeWidth={sw} />
            <polygon points={`${zw},${zh} ${zw - len * Math.cos(ang - 0.5)},${zh - len * Math.sin(ang - 0.5)} ${zw - len * Math.cos(ang + 0.5)},${zh - len * Math.sin(ang + 0.5)}`} fill={a.strokeColor} />
          </>
        )
      }

      content = (
        <div
          style={{ ...baseStyle, border: isSelected ? '1.5px dashed #1D9E75' : 'none', background: 'transparent' }}
          onPointerDown={tool === 'select' ? e => startMove(a, e) : undefined}
        >
          <svg style={svgStyle}>{shape}</svg>
        </div>
      )
    }

    if (a.kind === 'draw') {
      const pathD = a.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${(p.x * zoom) - zx} ${(p.y * zoom) - zy}`).join(' ')
      const bw = a.strokeW + 4

      content = (
        <div style={{ ...baseStyle, border: isSelected ? '1px dashed #1D9E75' : 'none' }} onPointerDown={tool === 'select' ? e => startMove(a, e) : undefined}>
          <svg style={{ position: 'absolute', left: -bw, top: -bw, width: zw + bw * 2, height: zh + bw * 2, overflow: 'visible', pointerEvents: 'none' }}>
            <path d={pathD} stroke={a.color} strokeWidth={a.strokeW} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${bw},${bw})`} />
          </svg>
        </div>
      )
    }

    if (a.kind === 'text') {
      if (isEditing) {
        content = (
          <textarea
            autoFocus
            value={a.content}
            onFocus={() => {
              setSel(a.id)
              setEditingId(a.id)
            }}
            onChange={(e) => {
              const value = e.target.value
              setAnns(prev =>
                prev.map(x =>
                  x.id === a.id ? { ...x, content: value } : x
                )
              )
            }}
            onPointerDown={e => e.stopPropagation()}
            onMouseDown={e => e.stopPropagation()}
            onClick={e => e.stopPropagation()}
            onKeyDown={e => e.stopPropagation()}
            style={{
              ...baseStyle,
              fontSize: a.fontSize * zoom,
              color: a.color,
              fontWeight: a.bold ? 'bold' : 'normal',
              fontStyle: a.italic ? 'italic' : 'normal',
              fontFamily: 'DM Sans,sans-serif',
              outline: '1.5px dashed #1D9E75',
              background: 'rgba(255,255,255,0.95)',
              padding: 4,
              border: 'none',
              resize: 'none',
              overflow: 'hidden',
              cursor: 'text',
              zIndex: 999,
              pointerEvents: 'auto',
            }}
            onBlur={e => {
              const txt = e.currentTarget.value
              push(anns.map(x => x.id === a.id ? { ...x, content: txt } : x))
              setEditingId(null)
            }}
          />
        )
      } else {
        content = content = (
          <div
            style={{
              ...baseStyle,
              fontSize: a.fontSize * zoom,
              color: a.color,
              fontWeight: a.bold ? 'bold' : 'normal',
              fontStyle: a.italic ? 'italic' : 'normal',
              fontFamily: 'DM Sans,sans-serif',
              outline: isSelected ? '1.5px dashed #1D9E75' : 'none',
              background: isSelected ? 'rgba(255,255,255,0.85)' : 'transparent',
              padding: 2,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              overflow: 'hidden',
              minWidth: 30,
              minHeight: a.fontSize * zoom,
              cursor: 'text',
            }}
          onPointerDown={e => {
            e.stopPropagation()
            suppressClickClearRef.current = true
          }}

          onClick={e => {
            e.stopPropagation()
            suppressClickClearRef.current = true
            setSel(a.id)
            setEditingId(a.id)
          }}
          >
            {a.content}
          </div>
        )
      }
    }

    if (a.kind === 'note') {
      content = (
        <div
          style={{
            ...baseStyle,
            background: '#FAEEDA',
            border: isSelected ? '2px solid #1D9E75' : '1px solid #FAC775',
            borderRadius: 8,
            boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: 18,
              background: '#FAC775',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 6px',
              cursor: 'move',
              flexShrink: 0,
              fontSize: 9,
              color: '#7A5500',
              fontWeight: 600,
            }}
            onPointerDown={tool === 'select' ? e => startMove(a, e) : undefined}
          >
            ✏ Note
            <button
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7A5500', padding: 0, lineHeight: 1 }}
              onPointerDown={e => {
                e.stopPropagation()
                push(anns.filter(x => x.id !== a.id))
                setSel(null)
              }}
            >
              ×
            </button>
          </div>

          <textarea
            defaultValue={a.content}
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              padding: 6,
              fontSize: 11,
              color: '#7A5500',
              resize: 'none',
              outline: 'none',
              fontFamily: 'DM Sans,sans-serif',
              lineHeight: 1.5,
            }}
            onPointerDown={e => e.stopPropagation()}
            onBlur={e => push(anns.map(x => x.id === a.id ? { ...x, content: e.target.value } : x))}
          />
        </div>
      )
    }

    if (a.kind === 'image' || a.kind === 'signature') {
      content = (
        <div
          style={{ ...baseStyle, border: isSelected ? '1.5px dashed #1D9E75' : 'none', background: 'transparent' }}
          onPointerDown={tool === 'select' ? e => startMove(a, e) : undefined}
        >
          <img src={a.src} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none', display: 'block' }} draggable={false} />
        </div>
      )
    }

    const handles = isSelected && tool === 'select' && a.kind !== 'draw'
      ? ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'].map(h => {
          const isCorner = h.length === 2
          const hx = h.includes('e') ? zw : h.includes('w') ? 0 : zw / 2
          const hy = h.includes('s') ? zh : h.includes('n') ? 0 : zh / 2
          const cursorMap: Record<string, string> = {
            nw: 'nw-resize',
            n: 'n-resize',
            ne: 'ne-resize',
            w: 'w-resize',
            e: 'e-resize',
            sw: 'sw-resize',
            s: 's-resize',
            se: 'se-resize',
          }

          return (
            <div
              key={h}
              style={{
                position: 'absolute',
                left: zx + hx - HANDLE_SIZE / 2,
                top: zy + hy - HANDLE_SIZE / 2,
                width: HANDLE_SIZE,
                height: HANDLE_SIZE,
                background: isCorner ? '#1D9E75' : 'white',
                border: '1.5px solid #1D9E75',
                borderRadius: isCorner ? 2 : 99,
                cursor: cursorMap[h],
                zIndex: 40,
                pointerEvents: 'auto',
              }}
              onPointerDown={e => {
                e.stopPropagation()
                overlayRef.current?.setPointerCapture(e.pointerId)
                dragRef.current = {
                  type: 'resize',
                  annId: a.id,
                  handle: h,
                  startX: toCanvas(e).x,
                  startY: toCanvas(e).y,
                  origX: a.x,
                  origY: a.y,
                  origW: a.w,
                  origH: a.h,
                  moved: false,
                }
              }}
            />
          )
        })
      : null

    return <>{content}{handles}</>
  }

  function renderLivePreview() {
    const d = dragRef.current
    if (!d) return null

    if (d.type === 'draw' && d.points && d.points.length > 1) {
      const pathD = d.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x * zoom} ${p.y * zoom}`).join(' ')
      return (
        <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', width: '100%', height: '100%', overflow: 'visible', zIndex: 30 }}>
          <path d={pathD} stroke={drawColor} strokeWidth={drawWidth} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }

    if (d.type === 'newshape' && (d.origW ?? 0) > 2) {
      const rx = (d.origX ?? 0) * zoom
      const ry = (d.origY ?? 0) * zoom
      const rw = (d.origW ?? 0) * zoom
      const rh = (d.origH ?? 0) * zoom

      if (tool === 'highlight') {
        return <div style={{ position: 'absolute', left: rx, top: ry, width: rw, height: rh, background: hlColor, pointerEvents: 'none', zIndex: 30 }} />
      }

      return (
        <svg style={{ position: 'absolute', left: rx, top: ry, width: rw, height: rh, pointerEvents: 'none', zIndex: 30, overflow: 'visible' }}>
          {shapeKind === 'rect' && <rect x={shapeW / 2} y={shapeW / 2} width={Math.max(0, rw - shapeW)} height={Math.max(0, rh - shapeW)} stroke={shapeStroke} strokeWidth={shapeW} fill="none" strokeDasharray="5,4" />}
          {shapeKind === 'ellipse' && <ellipse cx={rw / 2} cy={rh / 2} rx={Math.max(0, rw / 2 - shapeW / 2)} ry={Math.max(0, rh / 2 - shapeW / 2)} stroke={shapeStroke} strokeWidth={shapeW} fill="none" strokeDasharray="5,4" />}
          {(shapeKind === 'line' || shapeKind === 'arrow') && <line x1={0} y1={0} x2={rw} y2={rh} stroke={shapeStroke} strokeWidth={shapeW} strokeDasharray="5,4" />}
        </svg>
      )
    }

    return null
  }

  const cursorFor: Record<ToolId, string> = {
    select: 'default',
    text: 'text',
    annotate: 'crosshair',
    highlight: 'crosshair',
    draw: 'crosshair',
    shapes: 'crosshair',
    signature: 'crosshair',
    image: 'crosshair',
    eraser: 'cell',
  }

  const pageAnns = anns.filter(a => a.page === currentPage)
  const selAnn = anns.find(a => a.id === sel)

  if (!file) return null

  return (
    <div className="bg-bg dark:bg-[#0F0F0E] h-screen flex flex-col overflow-hidden">
      <Helmet>
        <title>Edit PDF Document | PDFEditorly</title>

        <meta
          name="description"
          content="Edit your PDF document online with PDFEditorly."
        />

        <meta name="robots" content="noindex, nofollow" />

        <meta property="og:title" content="Edit PDF Document | PDFEditorly" />
        <meta
          property="og:description"
          content="Edit PDF files online with PDFEditorly."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <TopBar variant="app" />

      <div className="grid grid-cols-[220px_1fr_260px] flex-1 overflow-hidden mt-14">
        <aside className="border-r border-black/10 dark:border-white/10 bg-white dark:bg-[#171714] flex flex-col overflow-y-auto">
          <div className="p-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A8A89F] px-2 py-2">Editing tools</p>

            {LEFT_TOOLS.map(t => (
              <button
                key={t.id}
                onClick={() => {
                  setTool(t.id)
                  setSel(null)
                  setEditingId(null)
                  if (t.id === 'signature') setShowSigPad(true)
                }}
                className={`flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-[13px] transition-all mb-0.5 ${tool === t.id ? 'bg-primary-light text-primary-dark font-medium' : 'text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.04]'}`}
              >
                <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] ${tool === t.id ? 'bg-primary-mid' : 'bg-canvas dark:bg-[#111110]'}`}>{t.icon}</span>
                {t.label}
                {t.badge && <span className="ml-auto text-[9px] font-semibold bg-warn text-[#7A5500] px-1.5 py-0.5 rounded-full">{t.badge}</span>}
              </button>
            ))}

            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A8A89F] px-2 pt-4 pb-2">Operations</p>

            {OPERATIONS.map(op => (
              <button
                key={op.id}
                onClick={() => navigate(op.route)}
                className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-[13px] text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.04] transition-all mb-0.5"
              >
                <span className="w-6 h-6 rounded-md bg-canvas dark:bg-[#111110] flex items-center justify-center">{op.icon}</span>
                {op.label}
                {op.ai && <span className="ml-auto text-[9px] font-semibold bg-primary-light text-primary-dark px-1.5 py-0.5 rounded-full">AI</span>}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex flex-col bg-canvas dark:bg-[#111110] overflow-hidden">
          <div className="bg-white dark:bg-[#171714] border-b border-black/10 dark:border-white/10 px-3 py-1.5 flex items-center gap-1 flex-shrink-0 flex-wrap min-h-[44px]">
            <button onClick={undo} disabled={histIdx <= 0} title="Ctrl+Z" className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F] disabled:opacity-30">
              <Undo size={14} />
            </button>
            <button onClick={redo} disabled={histIdx >= hist.length - 1} title="Ctrl+Y" className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F] disabled:opacity-30">
              <Redo size={14} />
            </button>
            <button onClick={() => handleRotate('left')} title="Rotate current page left" className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F]">↶</button>
            <button onClick={() => handleRotate('right')} title="Rotate current page right" className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F]">↷</button>
            <div className="w-px h-5 bg-black/10 mx-0.5" />

            {tool === 'text' && (
              <>
                <input type="color" value={tColor} onChange={e => setTColor(e.target.value)} className="w-7 h-7 rounded border border-black/10 dark:border-white/10 p-0.5 cursor-pointer" title="Color" />
                <select value={tSize} onChange={e => setTSize(+e.target.value)} className="text-xs border border-black/10 dark:border-white/10 rounded px-1 py-1 bg-transparent">
                  {[10, 12, 14, 16, 18, 20, 24, 28, 32, 40].map(s => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => setTBold(b => !b)} className={`w-7 h-7 rounded font-bold text-xs flex items-center justify-center ${tBold ? 'bg-primary-light text-primary-dark' : 'text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.06]'}`}>B</button>
                <button onClick={() => setTItal(b => !b)} className={`w-7 h-7 rounded italic text-xs flex items-center justify-center ${tItal ? 'bg-primary-light text-primary-dark' : 'text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.06]'}`}>I</button>
                <div className="w-px h-5 bg-black/10 mx-0.5" />
              </>
            )}

            {tool === 'highlight' && (
              <>
                {HL_COLORS.map(c => (
                  <button key={c} onClick={() => setHlColor(c)} className={`w-6 h-6 rounded-full border-2 ${hlColor === c ? 'border-primary scale-110' : 'border-transparent'}`} style={{ background: c.replace(/[\d.]+\)$/, '1)') }} />
                ))}
                <div className="w-px h-5 bg-black/10 mx-0.5" />
              </>
            )}

            {tool === 'shapes' && (
              <>
                {(['rect', 'ellipse', 'line', 'arrow'] as ShapeType[]).map(s => (
                  <button key={s} onClick={() => setShapeKind(s)} className={`px-2 py-1 rounded text-[11px] capitalize ${shapeKind === s ? 'bg-primary-light text-primary-dark' : 'text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.06]'}`}>{s}</button>
                ))}
                <input type="color" value={shapeStroke} onChange={e => setShapeStroke(e.target.value)} className="w-7 h-7 rounded border border-black/10 dark:border-white/10 p-0.5 cursor-pointer" />
                <select value={shapeW} onChange={e => setShapeW(+e.target.value)} className="text-xs border border-black/10 dark:border-white/10 rounded px-1 py-1 bg-transparent">
                  {[1, 2, 3, 4, 6].map(w => <option key={w} value={w}>{w}px</option>)}
                </select>
                <div className="w-px h-5 bg-black/10 mx-0.5" />
              </>
            )}

            {tool === 'draw' && (
              <>
                <input type="color" value={drawColor} onChange={e => setDrawColor(e.target.value)} className="w-7 h-7 rounded border border-black/10 dark:border-white/10 p-0.5 cursor-pointer" />
                {[1, 2, 3, 5, 8].map(w => (
                  <button key={w} onClick={() => setDrawWidth(w)} className={`w-7 h-7 rounded flex items-center justify-center ${drawWidth === w ? 'bg-primary-light' : 'hover:bg-black/[0.06]'}`}>
                    <div className="rounded-full bg-[#1A1A18]" style={{ width: w + 3, height: w + 3 }} />
                  </button>
                ))}
                <div className="w-px h-5 bg-black/10 mx-0.5" />
              </>
            )}

            <button onClick={() => setZoom(z => Math.max(0.4, +(z - 0.1).toFixed(1)))} className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F]"><ZoomOut size={14} /></button>
            <span className="font-mono text-[11px] text-[#6B6B67] dark:text-[#A8A89F] w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(3, +(z + 0.1).toFixed(1)))} className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F]"><ZoomIn size={14} /></button>
            <div className="w-px h-5 bg-black/10 mx-0.5" />
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F] disabled:opacity-30"><ChevronLeft size={14} /></button>
            <span className="font-mono text-[11px] text-[#6B6B67] dark:text-[#A8A89F]">{currentPage}/{numPages}</span>
            <button onClick={() => setCurrentPage(p => Math.min(numPages, p + 1))} disabled={currentPage === numPages} className="p-1.5 rounded hover:bg-black/[0.06] text-[#6B6B67] dark:text-[#A8A89F] disabled:opacity-30"><ChevronRight size={14} /></button>

            <div className="ml-auto flex gap-1.5">
              <button onClick={handleDownloadEditedPdf} className="btn-ghost flex items-center gap-1 py-1.5 px-3 text-xs"><Save size={13} />Save</button>
              <button onClick={handleDownloadEditedPdf} className="btn-primary flex items-center gap-1.5 py-1.5 px-3 text-xs"><Download size={13} />Download</button>
            </div>
          </div>

          <div className="flex-1 overflow-auto flex flex-col items-center py-6 px-4 gap-4">
            {pdfLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  <p className="text-sm text-[#6B6B67] dark:text-[#A8A89F]">Loading PDF...</p>
                </div>
              </div>
            ) : (
              <>
                <div
                  ref={overlayRef}
                  className="relative shadow-pdf rounded-sm flex-shrink-0"
                  style={{
                    width: pdfRef.current?.width ?? 595,
                    height: pdfRef.current?.height ?? 842,
                    cursor: cursorFor[tool],
                  }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  onClick={() => {
                    if (suppressClickClearRef.current) {
                      suppressClickClearRef.current = false
                      return
                    }

                    if (tool === 'select' && !dragRef.current) {
                      setSel(null)
                      setEditingId(null)
                    }
                  }}
                >
                  <canvas ref={pdfRef} style={{ display: 'block', position: 'absolute', inset: 0 }} />

                  {pageAnns.map(a => (
                    <div key={a.id} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                      {renderAnn(a)}
                    </div>
                  ))}

                  {renderLivePreview()}
                </div>

                <div className="flex gap-2 pb-2 flex-shrink-0">
                  {Array.from({ length: numPages }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => setCurrentPage(p)} className={`flex-shrink-0 w-14 border-2 rounded bg-white dark:bg-[#171714] p-1 transition-all ${p === currentPage ? 'border-primary shadow-sm' : 'border-black/10 dark:border-white/10 hover:border-black/20'}`}>
                      <div className="aspect-[3/4] flex flex-col gap-1 justify-center">
                        <div className="h-1 bg-[#D0CEC4] rounded w-3/4 mx-auto" />
                        <div className="h-0.5 bg-[#E8E6DE] rounded" />
                        <div className="h-0.5 bg-[#E8E6DE] rounded w-4/5" />
                      </div>
                      <p className="text-[8px] text-center text-[#6B6B67] dark:text-[#A8A89F] mt-1 font-mono">{p}</p>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>

        <aside className="border-l border-black/10 dark:border-white/10 bg-white dark:bg-[#171714] flex flex-col overflow-y-auto">
          <div className="p-3">
            <div className="bg-primary-light rounded-xl px-3 py-2 mb-3 flex items-center gap-2 text-sm text-primary-dark font-medium">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
              {pdfLoading ? 'Loading...' : `${pageAnns.length} elements · pg ${currentPage}`}
            </div>

            <div className="bg-bg dark:bg-[#0F0F0E] rounded-xl p-3 mb-3 border border-black/10 dark:border-white/10">
              <p className="text-xs font-semibold truncate mb-1" title={file.name}>{file.name}</p>
              <div className="flex justify-between text-[11px] text-[#6B6B67] dark:text-[#A8A89F]">
                <span>{formatBytes(file.size)}</span>
                <span>{numPages} pages</span>
              </div>
            </div>

            <div className="flex gap-1 mb-3 bg-bg dark:bg-[#0F0F0E] rounded-lg p-0.5 border border-black/10 dark:border-white/10">
              {(['props', 'compress', 'meta'] as const).map(t => (
                <button key={t} onClick={() => setRightTab(t)} className={`flex-1 py-1 rounded-md text-[10px] font-medium transition-colors ${rightTab === t ? 'bg-white dark:bg-[#171714] text-[#1A1A18] shadow-sm' : 'text-[#6B6B67] dark:text-[#A8A89F]'}`}>
                  {t === 'props' ? 'Props' : t === 'compress' ? 'Size' : 'Info'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {rightTab === 'props' && (
                <motion.div key="props" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="space-y-3">
                  {selAnn && (
                    <div className="panel">
                      <div className="panel-head">
                        Selected: <span className="capitalize font-semibold">{selAnn.kind}</span>
                      </div>
                      <div className="panel-body">
                        {selAnn.kind === 'text' && (
                          <>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Size</label>
                                <input type="number" value={(selAnn as TextAnn).fontSize} onChange={e => push(anns.map(a => a.id === sel ? { ...a, fontSize: +e.target.value } : a))} className="input-field text-xs" />
                              </div>
                              <div>
                                <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Color</label>
                                <input type="color" value={(selAnn as TextAnn).color} onChange={e => push(anns.map(a => a.id === sel ? { ...a, color: e.target.value } : a))} className="input-field h-8 p-1 cursor-pointer" />
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => push(anns.map(a => a.id === sel ? { ...a, bold: !(a as TextAnn).bold } : a))} className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${(selAnn as TextAnn).bold ? 'border-primary bg-primary-light text-primary-dark' : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F]'}`}>Bold</button>
                              <button onClick={() => push(anns.map(a => a.id === sel ? { ...a, italic: !(a as TextAnn).italic } : a))} className={`flex-1 py-1.5 text-xs italic rounded-lg border ${(selAnn as TextAnn).italic ? 'border-primary bg-primary-light text-primary-dark' : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F]'}`}>Italic</button>
                            </div>
                            <button onClick={() => { setSel(sel); setEditingId(sel) }} className="w-full py-1.5 text-xs rounded-lg border border-primary bg-primary-light text-primary-dark">✎ Edit text content</button>
                          </>
                        )}

                        {selAnn.kind === 'highlight' && (
                          <>
                            <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1.5">Highlight color</label>
                            <div className="flex gap-1.5 flex-wrap">
                              {HL_COLORS.map(c => (
                                <button key={c} onClick={() => push(anns.map(a => a.id === sel ? { ...a, color: c } : a))} className={`w-6 h-6 rounded-full border-2 ${(selAnn as HlAnn).color === c ? 'border-primary scale-110' : 'border-transparent'}`} style={{ background: c.replace(/[\d.]+\)$/, '1)') }} />
                              ))}
                            </div>
                          </>
                        )}

                        {selAnn.kind === 'shape' && (
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Stroke</label>
                              <input type="color" value={(selAnn as ShapeAnn).strokeColor} onChange={e => push(anns.map(a => a.id === sel ? { ...a, strokeColor: e.target.value } : a))} className="input-field h-8 p-1 cursor-pointer" />
                            </div>
                            <div>
                              <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Width</label>
                              <input type="number" min={1} max={10} value={(selAnn as ShapeAnn).strokeWidth} onChange={e => push(anns.map(a => a.id === sel ? { ...a, strokeWidth: +e.target.value } : a))} className="input-field text-xs" />
                            </div>
                          </div>
                        )}

                        <div className="flex justify-between text-xs mt-1">
                          <span className="text-[#6B6B67] dark:text-[#A8A89F]">Position</span>
                          <span className="font-mono">{Math.round(selAnn.x)}, {Math.round(selAnn.y)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-[#6B6B67] dark:text-[#A8A89F]">Size</span>
                          <span className="font-mono">{Math.round(selAnn.w)} × {Math.round(selAnn.h)}</span>
                        </div>
                        <button onClick={() => { push(anns.filter(a => a.id !== sel)); setSel(null) }} className="w-full mt-1 py-1.5 rounded-lg border border-red-200 text-red-500 text-xs hover:bg-red-50 flex items-center justify-center gap-1">
                          <Trash2 size={11} />Delete element
                        </button>
                      </div>
                    </div>
                  )}

                  {!selAnn && tool === 'text' && (
                    <div className="panel">
                      <div className="panel-head">New text options</div>
                      <div className="panel-body">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Size</label>
                            <input type="number" value={tSize} onChange={e => setTSize(+e.target.value)} className="input-field text-xs" />
                          </div>
                          <div>
                            <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Color</label>
                            <input type="color" value={tColor} onChange={e => setTColor(e.target.value)} className="input-field h-8 p-1 cursor-pointer" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {!selAnn && tool === 'draw' && (
                    <div className="panel">
                      <div className="panel-head">Draw options</div>
                      <div className="panel-body">
                        <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1.5">Color</label>
                        <div className="flex gap-1.5 flex-wrap mb-3">
                          {PEN_COLORS.map(c => <button key={c} onClick={() => setDrawColor(c)} className={`w-6 h-6 rounded-full border-2 ${drawColor === c ? 'border-primary scale-110' : 'border-transparent'}`} style={{ background: c }} />)}
                        </div>
                        <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Width: {drawWidth}px</label>
                        <input type="range" min={1} max={12} value={drawWidth} onChange={e => setDrawWidth(+e.target.value)} className="w-full accent-primary" />
                      </div>
                    </div>
                  )}

                  {!selAnn && tool === 'shapes' && (
                    <div className="panel">
                      <div className="panel-head">Shape options</div>
                      <div className="panel-body">
                        <div className="grid grid-cols-2 gap-1.5 mb-2">
                          {(['rect', 'ellipse', 'line', 'arrow'] as ShapeType[]).map(s => (
                            <button key={s} onClick={() => setShapeKind(s)} className={`py-1.5 text-xs rounded-lg border capitalize ${shapeKind === s ? 'border-primary bg-primary-light text-primary-dark' : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F]'}`}>{s}</button>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Stroke</label>
                            <input type="color" value={shapeStroke} onChange={e => setShapeStroke(e.target.value)} className="input-field h-8 p-1 cursor-pointer" />
                          </div>
                          <div>
                            <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1">Width</label>
                            <input type="number" min={1} max={8} value={shapeW} onChange={e => setShapeW(+e.target.value)} className="input-field text-xs" />
                          </div>
                        </div>
                        <label className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] block mb-1 mt-2">Fill</label>
                        <div className="flex items-center gap-2">
                          <input type="color" value={shapeFill === 'transparent' ? '#ffffff' : shapeFill} onChange={e => setShapeFill(e.target.value)} className="w-7 h-7 rounded border border-black/10 dark:border-white/10 p-0.5 cursor-pointer" />
                          <button onClick={() => setShapeFill('transparent')} className={`text-[10px] px-2 py-1 rounded border ${shapeFill === 'transparent' ? 'border-primary bg-primary-light text-primary-dark' : 'border-black/10 dark:border-white/10 text-[#6B6B67] dark:text-[#A8A89F]'}`}>No fill</button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-bg dark:bg-[#0F0F0E] rounded-xl p-3 border border-black/10 dark:border-white/10 text-[11px]">
                    <p className="font-medium text-[#1A1A18] mb-1.5">Shortcuts</p>
                    {[['Ctrl+Z', 'Undo'], ['Ctrl+Y', 'Redo'], ['Ctrl+S', 'Save'], ['Delete', 'Remove selected'], ['Esc', 'Deselect'], ['Double click', 'Edit text']].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-0.5 text-[#6B6B67] dark:text-[#A8A89F]">
                        <kbd className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded px-1.5 text-[9px] font-mono">{k}</kbd>
                        <span className="text-[10px]">{v}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {rightTab === 'compress' && (
                <motion.div key="comp" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}>
                  <div className="panel">
                    <div className="panel-head">Compression estimate</div>
                    <div className="panel-body">
                      <div className="flex justify-between text-xs"><span className="text-[#6B6B67] dark:text-[#A8A89F]">Original</span><span className="font-medium">{formatBytes(file.size)}</span></div>
                      <div className="flex justify-between text-xs"><span className="text-[#6B6B67] dark:text-[#A8A89F]">Estimated</span><span className="font-medium text-primary">~{formatBytes(file.size * 0.3)}</span></div>
                      <div className="h-1.5 bg-black/[0.07] rounded-full"><div className="h-full w-[70%] bg-primary rounded-full" /></div>
                      <button onClick={() => navigate('/tools/compress')} className="btn-primary w-full py-2 text-xs mt-1">Compress →</button>
                    </div>
                  </div>
                </motion.div>
              )}
              {!selAnn && tool === 'image' && (
                <div className="panel">
                  <div className="panel-head">Image tool</div>
                  <div className="panel-body">
                    <p className="text-xs text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed">
                      Click anywhere on the PDF page, then choose an image from your computer.
                    </p>
                  </div>
                </div>
              )}

              {rightTab === 'meta' && (
                <motion.div key="meta" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}>
                  <div className="panel">
                    <div className="panel-head">Document info</div>
                    <div className="panel-body">
                      {[['Name', file.name], ['Size', formatBytes(file.size)], ['Pages', String(numPages)], ['Current', String(currentPage)], ['Elements', String(anns.length)], ['Zoom', `${Math.round(zoom * 100)}%`]].map(([l, v]) => (
                        <div key={l} className="flex justify-between text-xs py-0.5">
                          <span className="text-[#6B6B67] dark:text-[#A8A89F]">{l}</span>
                          <span className="font-medium truncate max-w-[120px]" title={v}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-3 space-y-2">
              <button onClick={handleDownloadEditedPdf} className="btn-primary w-full py-2.5 text-sm flex items-center justify-center gap-2">
                <Download size={14} />Download PDF
              </button>
              <button onClick={handleDownloadEditedPdf} className="btn-ghost w-full py-2 text-sm flex items-center justify-center gap-1.5">
                <Save size={14} />Save changes
              </button>
            </div>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {showSigPad && (
          <SignaturePad
            onSave={dataUrl => {
              const w = Math.min(200, pdfSize.w * 0.35)
              push([...anns, {
                id: uid(),
                kind: 'signature',
                page: currentPage,
                x: pdfSize.w * 0.1,
                y: pdfSize.h * 0.75,
                w,
                h: w * 0.4,
                src: dataUrl,
              }])
              setShowSigPad(false)
              setTool('select')
              addToast('success', 'Signature placed — drag to reposition!')
            }}
            onClose={() => {
              setShowSigPad(false)
              setTool('select')
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

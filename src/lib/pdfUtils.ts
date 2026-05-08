import { PDFDocument, degrees, rgb, StandardFonts } from 'pdf-lib'

export function generateId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / 1024 ** index
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`
}

async function fileToArrayBuffer(file: File) {
  return await file.arrayBuffer()
}

export async function getPageCount(file: File) {
  const pdf = await PDFDocument.load(await fileToArrayBuffer(file), { ignoreEncryption: true })
  return pdf.getPageCount()
}

export async function mergePdfs(files: File[]) {
  const output = await PDFDocument.create()

  for (const file of files) {
    const source = await PDFDocument.load(await fileToArrayBuffer(file), { ignoreEncryption: true })
    const pages = await output.copyPages(source, source.getPageIndices())
    pages.forEach((page) => output.addPage(page))
  }

  return await output.save()
}

export async function splitPdf(file: File, ranges: Array<{ start: number; end: number }>) {
  const source = await PDFDocument.load(await fileToArrayBuffer(file), { ignoreEncryption: true })
  const pageCount = source.getPageCount()

  return Promise.all(
    ranges.map(async ({ start, end }) => {
      const safeStart = Math.max(1, Math.min(start, pageCount))
      const safeEnd = Math.max(safeStart, Math.min(end, pageCount))
      const output = await PDFDocument.create()
      const indices = Array.from({ length: safeEnd - safeStart + 1 }, (_, i) => safeStart - 1 + i)
      const pages = await output.copyPages(source, indices)
      pages.forEach((page) => output.addPage(page))
      return await output.save()
    }),
  )
}

export function downloadBytes(bytes: Uint8Array, filename: string) {
  const blob = new Blob([bytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function rotatePdf(file: File, rotation: 90 | 180 | 270): Promise<Uint8Array> {
  const bytes = await file.arrayBuffer()
  const pdfDoc = await PDFDocument.load(bytes)

  const pages = pdfDoc.getPages()

  pages.forEach(page => {
    const currentRotation = page.getRotation().angle
    page.setRotation(degrees((currentRotation + rotation) % 360))
  })

  return pdfDoc.save()
}


export async function imagesToPdf(files: File[]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create()

  for (const file of files) {
    const bytes = await file.arrayBuffer()

    const image = file.type === 'image/png'
      ? await pdfDoc.embedPng(bytes)
      : await pdfDoc.embedJpg(bytes)

    const page = pdfDoc.addPage([image.width, image.height])

    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height,
    })
  }

  return pdfDoc.save()
}

export async function addTextWatermark(
  file: File,
  text: string,
  options?: {
    opacity?: number
    fontSize?: number
    rotation?: number
  }
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(await file.arrayBuffer(), {
    ignoreEncryption: true,
  })

  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  const opacity = options?.opacity ?? 0.25
  const fontSize = options?.fontSize ?? 48
  const rotation = options?.rotation ?? -35

  for (const page of pdfDoc.getPages()) {
    const { width, height } = page.getSize()
    const textWidth = font.widthOfTextAtSize(text, fontSize)

    page.drawText(text, {
      x: (width - textWidth) / 2,
      y: height / 2,
      size: fontSize,
      font,
      color: rgb(0.65, 0.65, 0.65),
      opacity,
      rotate: degrees(rotation),
    })
  }

  return pdfDoc.save()
}
export async function addPageNumbers(
  file: File,
  options?: {
    startFrom?: number
    fontSize?: number
    position?: 'bottom-center' | 'bottom-right' | 'top-right'
  }
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(await file.arrayBuffer(), {
    ignoreEncryption: true,
  })

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)

  const startFrom = options?.startFrom ?? 1
  const fontSize = options?.fontSize ?? 12
  const position = options?.position ?? 'bottom-center'

  const pages = pdfDoc.getPages()

  pages.forEach((page, index) => {
    const { width, height } = page.getSize()

    const text = `${index + startFrom}`

    const textWidth = font.widthOfTextAtSize(text, fontSize)

    let x = 0
    let y = 24

    if (position === 'bottom-center') {
      x = (width - textWidth) / 2
      y = 24
    }

    if (position === 'bottom-right') {
      x = width - textWidth - 24
      y = 24
    }

    if (position === 'top-right') {
      x = width - textWidth - 24
      y = height - 24
    }

    page.drawText(text, {
      x,
      y,
      size: fontSize,
      font,
      color: rgb(0.2, 0.2, 0.2),
    })
  })

  return pdfDoc.save()
}

export async function deletePdfPages(
  file: File,
  pagesToDelete: number[]
): Promise<Uint8Array> {
  const sourcePdf = await PDFDocument.load(await file.arrayBuffer(), {
    ignoreEncryption: true,
  })

  const outputPdf = await PDFDocument.create()

  const deleteSet = new Set(
    pagesToDelete
      .map(page => page - 1)
      .filter(page => page >= 0 && page < sourcePdf.getPageCount())
  )

  const pagesToKeep = sourcePdf
    .getPageIndices()
    .filter(index => !deleteSet.has(index))

  if (pagesToKeep.length === 0) {
    throw new Error('You cannot delete all pages.')
  }

  const copiedPages = await outputPdf.copyPages(sourcePdf, pagesToKeep)
  copiedPages.forEach(page => outputPdf.addPage(page))

  return outputPdf.save()
}
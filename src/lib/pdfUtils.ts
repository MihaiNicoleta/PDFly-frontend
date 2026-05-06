import { PDFDocument, degrees } from 'pdf-lib'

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
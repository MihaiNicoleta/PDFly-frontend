const API_URL =
  import.meta.env.VITE_API_URL ||
  'https://pdfly-backend.whitesky-81dfccf0.northeurope.azurecontainerapps.io'

export const compressPdf = async (file: File): Promise<Blob> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_URL}/api/pdf/compress`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Compression failed')
  }

  return response.blob()
}

export const convertPdf = async (file: File, format: string): Promise<Blob> => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('format', format)

  const response = await fetch(`${API_URL}/api/pdf/convert`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Conversion failed')
  }

  return response.blob()
}

export const protectPdf = async (file: File, password: string): Promise<Blob> => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('password', password)

  const response = await fetch(`${API_URL}/api/pdf/protect`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Protection failed')
  }

  return response.blob()
}

export const extractTextWithOcr = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_URL}/api/pdf/ocr`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('OCR failed')
  }

  return response.text()
}
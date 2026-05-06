export const getFileFromUrl = async (url: string, name: string): Promise<File> => {
  const response = await fetch(url)
  const blob = await response.blob()

  return new File([blob], name, { type: 'application/pdf' })
}

export const downloadBlob = (blob: Blob, fileName: string) => {
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')

  a.href = url
  a.download = fileName

  document.body.appendChild(a)
  a.click()
  a.remove()

  window.URL.revokeObjectURL(url)
}
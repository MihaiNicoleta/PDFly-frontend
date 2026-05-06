import { create } from 'zustand'

export interface PdflyFile {
  id: string
  name: string
  size: number
  pageCount: number
  uploadedAt: Date
  url?: string
}

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  type: ToastType
  message: string
}

interface PdflyState {
  files: PdflyFile[]
  toasts: Toast[]
  addFile: (file: PdflyFile) => void
  removeFile: (id: string) => void
  clearFiles: () => void
  addToast: (type: ToastType, message: string) => void
  removeToast: (id: string) => void
}

export const usePdflyStore = create<PdflyState>((set, get) => ({
  files: [],
  toasts: [],

  addFile: (file) => set((state) => ({ files: [file, ...state.files.filter((f) => f.id !== file.id)] })),

  removeFile: (id) => {
    const file = get().files.find((f) => f.id === id)
    if (file?.url) URL.revokeObjectURL(file.url)
    set((state) => ({ files: state.files.filter((f) => f.id !== id) }))
  },

  clearFiles: () => {
    get().files.forEach((file) => file.url && URL.revokeObjectURL(file.url))
    set({ files: [] })
  },

  addToast: (type, message) => {
    const id = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
    set((state) => ({ toasts: [...state.toasts, { id, type, message }] }))
    window.setTimeout(() => get().removeToast(id), 3500)
  },

  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}))

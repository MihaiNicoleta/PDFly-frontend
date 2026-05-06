import { Route, Routes, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import LandingPage from '@/pages/LandingPage'
import DashboardPage from '@/pages/DashboardPage'
import EditorPage from '@/pages/EditorPage'
import ToolPage from '@/pages/ToolPage'
import { usePdflyStore } from '@/store/usePdflyStore'

function ToastHost() {
  const { toasts, removeToast } = usePdflyStore()

  return (
    <div className="fixed right-4 top-20 z-[999] flex w-[min(360px,calc(100vw-32px))] flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.98 }}
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm shadow-md"
            onClick={() => removeToast(toast.id)}
          >
            <div className="flex items-start gap-2">
              <span>{toast.type === 'success' ? '✅' : toast.type === 'error' ? '⚠️' : 'ℹ️'}</span>
              <p className="leading-snug text-[#1A1A18]">{toast.message}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/editor/:fileId" element={<EditorPage />} />
        <Route path="/tools/:tool" element={<ToolPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastHost />
    </>
  )
}

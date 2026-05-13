import { Route, Routes, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import LandingPage from '@/pages/LandingPage'
import DashboardPage from '@/pages/DashboardPage'
import EditorPage from '@/pages/EditorPage'
import ToolPage from '@/pages/ToolPage'
import { usePdflyStore } from '@/store/usePdflyStore'
import AboutPage from '@/pages/static/AboutPage'
import BlogPage from '@/pages/static/BlogPage'
import PrivacyPage from '@/pages/static/PrivacyPage'
import TermsPage from '@/pages/static/TermsPage'
import ContactPage from '@/pages/static/ContactPage'
import ChangelogPage from '@/pages/static/ChangelogPage'
import BlogArticlePage from '@/pages/static/BlogArticlePage'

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

        <Route path="/merge-pdf" element={<ToolPage toolOverride="merge" />} />
        <Route path="/split-pdf" element={<ToolPage toolOverride="split" />} />
        <Route path="/compress-pdf" element={<ToolPage toolOverride="compress" />} />
        <Route path="/convert-pdf" element={<ToolPage toolOverride="convert" />} />
        <Route path="/ocr-pdf" element={<ToolPage toolOverride="ocr" />} />
        <Route path="/protect-pdf" element={<ToolPage toolOverride="protect" />} />
        <Route path="/sign-pdf" element={<ToolPage toolOverride="sign" />} />
        <Route path="/watermark-pdf" element={<ToolPage toolOverride="watermark" />} />
        <Route path="/delete-pages-pdf" element={<ToolPage toolOverride="delete" />} />
        <Route path="/page-numbers-pdf" element={<ToolPage toolOverride="numbers" />} />
        <Route path="/edit-pdf" element={<ToolPage toolOverride="edit" />} />




        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/changelog" element={<ChangelogPage />} />
      </Routes>
      <ToastHost />
    </>
  )
}

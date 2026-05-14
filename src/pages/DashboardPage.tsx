import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText, Droplets, Layers, Scissors, Archive, RefreshCw,
  ScanText, Lock, PenTool, Trash2, Edit3, Search,
  Hash, FileMinus
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import UploadZone from '@/components/ui/UploadZone'
import { usePdflyStore } from '@/store/usePdflyStore'
import { formatBytes } from '@/lib/pdfUtils'
import { Helmet } from 'react-helmet-async'

const SIDEBAR_TOOLS = [
  { id: 'all', icon: '📁', label: 'All files' },
  { id: 'edit', icon: <Edit3 size={13} />, label: 'Editor' },
  { id: 'merge', icon: <Layers size={13} />, label: 'Merge' },
  { id: 'split', icon: <Scissors size={13} />, label: 'Split' },
  { id: 'compress', icon: <Archive size={13} />, label: 'Compress' },
  { id: 'convert', icon: <RefreshCw size={13} />, label: 'Convert' },
  { id: 'ocr', icon: <ScanText size={13} />, label: 'OCR', badge: 'AI' },
  { id: 'protect', icon: <Lock size={13} />, label: 'Protect', badge: 'New' },
  { id: 'watermark', icon: <Droplets size={13} />, label: 'Watermark', badge: 'New' },
  { id: 'sign', icon: <PenTool size={13} />, label: 'Sign', badge: 'New' },
  { id: 'numbers', icon: <Hash size={13} />, label: 'Add Numbers', badge: 'New' },
  { id: 'delete', icon: <FileMinus size={13} />, label: 'Delete Pages', badge: 'New' },

]

function formatDate(d: Date) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { files, removeFile, addToast } = usePdflyStore()
  const [activeSection, setActiveSection] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = files.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  const totalSize = files.reduce((a, f) => a + f.size, 0)

  return (
    <div className="bg-bg dark:bg-[#0F0F0E] min-h-screen">
      <Helmet>
        <title>PDF Dashboard | PDFEditorly</title>

        <meta
          name="description"
          content="Upload, manage and process your PDF files with PDFEditorly. Access PDF editing, merging, splitting, compressing and conversion tools in one dashboard."
        />

        <meta property="og:title" content="PDF Dashboard | PDFEditorly" />
        <meta
          property="og:description"
          content="Upload and manage PDF files online with PDFEditorly."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.pdfeditorly.com/dashboard" />

        <link rel="canonical" href="https://www.pdfeditorly.com/dashboard" />
      </Helmet>
      <TopBar variant="app" />

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] min-h-screen pt-14">
        {/* ── SIDEBAR ── */}
        <aside className="hidden md:flex border-r border-black/10 dark:border-white/10 bg-white dark:bg-[#171714] flex-col overflow-y-auto">
          <div className="p-4">
            {/* storage indicator */}
            <div className="bg-bg dark:bg-[#0F0F0E] rounded-xl p-3 mb-4 border border-black/10 dark:border-white/10">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#6B6B67] dark:text-[#A8A89F]">Storage used</span>
                <span className="font-medium">{formatBytes(totalSize)}</span>
              </div>
              <div className="h-1.5 bg-black/[0.07] rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((totalSize / (20 * 1024 * 1024)) * 100, 100)}%` }}
                />
              </div>
              <p className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F] mt-1.5">Free plan: 20 MB limit</p>
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A8A89F] px-1 mb-1.5">Files</p>
            {SIDEBAR_TOOLS.slice(0, 2).map(tool => (
              <button
                key={tool.id}
                onClick={() => setActiveSection(tool.id)}
                className={`flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-[13px] transition-all duration-150 mb-0.5
                  ${activeSection === tool.id ? 'bg-primary-light text-primary-dark font-medium' : 'text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.04]'}`}
              >
                <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px]
                  ${activeSection === tool.id ? 'bg-primary-mid' : 'bg-canvas dark:bg-[#111110]'}`}>
                  {tool.icon}
                </span>
                {tool.label}
              </button>
            ))}

            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A8A89F] px-1 mt-4 mb-1.5">Tools</p>
            {SIDEBAR_TOOLS.slice(2).map(tool => (
              <button
                key={tool.id}
                onClick={() => navigate(`/tools/${tool.id}`)}
                className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-[13px] text-[#6B6B67] dark:text-[#A8A89F] hover:bg-black/[0.04] transition-all duration-150 mb-0.5"
              >
                <span className="w-6 h-6 rounded-md bg-canvas dark:bg-[#111110] flex items-center justify-center text-[11px]">
                  {tool.icon}
                </span>
                {tool.label}
                {tool.badge && (
                  <span className={`ml-auto text-[9px] font-semibold px-1.5 py-0.5 rounded-full
                    ${tool.badge === 'AI' ? 'bg-primary-light text-primary-dark' : 'bg-warn text-[#7A5500]'}`}>
                    {tool.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="p-4 md:p-7 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Total files', value: files.length, sub: 'in your session' },
              { label: 'Total size', value: formatBytes(totalSize), sub: 'across all files' },
              { label: 'Pages total', value: files.reduce((a, f) => a + f.pageCount, 0), sub: 'pages loaded' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4"
              >
                <p className="text-xs text-[#6B6B67] dark:text-[#A8A89F] mb-1">{stat.label}</p>
                <p className="font-display text-2xl font-bold tracking-tight text-[#1A1A18] dark:text-white">{stat.value}</p>
                <p className="text-[11px] text-[#6B6B67] dark:text-[#A8A89F] mt-0.5">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Upload zone */}
          <UploadZone className="mb-7" />

          {/* Files header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold">
              {activeSection === 'all' ? 'Recent files' : 'Editor files'}
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-lg px-3 py-1.5">
                <Search size={13} className="text-[#6B6B67] dark:text-[#A8A89F]" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="text-sm bg-transparent outline-none w-40 placeholder:text-[#A8A89F]"
                />
              </div>
            </div>
          </div>

          {/* Files grid */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-[#6B6B67] dark:text-[#A8A89F]"
            >
              <div className="text-5xl mb-4">📄</div>
              <p className="font-display text-lg font-semibold mb-1">No files yet</p>
              <p className="text-sm">Upload a PDF above to get started</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered.map((file, i) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer group hover:-translate-y-1 hover:shadow-md transition-all duration-200"
                >
                  {/* thumbnail */}
                  <div
                    className="h-28 bg-canvas dark:bg-[#111110] flex items-center justify-center border-b border-black/10 dark:border-white/10 relative"
                    onClick={() => navigate(`/editor/${file.id}`)}
                  >
                    <div className="w-16 bg-white dark:bg-[#171714] rounded shadow-sm p-2">
                      <div className="h-1.5 w-3/4 bg-[#D0CEC4] rounded mb-1.5" />
                      <div className="h-1 bg-[#E8E6DE] rounded mb-1" />
                      <div className="h-1 bg-[#E8E6DE] rounded mb-1 w-4/5" />
                      <div className="h-1 bg-[#E8E6DE] rounded w-2/3" />
                    </div>
                    <div className="absolute bottom-1.5 right-2 bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded px-1.5 py-0.5 text-[9px] font-mono text-[#6B6B67] dark:text-[#A8A89F]">
                      {file.pageCount}p
                    </div>
                  </div>
                  {/* info */}
                  <div className="p-2.5">
                    <p className="text-xs font-medium truncate mb-0.5" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-[10px] text-[#6B6B67] dark:text-[#A8A89F]">
                      {formatBytes(file.size)} · {formatDate(file.uploadedAt)}
                    </p>
                    <div className="flex gap-1.5 mt-2">
                      <button
                        onClick={() => navigate(`/editor/${file.id}`)}
                        className="flex-1 text-[10px] py-1 bg-bg dark:bg-[#0F0F0E] border border-black/10 dark:border-white/10 rounded-md text-[#6B6B67] dark:text-[#A8A89F] hover:bg-primary-light hover:text-primary-dark transition-colors"
                      >
                        Open
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          removeFile(file.id)
                          addToast('info', `${file.name} removed.`)
                        }}
                        className="w-7 text-[10px] py-1 bg-bg dark:bg-[#0F0F0E] border border-black/10 dark:border-white/10 rounded-md text-[#6B6B67] dark:text-[#A8A89F] hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-colors flex items-center justify-center"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Ad banner placeholder — replace with Google AdSense */}
          <div className="mt-10 bg-white dark:bg-[#171714] border border-dashed border-black/15 rounded-2xl p-5 text-center text-sm text-[#A8A89F]">
            <p className="text-xs font-mono mb-1">[ Advertisement ]</p>
            <p className="text-xs">Replace this with Google AdSense — <code className="bg-bg dark:bg-[#0F0F0E] px-1 rounded">728×90</code> leaderboard</p>
          </div>
        </main>
      </div>
    </div>
  )
}

import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FileText, LayoutDashboard, Upload } from 'lucide-react'
import { Moon, Sun } from 'lucide-react'
import { useDarkMode } from '@/components/hooks/useDarkMode'

interface TopBarProps {
  variant?: 'landing' | 'app'
}

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-lg font-bold text-[#1A1A18]">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
        <FileText size={17} />
      </span>
      PDFEditorly
    </Link>
  )
}

export default function TopBar({ variant = 'landing' }: TopBarProps) {
  const navigate = useNavigate()
  const { darkMode, setDarkMode } = useDarkMode()

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-14 items-center gap-8 border-b border-black/10 bg-bg/90 px-4 backdrop-blur-md md:px-8">
      <Logo />
      <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161614] text-[#1A1A18] dark:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
      title="Toggle dark mode">
      {darkMode ? <Sun size={16} /> : <Moon size={16} />}
    </button>

      {variant === 'landing' ? (
        <div className="hidden flex-1 items-center gap-1 md:flex">
          <a href="/#tools" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05] hover:text-[#1A1A18]">Tools</a>
          <a href="/#editor" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05] hover:text-[#1A1A18]">Editor</a>
          <a href="/#how" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05] hover:text-[#1A1A18]">How it works</a>
          <a href="/#pricing" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05] hover:text-[#1A1A18]">Pricing</a>
        </div>
      ) : (
        <div className="hidden flex-1 items-center gap-1 md:flex">
          <NavLink to="/dashboard" className={({ isActive }) => `rounded-lg px-3 py-1.5 text-sm ${isActive ? 'bg-primary-light text-primary-dark font-medium' : 'text-[#6B6B67] hover:bg-black/[0.05]'}`}>
            Dashboard
          </NavLink>
          <NavLink to="/merge-pdf" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05]">Merge</NavLink>
          <NavLink to="/split-pdf" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05]">Split</NavLink>
          <NavLink to="/compress-pdf" className="rounded-lg px-3 py-1.5 text-sm text-[#6B6B67] hover:bg-black/[0.05]">Compress</NavLink>
        </div>
      )}

      <div className="ml-auto flex items-center gap-2">
        {variant === 'app' && (
          <button onClick={() => navigate('/')} className="btn-ghost hidden items-center gap-1.5 md:flex">
            <LayoutDashboard size={14} /> Home
          </button>
        )}
        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary flex items-center gap-1.5 px-3 md:px-4"
        >
          <Upload size={14} />

          <span className="hidden sm:inline">
            Get started free
          </span>

          <span className="sm:hidden">
            Start
          </span>
        </button>
      </div>
    </nav>
  )
}

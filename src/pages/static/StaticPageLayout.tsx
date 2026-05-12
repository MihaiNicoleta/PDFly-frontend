import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '@/components/layout/TopBar'
import { ArrowLeft } from 'lucide-react'

export default function StaticPageLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#0F0F0E] min-h-screen text-[#1A1A18] dark:text-white transition-colors">
      <TopBar />

      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-[#6B6B67] hover:text-[#1A1A18] mb-8"
        >
          <ArrowLeft size={15} />
          Back
        </button>

        <h1 className="font-display text-4xl font-bold tracking-[-1px] mb-3">
          {title}
        </h1>

        {subtitle && (
          <p className="text-[#6B6B67] dark:text-[#A8A89F] text-lg mb-8">
            {subtitle}
          </p>
        )}

        <div className="prose prose-sm max-w-none text-[#3D3D39] dark:text-[#D7D7D2]">
          {children}
        </div>
      </main>
    </div>
  )
}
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
    <div className="bg-bg min-h-screen">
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
          <p className="text-[#6B6B67] text-lg mb-8">
            {subtitle}
          </p>
        )}

        <div className="prose prose-sm max-w-none text-[#3D3D39]">
          {children}
        </div>
      </main>
    </div>
  )
}
import { Helmet } from 'react-helmet-async'
import StaticPageLayout from './StaticPageLayout'
import {
  Sparkles,
  Wrench,
  Shield,
  ScanText,
  Droplets,
  Hash,
  FileMinus
} from 'lucide-react'

export default function ChangelogPage() {
  return (
    <>
      <Helmet>
        <title>PDFEditorly Changelog | Product Updates</title>

        <meta
          name="description"
          content="See the latest PDFEditorly updates, new PDF tools, improvements and product changes."
        />

        <link
          rel="canonical"
          href="https://www.pdfeditorly.com/changelog"
        />
      </Helmet>

      <StaticPageLayout
        title="Changelog"
        subtitle="Latest improvements, new PDF tools and platform updates."
      >
        <div className="space-y-6">

          <section className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-primary-light text-primary rounded-2xl flex items-center justify-center">
                <Sparkles size={20} />
              </div>

              <div>
                <p className="text-xs text-[#6B6B67] dark:text-white/45">
                  May 2026
                </p>

                <h2 className="font-display text-2xl font-bold">
                  v0.2 — More PDF tools
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

              {[
                {
                  icon: <Droplets size={18} />,
                  title: 'Watermark tool',
                  text: 'Add custom text watermarks to every PDF page.',
                },

                {
                  icon: <Hash size={18} />,
                  title: 'Page numbers',
                  text: 'Insert page numbers into PDFs with flexible positioning.',
                },

                {
                  icon: <FileMinus size={18} />,
                  title: 'Delete pages',
                  text: 'Remove unwanted PDF pages quickly and easily.',
                },
              ].map(item => (
                <div
                  key={item.title}
                  className="bg-bg dark:bg-[#121210] border border-black/10 dark:border-white/10 rounded-2xl p-5"
                >
                  <div className="w-9 h-9 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-3">
                    {item.icon}
                  </div>

                  <h3 className="font-semibold mb-1">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#6B6B67] dark:text-white/55 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>
          </section>

          <section className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-primary-light text-primary rounded-2xl flex items-center justify-center">
                <Wrench size={20} />
              </div>

              <div>
                <p className="text-xs text-[#6B6B67] dark:text-white/45">
                  April 2026
                </p>

                <h2 className="font-display text-2xl font-bold">
                  v0.1 — Initial release
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              {[
                'PDF editor',
                'Merge PDF',
                'Split PDF',
                'Compress PDF',
                'OCR support',
                'Protect PDF',
              ].map(feature => (
                <div
                  key={feature}
                  className="flex items-center gap-2 bg-bg dark:bg-[#121210] border border-black/10 dark:border-white/10 rounded-xl px-4 py-3"
                >
                  <Shield size={15} className="text-primary" />

                  <span className="text-sm text-[#6B6B67] dark:text-white/60">
                    {feature}
                  </span>
                </div>
              ))}

            </div>
          </section>

          <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8">
            <div className="flex gap-3">
              <ScanText
                size={22}
                className="text-primary flex-shrink-0 mt-1"
              />

              <div>
                <h2 className="font-display text-2xl font-bold mb-2">
                  More updates are coming
                </h2>

                <p className="text-[#42695D] dark:text-white/65 leading-relaxed">
                  We are continuously improving PDFEditorly with new PDF tools,
                  browser-side processing features, UI improvements and AI-powered document workflows.
                </p>
              </div>
            </div>
          </section>

        </div>
      </StaticPageLayout>
    </>
  )
}
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import TopBar from '@/components/layout/TopBar'
import {
  Check,
  Shield,
  Zap,
  FileText,
  ArrowLeft
} from 'lucide-react'

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#121210] min-h-screen text-[#1A1A18] dark:text-white">
    <Helmet>
      <title>About PDFEditorly | Free Online PDF Tools</title>

      <meta
        name="description"
        content="Learn about PDFEditorly, a free online PDF toolkit for editing, merging, compressing, converting and protecting PDF files."
      />

      <link rel="canonical" href="https://www.pdfeditorly.com/about" />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "PDFEditorly",
          url: "https://www.pdfeditorly.com",
          description:
            "PDFEditorly is a free online PDF toolkit for editing, merging, splitting, compressing, converting, signing and protecting PDF files.",
          sameAs: []
        })}
      </script>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "PDFEditorly",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          url: "https://www.pdfeditorly.com",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          }
        })}
      </script>
    
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PDFEditorly",
            url: "https://www.pdfeditorly.com",
            description:
              "PDFEditorly is a free online PDF toolkit for editing, merging, splitting, compressing, converting, signing and protecting PDF files."
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "PDFEditorly",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web",
            url: "https://www.pdfeditorly.com",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD"
            }
          })}
        </script>

      </Helmet>

      <TopBar variant="landing" />

      <main className="max-w-4xl mx-auto px-6 pt-28 pb-20">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-[#6B6B67] dark:text-white/55 hover:text-[#1A1A18] dark:hover:text-white mb-10"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <section className="mb-14">
          <p className="section-label">About us</p>

          <h1 className="font-display text-5xl font-bold tracking-[-2px] mb-5">
            Simple PDF tools,
            built for everyday work.
          </h1>

          <p className="text-lg text-[#6B6B67] dark:text-white/60 leading-relaxed max-w-2xl">
            PDFEditorly helps you edit, merge, split, compress, convert,
            sign and protect PDF files from one clean interface.

            Our goal is to make common PDF tasks fast, simple and accessible
            without requiring complicated software.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">

          {[
            {
              icon: <Zap size={20} />,
              title: 'Fast',
              text: 'Designed for quick PDF tasks with a clean and distraction-free workflow.',
            },

            {
              icon: <Shield size={20} />,
              title: 'Privacy-focused',
              text: 'Many tools run directly in your browser, so files do not always leave your device.',
            },

            {
              icon: <FileText size={20} />,
              title: 'All-in-one',
              text: 'Edit, merge, split, compress, convert and protect PDFs in one place.',
            },
          ].map(item => (
            <div
              key={item.title}
              className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-2xl p-6"
            >
              <div className="w-10 h-10 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>

              <h2 className="font-display text-lg font-semibold mb-2">
                {item.title}
              </h2>

              <p className="text-sm text-[#6B6B67] dark:text-white/55 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}

        </section>

        <section className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-8 mb-10">

          <h2 className="font-display text-3xl font-bold tracking-[-1px] mb-4">
            What you can do with PDFEditorly
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {[
              'Edit PDF files online',
              'Merge multiple PDFs into one',
              'Split and extract PDF pages',
              'Compress large PDF files',
              'Convert PDFs and images',
              'Add watermarks and page numbers',
              'Sign PDF documents',
              'Protect PDFs with a password',
            ].map(feature => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-[#6B6B67] dark:text-white/55"
              >
                <Check size={15} className="text-primary" />
                {feature}
              </div>
            ))}

          </div>
        </section>

        <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8">

          <h2 className="font-display text-3xl font-bold tracking-[-1px] mb-3">
            Why we built it
          </h2>

          <p className="text-[#42695D] dark:text-white/65 leading-relaxed mb-5">
            PDF tasks should not require installing heavy software
            or creating an account for every small edit.

            PDFEditorly is built to help students, freelancers,
            teams and everyday users handle documents faster.
          </p>

          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary px-6 py-3 rounded-xl"
          >
            Start using PDFEditorly
          </button>

        </section>
      </main>
    </div>
  )
}
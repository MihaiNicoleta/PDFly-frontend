import { Helmet } from 'react-helmet-async'
import StaticPageLayout from './StaticPageLayout'
import {
  FileText,
  ScanText,
  Droplets,
  FileArchive,
  ArrowRight
} from 'lucide-react'

export default function BlogPage() {
        const posts = [
            {
                title: 'How to Compress PDF Files Online',
                desc: 'Learn how to reduce PDF file size while preserving document quality.',
                icon: <FileArchive size={18} />,
                category: 'Compression',
                slug: 'how-to-compress-pdf-files-online',
            },
            {
                title: 'How OCR Works for Scanned PDFs',
                desc: 'Understand how OCR extracts text from scanned PDF documents.',
                icon: <ScanText size={18} />,
                category: 'OCR',
                slug: 'how-ocr-works-for-scanned-pdfs',
            },
            {
                title: 'PDF vs DOCX: What Is the Difference?',
                desc: 'Compare PDF and DOCX formats and understand when to use each one.',
                icon: <FileText size={18} />,
                category: 'Guides',
                slug: 'pdf-vs-docx-what-is-the-difference',
            },
            {
                title: 'How to Add Watermarks to PDF Files',
                desc: 'Protect your documents with text watermarks and branding.',
                icon: <Droplets size={18} />,
                category: 'Watermarking',
                slug: 'how-to-add-watermarks-to-pdf-files',
            },
            {
                title: 'How to Merge PDF Files',
                desc: 'Merge your pdf documents.',
                icon: <Droplets size={18} />,
                category: 'Merge',
                slug: 'how-to-merge-pdf-files',
            },
            {
              title: 'How to Split PDF Files',
              desc: 'Split your pdf documents.',
              icon: <Droplets size={18} />,
              category: 'Split',
              slug: 'how-to-split-pdf-pages'
            },
            {
             title: 'How to Password Protect PDF Files',
              desc: 'Protect with password your pdf documents.',
              icon: <Droplets size={18} />,
              category: 'Protect',
              slug: 'how-to-password-protect-a-pdf'
            },
        ]

  return (
    <>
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
            "@type": "Blog",
            name: "PDFEditorly Blog",
            url: "https://www.pdfeditorly.com/blog",
            description:
              "PDF guides, tutorials and tips about PDF editing, compression, OCR, conversion and document workflows."
          })}
        </script>

      </Helmet>

      <StaticPageLayout
        title="Blog"
        subtitle="Guides, tutorials and updates about PDF workflows."
      >
        <div className="grid gap-4">

          {posts.map(post => (
           <a
            key={post.title}
            href={`/blog/${post.slug}`}
            className="group block bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-6 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">

                <div className="flex gap-4">

                  <div className="w-11 h-11 bg-primary-light text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                    {post.icon}
                  </div>

                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-widest bg-primary-light text-primary-dark px-2 py-1 rounded-full mb-3">
                      {post.category}
                    </span>

                    <h2 className="font-display text-2xl font-bold tracking-[-1px] mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-sm text-[#6B6B67] dark:text-white/55 leading-relaxed max-w-2xl">
                      {post.desc}
                    </p>

                    <div className="flex items-center gap-2 mt-4 text-primary text-sm font-medium">
                      Read article
                      <ArrowRight size={15} />
                    </div>
                  </div>

                </div>

              </div>
            </a>
          ))}

          <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8 mt-2">
            <h2 className="font-display text-3xl font-bold tracking-[-1px] mb-3">
              More PDF tutorials coming soon
            </h2>

            <p className="text-[#42695D] dark:text-white/65 leading-relaxed">
              We are continuously publishing new guides about PDF editing,
              compression, OCR, conversion, document privacy and productivity workflows.
            </p>
          </section>

        </div>
      </StaticPageLayout>
    </>
  )
}
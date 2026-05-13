import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText, ShieldAlert, Ban, CheckCircle } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'

export default function TermsPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#121210] min-h-screen text-[#1A1A18] dark:text-white">
      <Helmet>
        <title>Terms of Service | PDFEditorly</title>
        <meta
          name="description"
          content="Read the PDFEditorly Terms of Service for using our free online PDF editing, merging, compression and conversion tools."
        />
        <link rel="canonical" href="https://www.pdfeditorly.com/terms" />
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

        <section className="mb-12">
          <p className="section-label">Terms of Service</p>
          <h1 className="font-display text-5xl font-bold tracking-[-2px] mb-5">
            Rules for using PDFEditorly.
          </h1>
          <p className="text-lg text-[#6B6B67] dark:text-white/60 leading-relaxed max-w-2xl">
            These terms explain how you may use PDFEditorly and what responsibilities apply
            when using our PDF tools.
          </p>
          <p className="text-sm text-[#A8A89F] dark:text-white/35 mt-4">Last updated: May 2026</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            {
              icon: <CheckCircle size={20} />,
              title: 'Use responsibly',
              text: 'Only upload files you have the right to process.',
            },
            {
              icon: <Ban size={20} />,
              title: 'No abuse',
              text: 'Do not misuse the service, attack it or upload illegal content.',
            },
            {
              icon: <ShieldAlert size={20} />,
              title: 'As-is service',
              text: 'PDFEditorly is provided as-is without guaranteed availability.',
            },
          ].map(item => (
            <div
              key={item.title}
              className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-2xl p-6"
            >
              <div className="w-10 h-10 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h2 className="font-display text-lg font-semibold mb-2">{item.title}</h2>
              <p className="text-sm text-[#6B6B67] dark:text-white/55 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-8 space-y-8">
          <TermsBlock title="1. Acceptance of terms">
            By using PDFEditorly, you agree to these Terms of Service. If you do not agree,
            please do not use the website.
          </TermsBlock>

          <TermsBlock title="2. What PDFEditorly provides">
            PDFEditorly provides online tools for common PDF tasks, including editing, merging,
            splitting, compressing, converting, signing, watermarking and protecting PDF files.
          </TermsBlock>

          <TermsBlock title="3. User responsibility">
            You are responsible for the files you upload and process. You must have the rights
            and permissions needed to use those documents.
          </TermsBlock>

          <TermsBlock title="4. Prohibited use">
            You may not use PDFEditorly to upload illegal content, infringe rights, distribute malware,
            attack the service, overload systems or attempt unauthorized access.
          </TermsBlock>

          <TermsBlock title="5. File processing">
            Some operations may happen in your browser, while others may require server-side processing.
            We may limit file size, processing time or feature availability to protect service stability.
          </TermsBlock>

          <TermsBlock title="6. No guarantees">
            PDFEditorly is provided “as is” and “as available.” We do not guarantee that every file
            will process successfully or that the service will always be available.
          </TermsBlock>

          <TermsBlock title="7. Limitation of liability">
            To the maximum extent permitted by law, PDFEditorly is not responsible for indirect,
            incidental or consequential damages resulting from use of the service.
          </TermsBlock>

          <TermsBlock title="8. Changes">
            We may update these terms from time to time. Continued use of PDFEditorly means you accept
            the updated terms.
          </TermsBlock>

          <TermsBlock title="9. Contact">
            For questions about these terms, contact us at support@pdfeditorly.com.
          </TermsBlock>
        </section>

        <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8 mt-10">
          <div className="flex gap-3">
            <FileText size={22} className="text-primary flex-shrink-0 mt-1" />
            <p className="text-[#42695D] dark:text-white/65 leading-relaxed">
              These terms are a practical starting point. As your product grows, consider having a legal professional
              review them, especially before adding payments, accounts or enterprise features.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

function TermsBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold tracking-[-0.5px] mb-2">{title}</h2>
      <p className="text-[#6B6B67] dark:text-white/55 leading-relaxed">{children}</p>
    </div>
  )
}
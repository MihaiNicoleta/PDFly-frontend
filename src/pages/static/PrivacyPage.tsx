import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Shield, Cookie, FileClock, Lock, BarChart3 } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'

export default function PrivacyPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#121210] min-h-screen text-[#1A1A18] dark:text-white">
      <Helmet>
        <title>Privacy Policy | PDFEditorly</title>
        <meta
          name="description"
          content="Read the PDFEditorly Privacy Policy to learn how we handle files, cookies, analytics, advertising and user data."
        />
        <link rel="canonical" href="https://www.pdfeditorly.com/privacy-policy" />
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
          <p className="section-label">Privacy Policy</p>
          <h1 className="font-display text-5xl font-bold tracking-[-2px] mb-5">
            Your privacy matters.
          </h1>
          <p className="text-lg text-[#6B6B67] dark:text-white/60 leading-relaxed max-w-2xl">
            This Privacy Policy explains how PDFEditorly handles files, usage data, cookies,
            analytics and advertising-related technologies.
          </p>
          <p className="text-sm text-[#A8A89F] dark:text-white/35 mt-4">Last updated: May 2026</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {[
            {
              icon: <Shield size={20} />,
              title: 'Privacy-focused tools',
              text: 'Many PDF operations run directly in your browser whenever possible.',
            },
            {
              icon: <FileClock size={20} />,
              title: 'Temporary processing',
              text: 'Files sent for advanced processing are intended to be temporary and not stored permanently.',
            },
            {
              icon: <Cookie size={20} />,
              title: 'Cookies',
              text: 'We may use cookies for analytics, preferences and advertising if enabled.',
            },
            {
              icon: <BarChart3 size={20} />,
              title: 'Analytics',
              text: 'Analytics help us understand usage and improve PDFEditorly.',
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
          <PolicyBlock title="1. Information we collect">
            We may collect basic usage information such as pages visited, tool usage, browser type,
            device information, approximate location, referral source and technical logs. If you contact us,
            we may collect your email address and the information you choose to send.
          </PolicyBlock>

          <PolicyBlock title="2. Files you upload">
            PDFEditorly is designed to process many files directly in your browser. For advanced features
            that require server-side processing, files may be temporarily uploaded to complete the requested operation.
            We do not sell your documents.
          </PolicyBlock>

          <PolicyBlock title="3. Cookies and analytics">
            We may use cookies and similar technologies to remember preferences, measure performance,
            understand traffic and improve the service. We may use analytics tools such as Google Analytics.
          </PolicyBlock>

          <PolicyBlock title="4. Advertising">
            PDFEditorly may display advertisements in the future. Advertising partners may use cookies or similar
            technologies to show and measure ads. You can manage cookies through your browser settings.
          </PolicyBlock>

          <PolicyBlock title="5. How we use information">
            We use information to operate the service, improve PDF tools, fix bugs, prevent abuse,
            understand performance and respond to support requests.
          </PolicyBlock>

          <PolicyBlock title="6. Data security">
            We use reasonable technical measures to protect the service. However, no online service can guarantee
            complete security. Avoid uploading highly sensitive documents if you are not comfortable using online tools.
          </PolicyBlock>

          <PolicyBlock title="7. Contact">
            For privacy questions, contact us at support@pdfeditorly.com.
          </PolicyBlock>
        </section>

        <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8 mt-10">
          <div className="flex gap-3">
            <Lock size={22} className="text-primary flex-shrink-0 mt-1" />
            <p className="text-[#42695D] dark:text-white/65 leading-relaxed">
              This page is provided for transparency and should be adapted if you add new services,
              analytics providers, advertising networks or file-storage features.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

function PolicyBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold tracking-[-0.5px] mb-2">{title}</h2>
      <p className="text-[#6B6B67] dark:text-white/55 leading-relaxed">{children}</p>
    </div>
  )
}
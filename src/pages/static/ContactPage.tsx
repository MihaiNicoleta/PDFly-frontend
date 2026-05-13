import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, MessageSquare, ShieldCheck, Clock } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'

export default function ContactPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#121210] min-h-screen text-[#1A1A18] dark:text-white">
      <Helmet>
        <title>Contact PDFEditorly | Support & Feedback</title>
        <meta
          name="description"
          content="Contact PDFEditorly for support, feedback, bug reports or questions about our free online PDF tools."
        />
        <link rel="canonical" href="https://www.pdfeditorly.com/contact" />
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
          <p className="section-label">Contact</p>
          <h1 className="font-display text-5xl font-bold tracking-[-2px] mb-5">
            Need help with PDFEditorly?
          </h1>
          <p className="text-lg text-[#6B6B67] dark:text-white/60 leading-relaxed max-w-2xl">
            Have a question, found a bug, or want to suggest a new PDF tool?
            We’d love to hear from you.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            {
              icon: <Mail size={20} />,
              title: 'Email support',
              text: 'Send questions, bug reports or feedback anytime.',
            },
            {
              icon: <MessageSquare size={20} />,
              title: 'Feedback',
              text: 'Tell us which PDF tools you want next.',
            },
            {
              icon: <Clock size={20} />,
              title: 'Response time',
              text: 'We try to respond as soon as possible.',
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

        <section className="bg-white dark:bg-[#1A1A18] border border-black/10 dark:border-white/10 rounded-3xl p-8 mb-10">
          <h2 className="font-display text-3xl font-bold tracking-[-1px] mb-4">
            Contact details
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-primary mt-1" />
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:support@pdfeditorly.com" className="text-primary hover:underline">
                  support@pdfeditorly.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck size={18} className="text-primary mt-1" />
              <div>
                <p className="font-semibold">Privacy requests</p>
                <p className="text-[#6B6B67] dark:text-white/55">
                  For privacy-related questions, please include “Privacy Request” in the email subject.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-8">
          <h2 className="font-display text-2xl font-bold tracking-[-1px] mb-3">
            Before contacting us
          </h2>
          <p className="text-[#42695D] dark:text-white/65 leading-relaxed">
            If a PDF tool does not work as expected, try refreshing the page and uploading the file again.
            For bug reports, please include the tool name, browser, device and a short description of what happened.
          </p>
        </section>
      </main>
    </div>
  )
}
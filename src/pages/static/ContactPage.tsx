import StaticPageLayout from './StaticPageLayout'

export default function ContactPage() {
  return (
    <StaticPageLayout
      title="Contact"
      subtitle="Questions, feedback or feature requests?"
    >
      <p>
        We would love to hear your feedback about PDFly.
      </p>

      <div className="bg-white border border-black/10 rounded-2xl p-5 mt-6">
        <p className="text-sm text-[#6B6B67] mb-1">Email</p>
        <a
          href="mailto:support@pdfly.app"
          className="text-primary font-medium hover:underline"
        >
          support@pdfly.app
        </a>
      </div>
    </StaticPageLayout>
  )
}
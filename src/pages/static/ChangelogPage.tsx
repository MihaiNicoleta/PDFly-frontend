import StaticPageLayout from './StaticPageLayout'

export default function ChangelogPage() {
  return (
    <StaticPageLayout
      title="Changelog"
      subtitle="What is new in PDFly."
    >
      <div className="space-y-6">
        <section className="bg-white border border-black/10 rounded-2xl p-5">
          <p className="text-xs text-[#6B6B67] mb-1">v0.2</p>
          <h2 className="font-semibold mb-2">More PDF tools</h2>
          <ul className="text-sm space-y-1">
            <li>Added text watermark tool</li>
            <li>Added page numbers tool</li>
            <li>Added delete pages tool</li>
          </ul>
        </section>

        <section className="bg-white border border-black/10 rounded-2xl p-5">
          <p className="text-xs text-[#6B6B67] mb-1">v0.1</p>
          <h2 className="font-semibold mb-2">Initial release</h2>
          <ul className="text-sm space-y-1">
            <li>PDF editor</li>
            <li>Merge PDF</li>
            <li>Split PDF</li>
            <li>Compress PDF</li>
            <li>OCR</li>
            <li>Protect PDF</li>
          </ul>
        </section>
      </div>
    </StaticPageLayout>
  )
}
import StaticPageLayout from './StaticPageLayout'

export default function TermsPage() {
  return (
    <StaticPageLayout
      title="Terms of Service"
      subtitle="Rules for using PDFly."
    >
      <h2>Use of the service</h2>
      <p>
        PDFly is provided as a document productivity tool. You are responsible for
        the files you upload and process.
      </p>

      <h2>Prohibited use</h2>
      <p>
        Do not use PDFly to process illegal, harmful, abusive or unauthorized content.
      </p>

      <h2>No guarantees</h2>
      <p>
        PDFly aims to provide accurate and reliable PDF tools, but results may vary
        depending on file structure, size, encryption and formatting.
      </p>

      <h2>Service changes</h2>
      <p>
        Features may be changed, added or removed over time.
      </p>
    </StaticPageLayout>
  )
}
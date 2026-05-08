import StaticPageLayout from './StaticPageLayout'

export default function AboutPage() {
  return (
    <StaticPageLayout
      title="About PDFly"
      subtitle="A simple, modern toolkit for everyday PDF tasks."
    >
      <p>
        PDFly helps users edit, merge, split, compress, convert and protect PDF files
        from one clean interface.
      </p>

      <h2>Our focus</h2>
      <p>
        PDFly is built around speed, simplicity and privacy. Many operations run
        directly in your browser, which means your files do not need to be uploaded
        to a server for basic editing tasks.
      </p>

      <h2>Roadmap</h2>
      <p>
        We are continuously adding more tools such as page organization, advanced
        conversion, watermarking, document cleanup and AI-assisted PDF features.
      </p>
    </StaticPageLayout>
  )
}
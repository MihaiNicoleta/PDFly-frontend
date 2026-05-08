import StaticPageLayout from './StaticPageLayout'

export default function PrivacyPage() {
  return (
    <StaticPageLayout
      title="Privacy Policy"
      subtitle="How PDFly handles your files and data."
    >
      <h2>File processing</h2>
      <p>
        PDFly processes many operations directly in your browser, including editing,
        merging, splitting, watermarking and page numbering.
      </p>

      <h2>Temporary processing</h2>
      <p>
        Some features, such as OCR, compression, protection and selected conversions,
        may use the backend server. These files are processed temporarily and are not
        intentionally stored permanently.
      </p>

      <h2>No account required</h2>
      <p>
        Basic use of PDFly does not require an account.
      </p>

      <h2>Third-party services</h2>
      <p>
        PDFly may use hosting, analytics or advertising services in the future.
        This policy may be updated as those services are added.
      </p>

      <h2>Contact</h2>
      <p>
        For privacy-related questions, please contact the PDFly team through the
        contact page.
      </p>
    </StaticPageLayout>
  )
}
import StaticPageLayout from './StaticPageLayout'
import { useParams, Navigate } from 'react-router-dom'

const ARTICLES = {
  'how-to-compress-pdf-files-online': {
    title: 'How to Compress PDF Files Online',
    subtitle: 'Learn how to reduce PDF file size while keeping quality.',
    content: (
      <>
        <h2>Why compress a PDF?</h2>
        <p>
          Compressing a PDF makes the file smaller and easier to send by email,
          upload to forms or share online. Large PDFs can be difficult to handle,
          especially when they include images or scanned pages.
        </p>

        <h2>How to compress a PDF with PDFEditorly</h2>
        <ol>
          <li>Open the Compress PDF tool.</li>
          <li>Upload your PDF file.</li>
          <li>Choose the compression quality.</li>
          <li>Download the compressed PDF.</li>
        </ol>

        <h2>Is it secure?</h2>
        <p>
          PDFEditorly processes files securely and does not intentionally store
          uploaded documents permanently.
        </p>
      </>
    ),
  },

  'how-ocr-works-for-scanned-pdfs': {
    title: 'How OCR Works for Scanned PDFs',
    subtitle: 'Understand how OCR extracts text from scanned documents.',
    content: (
      <>
        <h2>What is OCR?</h2>
        <p>
          OCR means Optical Character Recognition. It detects letters and words
          inside scanned pages or images and converts them into selectable text.
        </p>

        <h2>When should you use OCR?</h2>
        <p>
          Use OCR when your PDF is a scan, photo or image-based document and you
          cannot select or copy the text normally.
        </p>

        <h2>How to use OCR</h2>
        <ol>
          <li>Open the OCR tool.</li>
          <li>Upload a scanned PDF.</li>
          <li>Run OCR.</li>
          <li>Copy the extracted text.</li>
        </ol>
      </>
    ),
  },

  'pdf-vs-docx-what-is-the-difference': {
    title: 'PDF vs DOCX: What Is the Difference?',
    subtitle: 'Compare PDF and DOCX formats and when to use each one.',
    content: (
      <>
        <h2>PDF</h2>
        <p>
          PDF is best for sharing finished documents. It keeps layout, fonts and
          formatting consistent across devices.
        </p>

        <h2>DOCX</h2>
        <p>
          DOCX is best for editing text documents in tools like Microsoft Word or
          Google Docs.
        </p>

        <h2>Which one should you use?</h2>
        <p>
          Use PDF when you want a document to look the same everywhere. Use DOCX
          when you want the document to remain editable.
        </p>
      </>
    ),
  },

  'how-to-add-watermarks-to-pdf-files': {
    title: 'How to Add Watermarks to PDF Files',
    subtitle: 'Protect and label documents with custom PDF watermarks.',
    content: (
      <>
        <h2>What is a PDF watermark?</h2>
        <p>
          A watermark is text or an image placed over a PDF page. Common examples
          include CONFIDENTIAL, DRAFT, COPY or a company name.
        </p>

        <h2>Why use watermarks?</h2>
        <p>
          Watermarks help show ownership, mark document status and reduce
          unauthorized sharing.
        </p>

        <h2>How to add a watermark</h2>
        <ol>
          <li>Open the Add Watermark tool.</li>
          <li>Upload your PDF.</li>
          <li>Enter your watermark text.</li>
          <li>Download the watermarked PDF.</li>
        </ol>
      </>
    ),
  },
}

export default function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? ARTICLES[slug as keyof typeof ARTICLES] : null

  if (!article) {
    return <Navigate to="/blog" replace />
  }

  return (
    <StaticPageLayout title={article.title} subtitle={article.subtitle}>
      {article.content}
    </StaticPageLayout>
  )
}
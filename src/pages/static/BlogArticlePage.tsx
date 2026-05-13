import StaticPageLayout from './StaticPageLayout'
import { useParams, Navigate } from 'react-router-dom'

const ARTICLES = {
    'how-to-compress-pdf-files-online': {
    title: 'How to Compress PDF Files Online',
    subtitle: 'A practical guide to reducing PDF file size without losing too much quality.',
    content: (
        <>
        <h2>Why compress a PDF?</h2>
        <p>
            PDF files can become large when they contain high-resolution images,
            scanned pages, embedded fonts or complex graphics. Compressing a PDF
            helps make the file easier to upload, email, store and share.
        </p>

        <h2>How to compress a PDF online</h2>
        <ol>
            <li>Open the Compress PDF tool.</li>
            <li>Upload the PDF file you want to reduce.</li>
            <li>Choose the compression level.</li>
            <li>Download the compressed PDF file.</li>
        </ol>

        <h2>When should you compress a PDF?</h2>
        <p>
            PDF compression is useful when a file is too large for email attachments,
            online forms, cloud uploads or messaging apps. It is especially helpful
            for scanned documents, invoices, reports and presentations.
        </p>

        <h2>Will compression reduce quality?</h2>
        <p>
            Compression may slightly reduce image quality depending on the selected
            level. For most documents, a balanced compression level keeps the file
            readable while making it much smaller.
        </p>

        <h2>Privacy and security</h2>
        <p>
            PDFEditorly is designed to keep PDF workflows simple and secure. Some
            operations happen directly in your browser, while backend operations are
            processed temporarily and are not intentionally stored permanently.
        </p>

        <h2>FAQ</h2>

        <h3>Can I compress PDFs for free?</h3>
        <p>Yes, PDFEditorly lets you compress PDF files online for free.</p>

        <h3>Can I compress scanned PDFs?</h3>
        <p>
            Yes. Scanned PDFs are often large, so compression can be especially useful
            for reducing their file size.
        </p>

        <h3>Does compression change the text?</h3>
        <p>
            Usually no. Compression mainly reduces image size and optimizes internal
            PDF data.
        </p>
        <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
            <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
                Try this tool online
            </h3>

            <p className="text-[#42695D] dark:text-white/65 mb-4">
                Use PDFEditorly directly in your browser. No installation required.
            </p>

            <a
                href="/tools/compress"
                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
                Open Compress PDF Tool
            </a>
            </div>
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
        <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
            <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
                Try this tool online
            </h3>

            <p className="text-[#42695D] dark:text-white/65 mb-4">
                Use PDFEditorly directly in your browser. No installation required.
            </p>

            <a
                href="/tools/ocr"
                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
                Open OCR Tool
            </a>
            </div>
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
        <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
        <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
            Try this tool online
        </h3>

        <p className="text-[#42695D] dark:text-white/65 mb-4">
            Use PDFEditorly directly in your browser. No installation required.
        </p>

        <a
            href="/tools/convert"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
        >
            Open Convert PDF Tool
        </a>
        </div>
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
        <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
        <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
            Try this tool online
        </h3>

        <p className="text-[#42695D] dark:text-white/65 mb-4">
            Use PDFEditorly directly in your browser. No installation required.
        </p>

        <a
            href="/tools/watermark"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
        >
            Open Add Watermark Tool
        </a>
        </div>
      </>
    ),
  },
     'how-to-merge-pdf-files': {
        title: 'How to Merge PDF Files',
        subtitle: 'Combine multiple PDF documents into one file online.',
        content: (
            <>
            <h2>Why merge PDF files?</h2>

            <p>
                Merging PDFs helps organize multiple documents into one file.
                It is useful for invoices, contracts, scanned pages, reports and presentations.
            </p>

            <h2>How to merge PDFs online</h2>

            <ol>
                <li>Open the Merge PDF tool.</li>
                <li>Upload two or more PDF files.</li>
                <li>Arrange them in the correct order.</li>
                <li>Click Merge PDFs.</li>
                <li>Download the combined file.</li>
            </ol>

            <h2>Can I reorder PDF pages?</h2>

            <p>
                Yes. PDFEditorly allows you to upload and merge PDFs in your preferred order.
            </p>

            <h2>Is merging PDFs secure?</h2>

            <p>
                PDFEditorly is designed with privacy in mind. Files are processed securely
                and are not intentionally stored permanently.
            </p>

            <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
                <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
                Try the Merge PDF tool
                </h3>

                <p className="text-[#42695D] dark:text-white/65 mb-4">
                Combine multiple PDF files online directly in your browser.
                </p>

                <a
                href="/tools/merge"
                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                Open Merge PDF Tool
                </a>
            </div>
            </>
        ),
     },
     'how-to-split-pdf-pages': {
        title: 'How to Split PDF Pages',
        subtitle: 'Split pages from PDF documents online.',
        content: (
            <>
            <h2>What does splitting a PDF mean?</h2>

            <p>
                Splitting a PDF means extracting selected pages or ranges into a separate document.
                This is useful for removing unnecessary pages or sharing only part of a document.
            </p>

            <h2>How to split a PDF online</h2>

            <ol>
                <li>Upload your PDF document.</li>
                <li>Select the page range to extract.</li>
                <li>Click Split PDF.</li>
                <li>Download the extracted pages.</li>
            </ol>

            <h2>Common uses</h2>

            <ul>
                <li>Extract invoice pages</li>
                <li>Separate scanned documents</li>
                <li>Share only part of a report</li>
                <li>Reduce document size</li>
            </ul>

            <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
                <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
                Try the Split PDF tool
                </h3>

                <p className="text-[#42695D] dark:text-white/65 mb-4">
                Extract pages from PDF files online in seconds.
                </p>

                <a
                href="/tools/split"
                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                Open Split PDF Tool
                </a>
            </div>
            </>
        ),
        },
    'how-to-password-protect-a-pdf': {
            title: 'How to Password Protect a PDF',
            subtitle: 'Encrypt PDF files online with a password.',
            content: (
                <>
                <h2>Why protect a PDF?</h2>

                <p>
                    Password protection prevents unauthorized access to PDF documents.
                    It is commonly used for invoices, contracts, legal documents and reports.
                </p>

                <h2>How to password protect a PDF</h2>

                <ol>
                    <li>Upload your PDF file.</li>
                    <li>Enter a strong password.</li>
                    <li>Click Protect PDF.</li>
                    <li>Download the encrypted file.</li>
                </ol>

                <h2>Choose a strong password</h2>

                <p>
                    Use a combination of uppercase letters, lowercase letters,
                    numbers and symbols for better protection.
                </p>

                <div className="mt-10 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
                    <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
                    Try the Protect PDF tool
                    </h3>

                    <p className="text-[#42695D] dark:text-white/65 mb-4">
                    Encrypt PDF documents online with password protection.
                    </p>

                    <a
                    href="/tools/protect"
                    className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                    >
                    Open Protect PDF Tool
                    </a>
                </div>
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
  <article className="max-w-3xl">

    {/* Hero card */}
    <div className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-3xl p-8 mb-8">
      <p className="text-sm text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed">
        {article.subtitle}
      </p>
    </div>

        {/* Main content */}
        <div className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-3xl p-8 md:p-10">
            <div
            className="
                space-y-7
                text-[15px]
                leading-8
                text-[#4B4B46]
                dark:text-[#D7D7D2]

                [&_h2]:font-display
                [&_h2]:text-3xl
                [&_h2]:font-bold
                [&_h2]:tracking-[-1px]
                [&_h2]:text-[#1A1A18]
                dark:[&_h2]:text-white
                [&_h2]:mt-12
                [&_h2]:mb-3

                [&_h3]:font-display
                [&_h3]:text-xl
                [&_h3]:font-semibold
                [&_h3]:text-[#1A1A18]
                dark:[&_h3]:text-white
                [&_h3]:mt-8
                [&_h3]:mb-2

                [&_p]:text-[#4B4B46]
                dark:[&_p]:text-[#C9C9C2]

                [&_ol]:list-decimal
                [&_ol]:pl-6
                [&_ol]:space-y-2

                [&_ul]:list-disc
                [&_ul]:pl-6
                [&_ul]:space-y-2

                [&_li]:pl-1
                [&_li]:text-[#4B4B46]
                dark:[&_li]:text-[#C9C9C2]
            "
            >
            {article.content}
            </div>
        </div>
        {/* Bottom CTA */}
        <div className="mt-12 bg-primary-light dark:bg-primary/10 border border-primary-mid dark:border-primary/30 rounded-3xl p-6">
        <h3 className="font-display text-2xl font-bold tracking-[-1px] mb-2">
            Try PDFEditorly tools online
        </h3>

        <p className="text-[#42695D] dark:text-white/65 mb-4">
            Edit, compress, split, convert and protect PDF files directly in your browser.
        </p>

        <a
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
        >
            Open PDF tools
        </a>
        </div>

    </article>
    </StaticPageLayout>
  )
}
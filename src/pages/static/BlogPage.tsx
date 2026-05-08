import StaticPageLayout from './StaticPageLayout'

export default function BlogPage() {
  const posts = [
    'How to Compress PDF Files Online',
    'How OCR Works for Scanned PDFs',
    'PDF vs DOCX: What Is the Difference?',
    'How to Add Watermarks to PDF Files',
  ]

  return (
    <StaticPageLayout
      title="Blog"
      subtitle="Guides and updates about PDF workflows."
    >
      <div className="grid gap-3">
        {posts.map(post => (
          <div
            key={post}
            className="bg-white border border-black/10 rounded-2xl p-5"
          >
            <h2 className="font-semibold mb-1">{post}</h2>
            <p className="text-sm text-[#6B6B67]">
              Coming soon.
            </p>
          </div>
        ))}
      </div>
    </StaticPageLayout>
  )
}
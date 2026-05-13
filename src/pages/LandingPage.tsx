import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText, Droplets, Layers, Scissors, Archive, RefreshCw,
  ScanText, Lock, PenTool, Upload, ArrowRight, Check, Hash,
  FileMinus
} from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import { Helmet } from 'react-helmet-async'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
})

const TOOLS = [
  { icon: <FileText size={22} className="text-primary" />, title: 'PDF Editor', desc: 'Add text, shapes, annotations and signatures directly onto any PDF page.', tag: 'Core', tagStyle: 'badge-green', route: '/tools/edit' },
  { icon: <Layers size={22} className="text-primary" />, title: 'Merge PDFs', desc: 'Combine multiple PDF files into one — reorder pages with drag & drop.', tag: 'Popular', tagStyle: 'badge-green', route: '/tools/merge' },
  { icon: <Scissors size={22} className="text-primary" />, title: 'Split PDF', desc: 'Extract specific pages or ranges and download them as separate files.', tag: 'Core', tagStyle: 'badge-green', route: '/tools/split' },
  { icon: <Archive size={22} className="text-primary" />, title: 'Compress PDF', desc: 'Reduce file size up to 90% while preserving quality for easy sharing.', tag: 'Popular', tagStyle: 'badge-green', route: '/tools/compress' },
  { icon: <RefreshCw size={22} className="text-primary" />, title: 'Convert PDF', desc: 'Convert to and from Word, Excel, PowerPoint, JPG, PNG and more.', tag: 'Core', tagStyle: 'badge-green', route: '/tools/convert' },
  { icon: <ScanText size={22} className="text-primary" />, title: 'OCR', desc: 'Extract text from scanned PDFs and images using AI-powered recognition.', tag: 'AI-powered', tagStyle: 'badge-blue', route: '/tools/ocr' },
  { icon: <Lock size={22} className="text-primary" />, title: 'Protect PDF', desc: 'Password-encrypt your documents and set permissions for printing or copying.', tag: 'New', tagStyle: 'badge-amber', route: '/tools/protect' },
  { icon: <PenTool size={22} className="text-primary" />, title: 'Sign PDF', desc: 'Draw, type or upload your signature and apply it to any document.', tag: 'New', tagStyle: 'badge-amber', route: '/tools/sign' },
  { icon: <Droplets size={22} className="text-primary"/>, title: 'Add Watermark', desc: 'Add custom text watermark to every PDF page.', tag: 'New', tagStyle: 'badge-amber', route: '/tools/watermark' },
  { icon: <Hash size={22} className="text-primary"/>, title: 'Add Page Numbers', desc: 'Add page numbers to ypur PDF.', tag: 'New', tagStyle: 'badge-amber', route: '/tools/numbers' },
  { icon: <FileMinus size={22} className="text-primary"/>, title: 'Delete Pages', desc: 'Remove unwanted pages from your PDF.', tag: 'New', tagStyle: 'badge-amber', route: '/tools/delete' },

]

const STEPS = [
  { num: '1', title: 'Upload your PDF', desc: 'Drag & drop your file or click to browse. Files up to 50 MB are supported. Your data is encrypted in transit.' },
  { num: '2', title: 'Choose an operation', desc: 'Select from our full toolkit — edit, compress, merge, sign, OCR and more. Adjust settings to your needs.' },
  { num: '3', title: 'Download instantly', desc: 'Your processed PDF is ready in seconds. Download it directly or save it to your dashboard.' },
]

const FEATURES = [
  { title: 'Runs in your browser', desc: 'Most operations — merge, split, annotate, sign — happen entirely in your browser using pdf-lib. No file ever leaves your device.' },
  { title: 'Privacy first', desc: 'Files sent to our server for advanced operations are processed temporarily and deleted after processing whenever possible. We never read your documents.' },
  { title: 'Lightning fast', desc: 'Browser-side processing means instant results for common tasks. No upload wait, no queue.' },
  { title: 'One interface, all tools', desc: 'Every operation you need is one click away.' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg dark:bg-[#0F0F0E] min-h-screen text-[#1A1A18] dark:text-white">
      <Helmet>
      <title>Edit, Merge, Compress & Convert PDFs Online Free | PDFEditorly</title>

      <meta
        name="description"
        content="Free online PDF tools to edit, merge, split, compress, convert, sign and watermark PDF files. Fast, secure and easy to use with no installation required."
      />

      <meta property="og:title" content="Edit, Merge, Compress & Convert PDFs Online Free | PDFEditorly" />
      <meta
        property="og:description"
        content="Free online PDF tools to edit, merge, compress, convert and sign PDF files with PDFEditorly."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.pdfeditorly.com/" />

      <link rel="canonical" href="https://www.pdfeditorly.com/" />
    </Helmet>
      <TopBar variant="landing" />

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.055) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
          }}
        />

        <motion.div {...fadeUp(0)} className="flex items-center gap-2 bg-primary-light text-primary-dark px-4 py-1.5 rounded-full text-xs font-semibold border border-primary-mid mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-dot" />
          100% free — no sign-up required
        </motion.div>

        <motion.h1 {...fadeUp(0.1)}  className=" font-display text-5xl md:text-7xl font-semibold tracking-[-2.5px] max-w-4xl leading-[0.92] text-[#111111] dark:text-white">
          Every PDF operation,<br />
          <span className="text-primary">in one place.</span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="text-lg text-[#6B6B67] dark:text-[#A8A89F] max-w-md mt-5 mb-8">
          Edit, compress, merge, split, convert and sign PDF files — fast, private, and completely free.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex gap-3 flex-wrap justify-center">
          <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2 px-7 py-3.5 text-[15px] rounded-xl">
            <Upload size={16} />
            Upload a PDF
          </button>
          <button onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })} className="btn-ghost px-7 py-3.5 text-[15px] rounded-xl">
            See all tools
          </button>
        </motion.div>

        <motion.div {...fadeUp(0.4)} id="editor" className="mt-14 w-full max-w-4xl scroll-mt-20">
          <div className="bg-white dark:bg-[#171714] rounded-3xl border border-black/[0.14] dark:border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.10),0_0_0_0.5px_rgba(0,0,0,0.07)] overflow-hidden">
            <div className="h-11 bg-bg dark:bg-[#0F0F0E] border-b border-black/10 dark:border-white/10 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F09595]" />
              <div className="w-3 h-3 rounded-full bg-[#FAC775]" />
              <div className="w-3 h-3 rounded-full bg-[#9FE1CB]" />
              <div className="mx-auto bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded px-4 py-0.5 font-mono text-[10px] text-[#6B6B67] dark:text-[#A8A89F]">
                pdfeditorly.com/editor
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[190px_1fr_230px] min-h-72">
              <div className="hidden md:flex border-r border-black/10 dark:border-white/10 p-2.5 flex-col gap-1 bg-white dark:bg-[#171714] overflow-hidden">
                <p className="text-[9px] font-semibold uppercase tracking-widest text-[#A8A89F] px-2 pt-1 pb-0.5">Editing</p>
                {[
                  ['✏️', 'Annotate', true],
                  ['T', 'Text', false],
                  ['✍', 'Signature', false, 'New'],
                  ['⬛', 'Shapes', false],
                ].map(([ic, lbl, on, badge]) => (
                  <div key={lbl as string} className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] ${on ? 'bg-primary-light text-primary-dark font-medium' : 'text-[#6B6B67] dark:text-[#A8A89F]'}`}>
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${on ? 'bg-primary-mid' : 'bg-canvas'}`}>{ic}</span>
                    {lbl}
                    {badge && <span className="ml-auto text-[8px] font-semibold bg-warn text-[#7A5500] px-1.5 rounded-full">{badge}</span>}
                  </div>
                ))}

                <p className="text-[9px] font-semibold uppercase tracking-widest text-[#A8A89F] px-2 pt-2 pb-0.5">Operations</p>
                {[
                  ['🗜', 'Compress', false],
                  ['🔀', 'Merge', false],
                  ['🔍', 'OCR', false, 'AI'],
                ].map(([ic, lbl, on, badge]) => (
                  <div key={lbl as string} className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] ${on ? 'bg-primary-light text-primary-dark font-medium' : 'text-[#6B6B67] dark:text-[#A8A89F]'}`}>
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${on ? 'bg-primary-mid' : 'bg-canvas'}`}>{ic}</span>
                    {lbl}
                    {badge && <span className="ml-auto text-[8px] font-semibold bg-primary-light text-primary-dark px-1.5 rounded-full">{badge}</span>}
                  </div>
                ))}
              </div>

              <div className="bg-canvas dark:bg-[#111110] flex flex-col items-center p-2.5 gap-2">
                <div className="flex items-center gap-1 bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-lg px-2 py-1 w-full shadow-sm">
                  {['↖', 'T', 'H'].map((b) => (
                    <div key={b} className={`w-6 h-6 rounded flex items-center justify-center text-[10px] ${b === '↖' ? 'bg-primary-light text-primary-dark' : 'text-[#6B6B67] dark:text-[#A8A89F]'}`}>{b}</div>
                  ))}
                  <div className="w-px h-3.5 bg-black/15 mx-1" />
                  {['B', 'I', 'U'].map((b) => (
                    <div key={b} className="w-6 h-6 rounded flex items-center justify-center text-[10px] text-[#6B6B67] dark:text-[#A8A89F]">{b}</div>
                  ))}
                  <span className="ml-auto font-mono text-[9px] text-[#6B6B67] dark:text-[#A8A89F]">1 / 4</span>
                </div>

                <div className="bg-white dark:bg-[#171714] rounded border border-black/10 dark:border-white/10 h-56 w-full p-4 relative shadow-sm">
                  <div className="h-2 w-1/2 bg-[#D0CEC4] rounded mb-2.5" />
                  <div className="h-1.5 bg-[#E8E6DE] rounded mb-2" />
                  <div className="h-1.5 bg-[rgba(239,159,27,0.28)] rounded mb-2 w-4/5" />
                  <div className="h-1.5 bg-[#E8E6DE] rounded mb-2 w-2/3" />
                  <div className="h-1.5 bg-[#E8E6DE] rounded mb-2" />
                  <div className="h-1.5 bg-[#E8E6DE] rounded w-2/5" />
                  <div className="absolute top-4 right-3 w-24 bg-warn border border-[#FAC775] rounded-lg p-1.5 text-[8px] text-[#7A5500] leading-relaxed">
                    Review this section ✏
                  </div>
                  <div className="absolute bottom-3 right-3 border-2 border-dashed border-[#C0BDB4] rounded-lg px-3 py-1.5 text-[8px] text-[#A8A89F]">
                    ✍ Add signature
                  </div>
                </div>
              </div>

              <div className="hidden md:flex border-l border-black/10 dark:border-white/10 p-2.5 flex-col gap-2 bg-white dark:bg-[#171714] overflow-hidden">
                <div className="bg-primary-light rounded-lg px-3 py-2 text-[11px] text-primary-dark font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-dot" />
                  Ready to edit
                </div>

                {[
                  { title: 'Text properties', rows: [['Font', 'Helvetica'], ['Size', '14px'], ['Color', '■ Black']] },
                  { title: 'Compression', rows: [['Original', '1.4 MB'], ['Estimated', '~380 KB']], bar: true },
                  { title: 'Document info', rows: [['Pages', '4'], ['Format', 'A4']] },
                ].map((panel) => (
                  <div key={panel.title} className="border border-black/10 dark:border-white/10 rounded-lg overflow-hidden">
                    <div className="px-2.5 py-1.5 bg-bg dark:bg-[#0F0F0E] text-[10px] font-medium text-[#6B6B67] dark:text-[#A8A89F] border-b border-black/10 dark:border-white/10">{panel.title}</div>
                    <div className="p-2.5 flex flex-col gap-1.5">
                      {panel.rows.map(([l, v]) => (
                        <div key={l} className="flex justify-between text-[10px]">
                          <span className="text-[#6B6B67] dark:text-[#A8A89F]">{l}</span>
                          <span className={`font-medium ${v === '~380 KB' ? 'text-primary' : ''}`}>{v}</span>
                        </div>
                      ))}
                      {panel.bar && (
                        <div className="mt-1">
                          <div className="h-1 bg-[#E8E6DE] rounded-full overflow-hidden">
                            <div className="h-full w-[73%] bg-primary rounded-full" />
                          </div>
                          <p className="text-[9px] text-[#6B6B67] dark:text-[#A8A89F] mt-1">73% size reduction</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="tools" className="py-24 px-6 bg-white dark:bg-[#171714] scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">All tools</p>
            <h2 className="font-display text-4xl font-bold tracking-[-1.5px] mx-auto">Everything your PDFs need.</h2>
            <p className="text-[#6B6B67] dark:text-[#A8A89F] text-base mt-3 max-w-md mx-auto">
              One platform, all operations — no installs, no account required for basic use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {TOOLS.map((tool, i) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                onClick={() => navigate(tool.route)}
                className="group bg-bg dark:bg-[#0F0F0E] border border-black/10 dark:border-white/10 rounded-2xl p-5 cursor-pointer relative overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                <div className="w-11 h-11 bg-primary-light rounded-xl flex items-center justify-center mb-4">
                  {tool.icon}
                </div>
                <h3 className="font-display text-[15px] font-semibold mb-1.5">{tool.title}</h3>
                <p className="text-[12px] text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed">{tool.desc}</p>
                <span className={`badge ${tool.tagStyle} inline-block mt-3`}>{tool.tag}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-24 px-6 bg-bg dark:bg-[#0F0F0E] scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <p className="section-label">How it works</p>
          <h2 className="font-display text-4xl font-bold tracking-[-1.5px] mb-4">Three steps, that's it.</h2>
          <p className="text-[#6B6B67] dark:text-[#A8A89F] mb-14 max-w-md">No account required for most operations. Just upload, process, download.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            <div className="absolute top-6 left-[calc(16.5%+28px)] right-[calc(16.5%+28px)] h-px bg-black/[0.12] hidden md:block" />
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div className="w-14 h-14 rounded-full border border-black/[0.18] dark:border-white/10 bg-white dark:bg-[#171714] flex items-center justify-center font-display text-xl font-bold text-primary mb-5 relative z-10">
                  {step.num}
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-[13px] text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white dark:bg-[#171714]">
        <div className="max-w-5xl mx-auto">
          <p className="section-label">Why PDFEditorly</p>
          <h2 className="font-display text-4xl font-bold tracking-[-1.5px] mb-12">Built differently.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-bg dark:bg-[#0F0F0E] border border-black/10 dark:border-white/10 rounded-2xl p-6 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Check size={15} className="text-primary" />
                  <h3 className="font-display text-[16px] font-semibold">{f.title}</h3>
                </div>
                <p className="text-[13px] text-[#6B6B67] dark:text-[#A8A89F] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 px-6 bg-bg dark:bg-[#0F0F0E] scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold tracking-[-1.5px] mx-auto">Free to use.</h2>
            <p className="text-[#6B6B67] dark:text-[#A8A89F] mt-3 max-w-sm mx-auto text-center">
              PDFEditorly is free for everyone. No sign-up required. Remove ads option in progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="bg-white dark:bg-[#171714] border border-black/10 dark:border-white/10 rounded-2xl p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Free</p>
              <p className="font-display text-5xl font-extrabold tracking-[-2px]">$0</p>
              <p className="text-sm text-[#6B6B67] dark:text-[#A8A89F] mb-6">forever, no card needed</p>
              <ul className="space-y-2.5 mb-6">
                {['All core PDF tools', 'Browser-side processing', 'Files up to 20 MB', 'No account required', 'Ads supported'].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-[#6B6B67] dark:text-[#A8A89F]">
                    <Check size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/dashboard')} className="w-full py-2.5 border border-black/[0.18] dark:border-white/10 rounded-lg text-sm font-medium hover:bg-black/[0.03] transition-colors">
                Get started
              </button>
            </div>

            <div className="bg-[#1A1A18] text-white rounded-2xl p-7 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-semibold px-3 py-1 rounded-full">
                Remove ads
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-mid mb-3">Pro</p>
              <p className="font-display text-2xl font-extrabold tracking-[-2px]">Not available</p>
              <p className="text-sm text-white/50 mb-6"></p>
              <ul className="space-y-2.5 mb-6">
                {['Everything in Free', 'No ads', 'Files up to 100 MB', 'Unlimited operations', 'File history & dashboard', 'Priority processing'].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-white/75">
                    <Check size={14} className="text-primary-mid mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2.5 bg-white dark:bg-[#171714] text-[#1A1A18] rounded-lg text-sm font-medium hover:bg-white dark:bg-[#171714]/90 transition-colors">
                In progress →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white dark:bg-[#171714] text-center">
        <p className="section-label">Get started</p>
        <h2 className="font-display text-4xl font-bold tracking-[-1.5px] mx-auto mb-4">Ready to simplify your PDF workflow?</h2>
        <p className="text-[#6B6B67] dark:text-[#A8A89F] mb-8 max-w-sm mx-auto">Upload your first file for free — no sign-up needed.</p>

        <div className="flex gap-3 justify-center flex-wrap">
          <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2 px-7 py-3.5 text-[15px] rounded-xl">
            <Upload size={16} />
            Upload a PDF
          </button>
          <button onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })} className="btn-ghost px-7 py-3.5 text-[15px] rounded-xl flex items-center gap-2">
            View all tools <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <footer className="bg-[#1A1A18] text-white/55 px-8 py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[200px_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-lg text-white mb-3">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="1" width="10" height="13" rx="2" fill="white" opacity="0.9" />
                  <path d="M5 6h6M5 8.5h5M5 11h4" stroke="#1D9E75" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
              PDFEditorly
            </div>
            <p className="text-[12px] leading-relaxed max-w-[180px]">
              Every PDF operation, in one beautifully simple place.
            </p>
          </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Tools',
              links: [
                { label: 'PDF Editor', href: '/tools/edit' },
                { label: 'Merge PDF', href: '/tools/merge' },
                { label: 'Split PDF', href: '/tools/split' },
                { label: 'Compress PDF', href: '/tools/compress' },
                { label: 'Convert PDF', href: '/tools/convert' },
                { label: 'Watermark PDF', href: '/tools/watermark' },
                { label: 'Delete Pages', href: '/tools/delete' },
                { label: 'Sign PDF', href: '/tools/sign' },
                { label: 'OCR', href: '/tools/ocr' },
              ],
            },
            {
              title: 'Product',
              links: [
                { label: 'How it works', href: '/about' },
                { label: 'Changelog', href: '/changelog' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Contact', href: '/contact' },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-3 font-sans">
                {col.title}
              </h4>

              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-xs text-white/45 mb-2 hover:text-white/80 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        </div>

        <div className="max-w-5xl mx-auto mt-10 pt-5 border-t border-white/10 flex justify-between text-[11px]">
          <span>© 2026 PDFEditorly. All rights reserved. By using PDFEditorly, you agree to our Terms and Privacy Policy.</span>
        </div>
      </footer>
    </div>
  )
}
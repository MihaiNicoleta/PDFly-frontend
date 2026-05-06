import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Trash2, Check } from 'lucide-react'

interface Props {
  onSave: (dataUrl: string) => void
  onClose: () => void
}

export default function SignaturePad({ onSave, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasDrawn, setHasDrawn] = useState(false)
  const [mode, setMode] = useState<'draw' | 'type'>('draw')
  const [typedSig, setTypedSig] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#1A1A18'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [mode])

  function getPos(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      }
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    }
  }

  function startDraw(e: React.MouseEvent | React.TouchEvent) {
    const ctx = canvasRef.current!.getContext('2d')!
    const pos = getPos(e)
    ctx.beginPath()
    ctx.moveTo(pos.x, pos.y)
    setIsDrawing(true)
    setHasDrawn(true)
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing) return
    const ctx = canvasRef.current!.getContext('2d')!
    const pos = getPos(e)
    ctx.lineTo(pos.x, pos.y)
    ctx.stroke()
  }

  function stopDraw() { setIsDrawing(false) }

  function clear() {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    setHasDrawn(false)
  }

  function save() {
    if (mode === 'draw') {
      onSave(canvasRef.current!.toDataURL('image/png'))
    } else {
      // render typed signature on canvas
      const canvas = canvasRef.current!
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = `italic 42px 'DM Sans', cursive`
      ctx.fillStyle = '#1A1A18'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(typedSig, canvas.width / 2, canvas.height / 2)
      onSave(canvas.toDataURL('image/png'))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-lg w-full max-w-md overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-black/10">
          <h3 className="font-display text-base font-semibold">Add signature</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/[0.06] text-[#6B6B67]">
            <X size={16} />
          </button>
        </div>

        {/* Mode tabs */}
        <div className="flex gap-1 p-3 bg-bg border-b border-black/10">
          {(['draw','type'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize
                ${mode === m ? 'bg-white border border-black/10 shadow-sm text-[#1A1A18]' : 'text-[#6B6B67] hover:text-[#1A1A18]'}`}
            >
              {m === 'draw' ? '✍ Draw' : 'Aa Type'}
            </button>
          ))}
        </div>

        <div className="p-5">
          {mode === 'draw' ? (
            <>
              <div className="border-2 border-dashed border-black/15 rounded-xl overflow-hidden bg-[#FAFAF8] mb-3">
                <canvas
                  ref={canvasRef}
                  width={480}
                  height={160}
                  className="w-full cursor-crosshair touch-none"
                  onMouseDown={startDraw}
                  onMouseMove={draw}
                  onMouseUp={stopDraw}
                  onMouseLeave={stopDraw}
                  onTouchStart={startDraw}
                  onTouchMove={draw}
                  onTouchEnd={stopDraw}
                />
              </div>
              <p className="text-xs text-center text-[#6B6B67] mb-4">Draw your signature above</p>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Type your name"
                value={typedSig}
                onChange={e => { setTypedSig(e.target.value); setHasDrawn(e.target.value.length > 0) }}
                className="input-field text-xl italic text-center mb-3"
                style={{ fontFamily: "'DM Sans', cursive" }}
              />
              <canvas ref={canvasRef} width={480} height={1} className="hidden" />
            </>
          )}

          <div className="flex gap-2">
            {mode === 'draw' && (
              <button onClick={clear} className="btn-ghost flex items-center gap-1.5 px-3 py-2 text-sm">
                <Trash2 size={14}/> Clear
              </button>
            )}
            <button
              onClick={save}
              disabled={!hasDrawn && typedSig.length === 0}
              className="btn-primary flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm disabled:opacity-40"
            >
              <Check size={15}/> Apply signature
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

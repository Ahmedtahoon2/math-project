import React, { useEffect, useRef, useState } from 'react';

export default function ScratchpadCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#1F2937');
  const [eraser, setEraser] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = eraser ? '#FFFFFF' : color;
    ctx.lineWidth = eraser ? 18 : 2.5;
    setDrawing(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onPointerUp = () => setDrawing(false);

  const clearBoard = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-[var(--crimson-text)]">سبورة المسودة للحل السريع</span>
        <div className="flex items-center gap-1.5">
          {[
            { c: '#1F2937', label: 'أسود' },
            { c: '#8F1A1D', label: 'أحمر' },
            { c: '#1E3A8A', label: 'أزرق' },
          ].map((pen) => (
            <button
              key={pen.c}
              type="button"
              onClick={() => {
                setEraser(false);
                setColor(pen.c);
              }}
              className={`h-6 w-6 rounded-full border-2 ${
                !eraser && color === pen.c ? 'border-amber-500 scale-110' : 'border-zinc-300'
              }`}
              style={{ backgroundColor: pen.c }}
              title={pen.label}
            />
          ))}
          <button
            type="button"
            onClick={() => setEraser((v) => !v)}
            className={`rounded-md px-2 py-1 text-[11px] font-bold ${
              eraser ? 'bg-[#8F1A1D] text-white' : 'border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
            }`}
          >
            ممحاة
          </button>
          <button
            type="button"
            onClick={clearBoard}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-bold hover:border-[#8F1A1D]"
          >
            مسح الكل
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={760}
        height={240}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-full touch-none rounded-lg border border-[var(--border-strong)] bg-white cursor-crosshair"
      />
    </div>
  );
}

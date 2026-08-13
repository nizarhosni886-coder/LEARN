import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useStudyTools } from '@/context/StudyToolsContext';

export function Scratchpad() {
  const { t } = useI18n();
  const { scratchpadKey } = useStudyTools();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [notes, setNotes] = useState('');
  const drawing = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem(`scratchpad_notes_${scratchpadKey}`);
    if (saved) setNotes(saved);
  }, [scratchpadKey]);

  useEffect(() => {
    localStorage.setItem(`scratchpad_notes_${scratchpadKey}`, notes);
  }, [notes, scratchpadKey]);

  const getCtx = () => canvasRef.current?.getContext('2d') ?? null;

  const startDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = getCtx();
    if (!ctx) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = getCtx();
    if (!ctx) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    ctx.lineWidth = tool === 'eraser' ? 16 : 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = tool === 'eraser' ? '#f8fafc' : '#3b82f6';
    if (document.documentElement.classList.contains('dark') && tool === 'eraser') {
      ctx.strokeStyle = '#0f172a';
    }
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const endDraw = () => { drawing.current = false; };

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx?.scale(dpr, dpr);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button type="button" onClick={() => setTool('pen')} className={`px-3 py-1 rounded-lg text-xs font-medium ${tool === 'pen' ? 'bg-primary-600 text-white' : 'bg-surface-muted'}`}>{t('tools.pen')}</button>
        <button type="button" onClick={() => setTool('eraser')} className={`px-3 py-1 rounded-lg text-xs font-medium ${tool === 'eraser' ? 'bg-primary-600 text-white' : 'bg-surface-muted'}`}>{t('tools.eraser')}</button>
        <button type="button" onClick={clearCanvas} className="px-3 py-1 rounded-lg text-xs font-medium bg-surface-muted">{t('tools.clear')}</button>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full rounded-xl border bg-white dark:bg-slate-900 cursor-crosshair touch-none"
        style={{ height: 180, borderColor: 'var(--border)' }}
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={endDraw}
        onMouseLeave={endDraw}
      />
      <div>
        <label className="text-xs font-medium text-content-muted">{t('tools.notes')}</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t('tools.notesPlaceholder')}
          className="input min-h-[80px] font-mono text-sm mt-1"
        />
      </div>
    </div>
  );
}

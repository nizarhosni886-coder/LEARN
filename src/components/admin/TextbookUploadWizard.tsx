import { useState } from 'react';
import { BookOpen, Loader2, Upload } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { supabase } from '@/lib/supabase';
import { proposeCurriculumFromPdf } from '@/lib/pdf/textbook-proposal';
import { TEXTBOOK_TEMPLATES, getTextbookTemplate } from '@/lib/pdf/textbook-templates';
import type { TextbookTemplate } from '@/lib/pdf/textbook-proposal';
import { stageCurriculumDraftImport } from '@/lib/import/ingestion';
import type { ImportPayload } from '@/lib/import/schema';

export function TextbookUploadWizard({ onStaged }: { onStaged?: (jobId: string) => void }) {
  const { profile } = useAuth();
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [templateId, setTemplateId] = useState<TextbookTemplate>('chemistry');
  const [subjectSlug, setSubjectSlug] = useState('chimie');
  const [subjectName, setSubjectName] = useState('Chimie');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ImportPayload | null>(null);

  const applyTemplate = (id: TextbookTemplate) => {
    setTemplateId(id);
    const tpl = getTextbookTemplate(id);
    if (tpl) {
      setSubjectSlug(tpl.subjectSlug);
      setSubjectName(tpl.subjectName);
    }
  };

  const buildLocalProposal = (): ImportPayload => {
    const tpl = getTextbookTemplate(templateId)!;
    return proposeCurriculumFromPdf({
      fileName: file?.name ?? 'manual.pdf',
      pages: [],
      ocrNeeded: tpl.ocrLikely ?? false,
      template: templateId,
      subjectSlug,
      subjectName,
      chapterDefs: tpl.chapters,
      sourceDocument: tpl.sourceDocument,
    });
  };

  const handleAnalyze = async () => {
    if (!file || !profile) return;
    setBusy(true);
    setError(null);
    setMessage(null);
    setPreview(null);

    try {
      const path = `${profile.id}/${Date.now()}-${file.name}`;
      const { error: upErr } = await supabase.storage.from('textbook-uploads').upload(path, file, {
        contentType: 'application/pdf',
        upsert: false,
      });
      if (upErr) throw upErr;

      const tpl = getTextbookTemplate(templateId)!;
      let payload: ImportPayload = buildLocalProposal();

      try {
        const { data, error: fnErr } = await supabase.functions.invoke('parse-textbook', {
          body: {
            storagePath: path,
            fileName: file.name,
            subjectSlug,
            subjectName,
            sourceDocument: tpl.sourceDocument,
            chapterDefs: tpl.chapters,
            ocrLikely: tpl.ocrLikely ?? false,
          },
        });
        if (!fnErr && data?.payload) {
          payload = data.payload as ImportPayload;
          setMessage(t('admin.textbookParsed', { pages: String(data.pageCount ?? '?') }));
        }
      } catch {
        setMessage(t('admin.textbookFallback'));
      }

      setPreview(payload);
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setBusy(false);
    }
  };

  const handleStage = async () => {
    if (!preview || !profile) return;
    setBusy(true);
    setError(null);
    try {
      const tpl = getTextbookTemplate(templateId)!;
      const result = await stageCurriculumDraftImport(preview, {
        name: `Manuel PDF — ${file?.name ?? subjectName}`,
        document_ref: tpl.sourceDocument,
        extraction_status: tpl.ocrLikely ? 'partial' : 'extracted',
        verification_state: tpl.ocrLikely ? 'unverified' : 'unknown',
      }, profile.id);
      setMessage(t('admin.textbookStaged', { count: String(result.itemCount) }));
      onStaged?.(result.jobId);
      setPreview(null);
      setFile(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setBusy(false);
    }
  };

  const chapterCount = preview?.subjects?.[0]?.chapters?.length ?? 0;

  return (
    <div className="rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5 p-4 space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        <h3 className="font-semibold text-content">{t('admin.textbookWizardTitle')}</h3>
      </div>
      <p className="text-sm text-content-muted">{t('admin.textbookWizardHelp')}</p>
      {templateId === 'language' && (
        <p className="text-sm rounded-lg border border-amber-200 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-100 px-3 py-2">
          {t('admin.languageWizardBanner')}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="font-medium text-content block mb-1">{t('admin.textbookTemplate')}</span>
          <select
            className="input"
            value={templateId}
            onChange={(e) => applyTemplate(e.target.value as TextbookTemplate)}
          >
            {TEXTBOOK_TEMPLATES.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>{tpl.label}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="font-medium text-content block mb-1">PDF</span>
          <input
            type="file"
            accept="application/pdf"
            className="input text-xs"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>
        <label className="text-sm">
          <span className="font-medium text-content block mb-1">{t('admin.textbookSubjectSlug')}</span>
          <input className="input font-mono text-xs" value={subjectSlug} onChange={(e) => setSubjectSlug(e.target.value)} />
        </label>
        <label className="text-sm">
          <span className="font-medium text-content block mb-1">{t('admin.textbookSubjectName')}</span>
          <input className="input" value={subjectName} onChange={(e) => setSubjectName(e.target.value)} />
        </label>
      </div>

      {preview && (
        <div className="rounded-lg border border-border bg-surface p-3 text-sm space-y-2">
          <p className="font-medium text-content">{t('admin.textbookPreview')}</p>
          <ul className="text-content-muted space-y-1 max-h-40 overflow-y-auto">
            {preview.subjects?.[0]?.chapters?.map((ch) => (
              <li key={ch.slug}>· {ch.name} <span className="text-content-subtle">({ch.slug})</span></li>
            ))}
          </ul>
          <p className="text-xs text-content-subtle">{chapterCount} chapitre(s) proposé(s)</p>
        </div>
      )}

      {message && <p className="text-sm text-success-600">{message}</p>}
      {error && <p className="text-sm text-error-600">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => void handleAnalyze()} disabled={busy || !file} className="btn-secondary">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {t('admin.textbookAnalyze')}
        </button>
        {preview && (
          <button type="button" onClick={() => void handleStage()} disabled={busy} className="btn-primary">
            {t('admin.textbookStageReview')}
          </button>
        )}
      </div>
    </div>
  );
}

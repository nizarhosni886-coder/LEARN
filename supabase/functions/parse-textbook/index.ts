/**
 * Parse uploaded textbook PDF → proposed curriculum ImportPayload (staged for review).
 * Deploy: supabase functions deploy parse-textbook
 */
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4';
import pdf from 'npm:pdf-parse@1.1.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ChapterDef {
  slug: string;
  name: string;
  manualStart: number;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

function detectChapterHeadings(pages: string[]): Array<{ page: number; title: string }> {
  const hits: Array<{ page: number; title: string }> = [];
  for (let i = 0; i < pages.length; i++) {
    const t = pages[i] ?? '';
    const m = t.match(/(?:Chapitre|Chapter|CHAPITRE)\s+(\d+)[:\s\-–]+(.{4,60})/i);
    if (m) hits.push({ page: i + 1, title: m[2].trim() });
  }
  return hits;
}

function buildPayload(input: {
  fileName: string;
  pages: string[];
  ocrNeeded: boolean;
  subjectSlug: string;
  subjectName: string;
  chapterDefs: ChapterDef[];
  sourceDocument: string;
}) {
  const verification = input.ocrNeeded ? 'ocr_unverified' : 'structure_only';
  return {
    version: 1,
    source: {
      name: `Import PDF — ${input.fileName}`,
      type: 'textbook',
      is_official: false,
    },
    subjects: [{
      slug: input.subjectSlug,
      name: input.subjectName,
      description: `Import proposé depuis ${input.fileName}`,
      chapters: input.chapterDefs.map((ch, ci) => {
        const next = input.chapterDefs[ci + 1];
        const pageEnd = next ? next.manualStart - 1 : null;
        return {
          slug: ch.slug,
          name: ch.name,
          description: `Chapitre proposé — ${input.sourceDocument}, p. ${ch.manualStart}${pageEnd ? `–${pageEnd}` : '+'}`,
          sort_order: ci + 1,
          topics: [{
            slug: `${ch.slug}-topic`,
            name: ch.name,
            concepts: [{
              slug: slugify(ch.name) || `${ch.slug}-intro`,
              name: ch.name,
              description: 'Concept proposé — vérification admin requise.',
              lessons: [{
                slug: 'cours-principal',
                title: ch.name,
                summary: `Structure depuis ${input.fileName}`,
                blocks: [
                  { block_type: 'heading', sort_order: 1, data: { text: ch.name, level: 2 } },
                  {
                    block_type: 'explanation',
                    sort_order: 2,
                    data: {
                      text: `Contenu proposé automatiquement. ${input.ocrNeeded ? '⚠ OCR non vérifié.' : 'Extraire le contenu pédagogique depuis le manuel.'}`,
                    },
                  },
                  {
                    block_type: 'source_reference',
                    sort_order: 3,
                    data: {
                      document: input.sourceDocument,
                      pages: pageEnd ? `pp. ${ch.manualStart}–${pageEnd}` : `p. ${ch.manualStart}+`,
                      verification_state: verification,
                    },
                  },
                ],
              }],
            }],
          }],
        };
      }),
    }],
  };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const {
      storagePath,
      fileName,
      subjectSlug,
      subjectName,
      sourceDocument,
      chapterDefs,
      ocrLikely,
    } = await req.json();

    if (!storagePath || !subjectSlug || !Array.isArray(chapterDefs)) {
      return new Response(JSON.stringify({ error: 'Paramètres manquants' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: fileData, error: dlErr } = await supabase.storage
      .from('textbook-uploads')
      .download(storagePath);
    if (dlErr || !fileData) {
      return new Response(JSON.stringify({ error: dlErr?.message ?? 'Fichier introuvable' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const buffer = new Uint8Array(await fileData.arrayBuffer());
    const parsed = await pdf(Buffer.from(buffer));
    const fullText: string = parsed.text ?? '';
    const pageCount = parsed.numpages ?? 1;
    const pages: string[] = [];
    const chunkSize = Math.max(1, Math.ceil(fullText.length / pageCount));
    for (let i = 0; i < pageCount; i++) {
      pages.push(fullText.slice(i * chunkSize, (i + 1) * chunkSize));
    }

    const detected = detectChapterHeadings(pages);
    let defs: ChapterDef[] = chapterDefs as ChapterDef[];
    if (detected.length >= 2) {
      defs = detected.map((d, i) => ({
        slug: slugify(d.title) || `ch-${i + 1}`,
        name: d.title,
        manualStart: d.page,
      }));
    }

    const ocrNeeded = Boolean(ocrLikely) || fullText.trim().length < 200;
    const payload = buildPayload({
      fileName: fileName ?? storagePath,
      pages,
      ocrNeeded,
      subjectSlug,
      subjectName: subjectName ?? subjectSlug,
      chapterDefs: defs,
      sourceDocument: sourceDocument ?? fileName ?? 'PDF',
    });

    return new Response(JSON.stringify({ payload, pageCount, detectedChapters: detected.length }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Erreur parse-textbook';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  divisions as seedDivisions,
  events as seedEvents,
  posts as seedPosts,
  workPrograms as seedPrograms,
  type Division,
  type ForkomEvent,
  type Post,
  type WorkProgram,
} from './content';

export function supabaseServer(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

type Content = { divisions: Division[]; programs: WorkProgram[]; events: ForkomEvent[]; posts: Post[] };

const seed: Content = { divisions: seedDivisions, programs: seedPrograms, events: seedEvents, posts: seedPosts };

/** Reads published content from Supabase; each table falls back to seed data so the page never breaks. */
export async function getContent(): Promise<Content> {
  const db = supabaseServer();
  if (!db) return seed;

  const [d, p, e, b] = await Promise.all([
    db.from('divisions').select('slug,name,tagline,description,focus,lead,goals,icon').eq('published', true).order('sort_order'),
    db.from('work_programs').select('slug,title,description,image,year').eq('published', true).order('year', { ascending: false }),
    db.from('events').select('slug,title,kind,date,status,description,href,href_label').eq('published', true).order('date', { ascending: false }),
    db.from('posts').select('slug,title,category,date,author,excerpt,href').eq('published', true).order('date', { ascending: false }).limit(6),
  ]);

  return {
    divisions: (d.data?.length ? d.data : seed.divisions) as Division[],
    programs: (p.data?.length ? p.data : seed.programs) as WorkProgram[],
    events: (e.data?.length ? e.data.map((r) => ({ ...r, hrefLabel: r.href_label })) : seed.events) as ForkomEvent[],
    posts: (b.data?.length ? b.data : seed.posts) as Post[],
  };
}

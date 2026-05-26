import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDir = path.join(__dirname, '..', 'content');

export interface NoteMeta {
  slug: string;
  title: string;
  date: string | null;
  tags: string[];
  excerpt: string;
}

export interface Note extends NoteMeta {
  content: string;
  htmlContent?: string;
}

export function getAllNotes(): Note[] {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const files = fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith('.md'));

  const notes = files.map((filename) => {
    const slug = filename.replace(/\.md$/, '');
    const filePath = path.join(contentDir, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title || slug,
      date: data.date || null,
      tags: data.tags || [],
      content,
      excerpt: content.slice(0, 200).replace(/\n/g, ' ') + '…',
    };
  });

  return notes.sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });
}

export function getNoteBySlug(slug: string): Note | null {
  const filePath = path.join(contentDir, `${slug}.md`);

  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  return {
    slug,
    title: data.title || slug,
    date: data.date || null,
    tags: data.tags || [],
    content,
    excerpt: content.slice(0, 200).replace(/\n/g, ' ') + '…',
  };
}

export async function renderMarkdown(md: string): Promise<string> {
  const { remark } = await import('remark');
  const html = await import('remark-html');
  const result = await remark().use(html.default).process(md);
  return result.toString();
}

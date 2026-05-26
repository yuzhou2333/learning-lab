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

import express from 'express';
import cors from 'cors';
import { getAllNotes, getNoteBySlug, renderMarkdown } from './notes';

const app = express();
const PORT = 3001;

app.use(cors());

app.get('/api/notes', (_req, res) => {
  const notes = getAllNotes();
  const summaries = notes.map(({ content, ...meta }) => meta);
  res.json(summaries);
});

app.get('/api/notes/:slug', async (req, res) => {
  const note = getNoteBySlug(req.params.slug);
  if (!note) {
    res.status(404).json({ error: '笔记不存在' });
    return;
  }

  const htmlContent = await renderMarkdown(note.content);
  res.json({ ...note, htmlContent });
});

app.listen(PORT, () => {
  console.log(`后端已启动: http://localhost:${PORT}`);
  console.log(`试试看: http://localhost:${PORT}/api/notes`);
});

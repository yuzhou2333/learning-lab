import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { NoteMeta } from '../types';

export default function HomePage() {
  const [notes, setNotes] = useState<NoteMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/notes')
      .then((res) => res.json())
      .then((data) => {
        setNotes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('获取笔记失败:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-10">
        <p className="text-gray-500">加载中…</p>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8 tracking-tight">知识库</h1>

      {notes.length === 0 ? (
        <p className="text-gray-500">还没有笔记，把 .md 文件放到 content/ 目录试试。</p>
      ) : (
        <ul className="space-y-4">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                to={`/notes/${note.slug}`}
                className="block p-5 border border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-sm transition-all"
              >
                <h2 className="text-lg font-semibold text-gray-900">{note.title}</h2>
                {note.date && (
                  <time className="text-sm text-gray-500 mt-1 block">{note.date}</time>
                )}
                {note.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {note.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{note.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

import React, { useMemo, useState } from 'react';
import { usePosts } from '../context/PostsContext';
import PostCard from '../components/PostCard';

const Home: React.FC = () => {
  const { posts } = usePosts();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return posts;
    return posts.filter(p => p.title.toLowerCase().includes(qq));
  }, [q, posts]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl">Danh sách bài viết ({posts.length})</h2>
        <div>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Tìm theo tiêu đề" className="border px-2 py-1" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  );
};

export default Home;

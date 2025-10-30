import React, { useMemo, useState } from 'react';
import { usePosts } from '../context/PostsContext';
import PostCard from './PostCard';

const PostList: React.FC = () => {
  const { posts } = usePosts();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(p => p.title.toLowerCase().includes(q));
  }, [search, posts]);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Danh sách bài viết ({filtered.length})
        </h2>
        <input
          type="text"
          placeholder="Tìm theo tiêu đề..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-2 py-1"
        />
      </div>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {filtered.length > 0 ? (
          filtered.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p>Không có bài viết nào phù hợp.</p>
        )}
      </div>
    </div>
  );
};

export default PostList;

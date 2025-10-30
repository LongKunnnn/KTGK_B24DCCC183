import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getPost, deletePost } = usePosts();
  const navigate = useNavigate();

  const post = id ? getPost(id) : undefined;

  if (!post) {
    return <div className="p-4 text-red-600">Không tìm thấy bài viết!</div>;
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      alert('Đã xóa bài viết!');
      navigate('/posts');
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/posts')}
        className="border px-3 py-1 rounded mb-3"
      >
        ← Quay lại
      </button>

      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-600 mb-2">
        Tác giả: {post.author} • Ngày đăng: {new Date(post.createdAt).toLocaleDateString()}  
      </p>
      <p className="text-sm italic mb-3">Thể loại: {post.category}</p>

      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-64 object-cover rounded mb-4"
      />

      <div className="whitespace-pre-line leading-relaxed mb-6">
        {post.content}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => navigate(`/posts/edit/${post.id}`)}
          className="px-3 py-1 border rounded bg-yellow-200 hover:bg-yellow-300"
        >
          ✏️ Chỉnh sửa
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 border rounded bg-red-200 hover:bg-red-300"
        >
          🗑️ Xóa
        </button>
      </div>
    </div>
  );
};

export default PostDetail;

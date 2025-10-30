import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';

const PostPage: React.FC = () => {
  const { id } = useParams<{id:string}>();
  const { getPost, deletePost } = usePosts();
  const nav = useNavigate();
  const post = id ? getPost(id) : undefined;

  if (!post) return <div>Không tìm thấy bài viết</div>;

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      alert('Đã xóa');
      nav('/posts');
    }
  };

  return (
    <div>
      <button onClick={() => nav('/posts')} className="mb-2">Quay lại</button>
      <h1 className="text-2xl">{post.title}</h1>
      <p>By {post.author} — {new Date(post.createdAt).toLocaleDateString()}</p>
      <img src={post.thumbnail} alt={post.title} style={{width:'100%',maxHeight:400,objectFit:'cover'}}/>
      <div className="mt-4 whitespace-pre-line">{post.content}</div>
      <div className="flex gap-2 mt-4">
        <button onClick={() => nav(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button onClick={handleDelete}>Xóa bài viết</button>
      </div>
    </div>
  );
};

export default PostPage;

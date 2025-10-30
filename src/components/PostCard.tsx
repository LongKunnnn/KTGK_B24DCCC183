import React from 'react';
import { Post } from '../types';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';

const PostCard: React.FC<{post: Post}> = ({ post }) => {
  const nav = useNavigate();
  const { deletePost } = usePosts();

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      alert('Xóa thành công');
    }
  };

  return (
    <div className="border rounded overflow-hidden">
      <img src={post.thumbnail} alt={post.title} style={{width:'100%', height: 160, objectFit:'cover'}} />
      <div className="p-3">
        <h3 className="font-semibold">{post.title}</h3>
        <p className="text-sm">By {post.author} — {new Date(post.createdAt).toLocaleDateString()}</p>
        <p className="mt-2 text-sm">{post.content.slice(0,100)}{post.content.length>100?'...':''}</p>
        <div className="flex gap-2 mt-3">
          <button onClick={() => nav(`/posts/${post.id}`)} className="px-2 py-1 border rounded">Đọc thêm</button>
          <button onClick={handleDelete} className="px-2 py-1 border rounded">Xóa</button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;

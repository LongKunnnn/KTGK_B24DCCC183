import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { usePosts } from '../context/PostsContext';

const EditPost: React.FC = () => {
  const { id } = useParams<{id:string}>();
  const { getPost, updatePost } = usePosts();
  const nav = useNavigate();
  const post = id ? getPost(id) : undefined;
  if (!post) return <div>Bài viết không tồn tại</div>;

  return (
    <div>
      <h2 className="text-xl mb-3">Chỉnh sửa bài viết</h2>
      <PostForm
        initial={post}
        onCancel={() => nav(`/posts/${post.id}`)}
        onSubmit={(data) => {
          updatePost(post.id, data);
          alert('Cập nhật thành công!');
          nav(`/posts/${post.id}`);
        }}
      />
    </div>
  );
};

export default EditPost;

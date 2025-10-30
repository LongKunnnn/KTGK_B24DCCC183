import React from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { usePosts } from '../context/PostsContext';

const CreatePost: React.FC = () => {
  const { addPost } = usePosts();
  const nav = useNavigate();

  return (
    <div>
      <h2 className="text-xl mb-3">Tạo bài mới</h2>
      <PostForm
        onCancel={() => nav('/posts')}
        onSubmit={(data) => {
          addPost(data);
          alert('Đăng bài thành công!');
          nav('/posts');
        }}
      />
    </div>
  );
};

export default CreatePost;

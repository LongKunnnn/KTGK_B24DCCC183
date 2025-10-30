import React, { createContext, useContext, useState } from 'react';
import { Post } from '../types';

type PostsContextType = {
  posts: Post[];
  addPost: (p: Omit<Post, 'id' | 'createdAt'>) => void;
  updatePost: (id: string, data: Partial<Post>) => void;
  deletePost: (id: string) => void;
  getPost: (id: string) => Post | undefined;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

const samplePosts: Post[] = [
  {
    id: '1',
    title: 'Giới thiệu React với TypeScript',
    author: 'Nguyễn A',
    thumbnail: 'https://picsum.photos/seed/1/600/400',
    content: 'Nội dung chi tiết...'.repeat(50),
    category: 'Công nghệ',
    createdAt: new Date().toISOString(),
  },
  // tạo thêm 4-5 bài tương tự với id 2,3,...
];

export const PostsProvider: React.FC<{children:any}> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('posts');
    return saved ? JSON.parse(saved) as Post[] : samplePosts;
  });

  const persist = (next: Post[]) => {
    setPosts(next);
    localStorage.setItem('posts', JSON.stringify(next));
  };

  const addPost = (p: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...p,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    persist([newPost, ...posts]);
  };

  const updatePost = (id: string, data: Partial<Post>) => {
    persist(posts.map(post => post.id === id ? { ...post, ...data } : post));
  };

  const deletePost = (id: string) => {
    persist(posts.filter(p => p.id !== id));
  };

  const getPost = (id: string) => posts.find(p => p.id === id);

  return (
    <PostsContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
};

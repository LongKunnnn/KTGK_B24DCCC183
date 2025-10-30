import React, { useState } from 'react';
import { Category, Post } from '../types';

type Props = {
  initial?: Partial<Post>;
  onCancel: () => void;
  onSubmit: (data: {
    title: string;
    author: string;
    thumbnail: string;
    content: string;
    category: Category;
  }) => void;
};

const categories: Category[] = ['Công nghệ','Du lịch','Ẩm thực','Đời sống','Khác'];

const PostForm: React.FC<Props> = ({ initial = {}, onCancel, onSubmit }) => {
  const [title, setTitle] = useState(initial.title ?? '');
  const [author, setAuthor] = useState(initial.author ?? '');
  const [thumbnail, setThumbnail] = useState(initial.thumbnail ?? '');
  const [content, setContent] = useState(initial.content ?? '');
  const [category, setCategory] = useState<Category>(initial.category ?? 'Khác');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validation
    if (title.trim().length < 10) return alert('Tiêu đề: ít nhất 10 ký tự');
    if (author.trim().length < 3) return alert('Tác giả: ít nhất 3 ký tự');
    if (content.trim().length < 50) return alert('Nội dung: ít nhất 50 ký tự');
    onSubmit({ title, author, thumbnail, content, category });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div>
        <label>Tiêu đề</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border px-2 py-1" />
      </div>
      <div>
        <label>Tác giả</label>
        <input value={author} onChange={e=>setAuthor(e.target.value)} className="w-full border px-2 py-1" />
      </div>
      <div>
        <label>URL ảnh thumbnail</label>
        <input value={thumbnail} onChange={e=>setThumbnail(e.target.value)} className="w-full border px-2 py-1" />
      </div>
      <div>
        <label>Thể loại</label>
        <select value={category} onChange={e=>setCategory(e.target.value as Category)} className="w-full border px-2 py-1">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label>Nội dung</label>
        <textarea value={content} onChange={e=>setContent(e.target.value)} rows={12} className="w-full border px-2 py-1" />
      </div>

      <div className="flex gap-2 mt-3">
        <button type="submit" className="px-3 py-1 border rounded">Đăng bài</button>
        <button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Hủy</button>
      </div>
    </form>
  );
};

export default PostForm;

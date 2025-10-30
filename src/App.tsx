import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PostsProvider } from './context/PostsContext';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostPage from './pages/PostPage';
import EditPost from './pages/EditPost';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <PostsProvider>
        <Navbar />
        <main className="p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/posts" replace />} />
            <Route path="/posts" element={<Home />} />
            <Route path="/posts/create" element={<CreatePost />} />
            <Route path="/posts/:id" element={<PostPage />} />
            <Route path="/posts/edit/:id" element={<EditPost />} />
            {/* optional: 404 */}
          </Routes>
        </main>
      </PostsProvider>
    </BrowserRouter>
  );
}

export default App;

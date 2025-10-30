import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const nav = useNavigate();
  return (
    <nav className="flex items-center justify-between p-4 shadow">
      <div className="flex items-center gap-3">
        <img src="/logo192.png" alt="logo" style={{ width: 40, borderRadius: 8 }} />
        <NavLink to="/posts" className={({isActive}) => isActive ? 'font-bold text-blue-600' : ''}>
          Blog Manager
        </NavLink>
      </div>
      <div>
        <button onClick={() => nav('/posts/create')} className="px-3 py-1 rounded border">Viết bài</button>
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { Menu } from 'lucide-react';
import logoImg from '../../assets/R RedAsh.png';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-transparent pointer-events-none">
      <div className="flex items-center cursor-pointer pointer-events-auto">
        <img src={logoImg} alt="REDASH Logo" className="h-10 md:h-12 object-contain" />
      </div>
      
      <button className="pointer-events-auto p-2">
        <Menu size={32} className="text-black" />
      </button>
    </nav>
  );
};

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 border-b border-rose-100 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold tracking-wider">
            SASKREET
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-rose-500 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('music')} className="hover:text-rose-500 transition-colors">
              Music
            </button>
            <button onClick={() => scrollToSection('videos')} className="hover:text-rose-500 transition-colors">
              Videos
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-rose-500 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-rose-500 transition-colors">
              Contact
            </button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 border-t border-rose-100 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 rounded-md hover:bg-rose-50">
              Home
            </button>
            <button onClick={() => scrollToSection('music')} className="block w-full text-left px-3 py-2 rounded-md hover:bg-rose-50">
              Music
            </button>
            <button onClick={() => scrollToSection('videos')} className="block w-full text-left px-3 py-2 rounded-md hover:bg-rose-50">
              Videos
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 rounded-md hover:bg-rose-50">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 rounded-md hover:bg-rose-50">
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

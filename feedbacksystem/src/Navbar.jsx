import React, { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-slate-200 shadow-md relative">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo / Headline */}
        <div>
          <h1 className="text-xl font-bold font-mono">report.ai</h1>
        </div>
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 text-sm">
          <a className="hover:scale-95" href="#home">Home</a>
          <a className="hover:scale-95" href="#about">About</a>
        </div>
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          {menuOpen ? (
            <X className="h-6 w-6 cursor-pointer" onClick={toggleMenu} />
          ) : (
            <Menu className="h-6 w-6 cursor-pointer" onClick={toggleMenu} />
          )}
        </div>
      </div>
      
      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-200 shadow-md z-50">
          <a
            onClick={toggleMenu}
            className="block px-4 py-2 hover:underline "
            href="#home"
          >
            Home
          </a>
          <a
            onClick={toggleMenu}
            className="block px-4 py-2 hover:underline"
            href="#about"
          >
            About
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

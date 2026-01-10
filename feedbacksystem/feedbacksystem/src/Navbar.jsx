import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="font-[suse] font-semibold border-y-2  id='home' bg-slate-200 shadow-3xl">
      <header className="font-bold text-black ">
        <nav className="flex justify-between items-center w-[92%] mx-auto h-14">
          <div>
            <h1 className="text-2xl cursor-pointer font-mono ">report.ai</h1>
          </div>

          <div
            className={`nav-links duration-500 ${
              menuOpen ? "top-[9%]" : "top-[-100%]"
            } md:static absolute md:min-h-fit min-h-[60vh] left-0 md:w-auto w-full flex items-center px-5`}>
            <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8">
              <li>
              <a className="hover:underline" href="#home">Home</a>
              </li>
              <li>
              <a className="hover:underline" href="#about">About</a>
              </li>
            </ul>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-6 sm:block md:hidden">
            {menuOpen ? (
              <X className="text-3xl cursor-pointer" onClick={toggleMenu} />
            ) : (
              <Menu className="text-3xl cursor-pointer" onClick={toggleMenu} />
            )}
          </div>
        </nav>
      </header>
    </div>
  );
}

export default Navbar;

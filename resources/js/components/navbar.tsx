import React, { useState } from 'react';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
      const [activeMenu, setActiveMenu] = useState('home');
    return (
        <nav className="bg-transparent w-full rounded-xl mx-auto mt-4 relative">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* folio nav */}
            <div className="flex items-center mb-9">
              <a
                href="#"
                className="text-white text-xl hover:text-gray-400 px-3 py-2 rounded-md text-sm font-bold transition duration-300"
              >
                folio
              </a>
            </div>

            {/* menu nav */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center mb-9 space-x-8">
                {["home", "creatives", "about"].map((item) => (
                    <button
                    key={item}
                    onClick={() => setActiveMenu(item)}
                    className={`text-md font-medium transition duration-300 capitalize ${
                        activeMenu === item
                        ? "text-[#b87333] border-b-2 border-[#b87333]"
                        : "text-white hover:text-gray-400"
                    }`}
                    >
                    {item}
                    </button>
                ))}
            </div>

            {/* logo nav */}
            <div className="flex items-center mb-9">
              <img className="rounded-full size-10" src="logo.png" alt="logo" />
            </div>
          </div>
        </div>
      </nav>
    );
}
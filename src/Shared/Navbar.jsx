import React, { useEffect, useRef, useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target) 
        ) {
            setMenuOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className='absolute z-50 w-full'>
        <div className="max-w-[1320px] mx-4 xl:mx-auto my-4">
            <nav>
                <div className="flex justify-between items-center">
                <a
                    href="/"
                    className="block md:hidden "
                >
                    <img
                    src="https://globalinspectionhub.com/assets-global-v/img/logo.svg"
                    alt="Logo"
                    />
                </a>
                <a
                    href="#contact"
                    className="hidden md:block bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg hover:bg-red-400"
                >
                    Contact us
                </a>
                <ul className="hidden md:flex items-center gap-12">
                    <li className="text-base font-semibold">
                    <a href="/" className="nav-link">
                        Home
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#aboutus" className="nav-link">
                        About Us
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#services" className="nav-link">
                        Services
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#pricing" className="nav-link">
                        Pricing
                    </a>
                    </li>
                </ul>
                <a
                    href="/"
                    className="hidden md:block order-3"
                >
                    <img
                    src="https://globalinspectionhub.com/assets-global-v/img/logo.svg"
                    alt="Logo"
                    />
                </a>
                <div
                    className={`relative w-8 h-8 flex flex-col justify-center items-center cursor-pointer md:hidden`}
                    onClick={toggleMenu}
                >
                    <span
                    className={`block w-6 h-1 bg-black rounded transition-transform duration-300 ${
                        menuOpen ? 'rotate-45 translate-y-2' : ''
                    }`}
                    ></span>
                    <span
                    className={`block w-6 h-1 bg-black rounded my-1 transition-opacity duration-300 ${
                        menuOpen ? 'opacity-0' : ''
                    }`}
                    ></span>
                    <span
                    className={`block w-6 h-1 bg-black rounded transition-transform duration-300 ${
                        menuOpen ? '-rotate-45 -translate-y-2' : ''
                    }`}
                    ></span>
                </div>
                </div>

                {/* Slide-in menu */}
                <div 
                ref={menuRef}
                className={`fixed top-0 left-0 w-[250px] h-full bg-gray-800 text-white transform ${
                    menuOpen ? 'translate-x-0' : '-translate-x-full'
                } transition-transform duration-300 md:hidden`}
                >
                <button
                    onClick={toggleMenu}
                    className="text-xl absolute top-4 right-4"
                    aria-label="Close Menu"
                >
                    &times;
                </button>
                <ul className="flex flex-col items-start gap-5 mt-20 ml-5">
                    <li className="text-base font-semibold">
                    <a href="/" className="nav-link" onClick={toggleMenu}>
                        Home
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#aboutus" className="nav-link" onClick={toggleMenu}>
                        About Us
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#services" className="nav-link" onClick={toggleMenu}>
                        Services
                    </a>
                    </li>
                    <li className="text-base font-semibold">
                    <a href="#pricing" className="nav-link" onClick={toggleMenu}>
                        Pricing
                    </a>
                    </li>
                    <a
                        href="#contact"
                        className="bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg hover:bg-red-400"
                    >
                        contact us
                    </a>
                </ul>
                </div>
            </nav>
        </div>
    </div>
  );
};

export default Navbar;

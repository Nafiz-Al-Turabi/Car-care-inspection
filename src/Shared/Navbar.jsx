import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from './../assets/images/carcare-logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target) &&
            toggleButtonRef.current &&
            !toggleButtonRef.current.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
};

  return (
    <div className='absolute z-50 w-full md:bg-green-800/10 md:backdrop-blur-sm'>
        <div className="max-w-[1320px] mx-4 xl:mx-auto">
            <nav>
                <div className="flex justify-between items-center">
                <a
                    href="/"
                    className="block md:hidden "
                >
                    <img
                    src={logo}
                    alt="Logo"
                    className='w-20'
                    />
                </a>
                <Link
                    to="/#contact"
                    className="hidden md:block bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg hover:bg-red-400"
                >
                    Contact us
                </Link>
                <ul className="hidden md:flex items-center gap-12">
                    <li className="text-zinc-900 text-base font-semibold hover:text-green-700">
                        <Link to="/#hero" className="nav-link">
                            Home
                        </Link>
                    </li>
                    <li className="text-zinc-900 text-base font-semibold hover:text-green-700">
                        <Link to="/#why-choose-us" className="nav-link">
                            About Us
                        </Link>
                    </li>
                    <li className="text-zinc-900 text-base font-semibold hover:text-green-700">
                        <Link to="/#getting-start" className="nav-link">
                            Services
                        </Link>
                    </li>
                    <li className="text-zinc-900 text-base font-semibold hover:text-green-700">
                        <Link to="/#pricing" className="nav-link">
                            Pricing
                        </Link>
                    </li>
                    {/* <li className="text-base font-semibold">
                        <Link to="/#contact" className="nav-link">
                            Contact Us
                        </Link>
                    </li> */}
                </ul>
                <a
                    href="/"
                    className="hidden md:block order-3"
                >
                    <img
                    src={logo}
                    alt="Logo"
                    className='w-20'
                    />
                </a>
                <div
                    className={`relative w-8 h-8 flex flex-col justify-center items-center cursor-pointer md:hidden`}
                    onClick={toggleMenu}
                    ref={toggleButtonRef}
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
                className={`fixed top-0 left-0 w-[250px] h-full bg-gradient text-gray-900 transform ${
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
                    <li className="text-base font-semibold hover:text-green-700">
                        <Link to="/" className="nav-link" onClick={toggleMenu}>
                            Home
                        </Link>
                    </li>
                    <li className="text-base font-semibold hover:text-green-700">
                        <Link to="/#why-choose-us" className="nav-link" onClick={toggleMenu}>
                            About Us
                        </Link>
                    </li>
                    <li className="text-base font-semibold hover:text-green-700">
                        <Link to="/#getting-start" className="nav-link" onClick={toggleMenu}>
                            Services
                        </Link>
                    </li>
                    <li className="text-base font-semibold hover:text-green-700">
                        <Link to="/#pricing" className="nav-link" onClick={toggleMenu}>
                            Pricing
                        </Link>
                    </li>
                    <li className="text-base font-semibold hover:text-green-700">
                        <Link to="/#contact" className="nav-link" onClick={toggleMenu}>
                            Contact Us
                        </Link>
                    </li>
                </ul>
                </div>
            </nav>
        </div>
    </div>
  );
};

export default Navbar;

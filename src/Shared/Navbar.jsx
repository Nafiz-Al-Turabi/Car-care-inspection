import React from 'react'

const Navbar = () => {
  return (
    <div className="max-w-[1320px] mx-auto my-4">
        <nav>
        <div className="flex justify-between items-center align-middle">
            <a href="#contact" className="text-lg font-semibold">contact us</a>
            <ul className="flex items-center gap-5">
                <li className="text-base font-semibold"><a href="/" className="nav-link">Home</a></li>
                <li className="text-base font-semibold"><a href="#aboutus" className="nav-link">About Us</a></li>
                <li className="text-base font-semibold"><a href="#services" className="nav-link">Services</a></li>
                <li className="text-base font-semibold"><a href="#pricing" className="nav-link">Pricing</a></li>
            </ul>
            <a className="px-5 py-[10px]" href="/"><img src="https://globalinspectionhub.com/assets-global-v/img/logo.svg" alt="" /></a>
        </div>
        </nav>
    </div>
  )
}

export default Navbar
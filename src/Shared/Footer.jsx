import React from "react";
import cardsImage from './../assets/images/cards.svg'
import footerLogo from './../assets/images/f-logo.svg'
import { MdMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

const Footer = ({ onScrollToForm }) => {
    const navigate = useNavigate();
    
        const handleScrollToHero = () => {
            navigate('#hero');
        };
    return (
        <footer className="bg-gradient text-white pt-[50px] pb-5">
            <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                <div className="flex flex-col md:flex-row justify-between">
                    {/* Logo and Main Text */}
                    <div className="mb-4 md:mb-0">
                        <img
                            src={footerLogo}
                            alt="Global Inspection Hub Logo"
                            className="h-12 mb-6"
                        />
                        <p className="text-base md:w-[40ch] mb-4">Empowering you to make smarter, safer vehicle purchases.</p>
                        <button onClick={handleScrollToHero}
                            className="mt-2 bg-white text-green-500 px-4 py-2.5 font-bold rounded-md shadow hover:bg-gray-200">
                            Check my vehicle now
                        </button>
                    </div>

                    {/* Contact Information */}
                    <div className="mb-4 md:mb-0 text-left space-y-6">
                        <h3 className="font-semibold text-xl">Contact Us</h3>
                        <p className="flex items-center gap-1 font-bold">
                            <MdMail className="text-xl" />
                            info@cardhub.com</p>
                    </div>
                </div>


                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between space-y-5 md:space-y-0 items-center mt-[50px]">
                    <div className="text-base font-semibold">
                        &copy; 2024 Global Inspection Hub. All rights reserved.
                    </div>

                    <div className=" flex flex-col  text-center md:flex-row space-y-5 md:space-y-0 md:space-x-10 text-base font-bold mt-2 md:mt-0 ">
                        <Link to="/privacyPolicy" className="hover:underline">
                            Privacy Policy
                        </Link>
                        <Link to="/termsAndConditions" className="hover:underline">
                            Terms and Conditions
                        </Link>
                    </div>

                    <div className="flex space-x-4 mt-2 md:mt-0">
                        <img
                            src={cardsImage}
                            alt="Apple Pay"
                            className=""
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import contactImage from "./../assets/images/Contact.png";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./contact.css"

import image1 from '../assets/images/profile-img/1.webp';
import image2 from '../assets/images/profile-img/2.jpg';
import image3 from '../assets/images/profile-img/5.jpg';
import image4 from '../assets/images/profile-img/4.jfif';
import image5 from '../assets/images/profile-img/3.jpg';
import image6 from '../assets/images/profile-img/6.jpg';


import emailjs from 'emailjs-com';
import { FaRegCheckCircle } from "react-icons/fa";


const testimonials = [
    {
        id: 1,
        name: "Nafiz Al Turabi",
        rating: 5,
        review: "Amazing service! The process was smooth, and I love my new car. Highly recommended!",
        profileImage: image1,
    },
    {
        id: 2,
        name: "Jane Smith",
        rating: 5,
        review: "Great selection of cars and excellent customer support. I couldn't be happier!",
        profileImage: image2,
    },
    {
        id: 3,
        name: "Michael Johnson",
        rating: 5,
        review: "Fantastic experience from start to finish. They made buying a car so easy!",
        profileImage: image3,
    },
    {
        id: 4,
        name: "Davis Son",
        rating: 5,
        review: "Top-notch service! The staff was friendly, and I got the best deal on my car.",
        profileImage: image4,
    },
    {
        id: 5,
        name: "David Wilson",
        rating: 5,
        review: "Quick and hassle-free. They really know how to take care of their customers.",
        profileImage: image6,
    },
    {
        id: 6,
        name: "Sarah Brown",
        rating: 5,
        review: "I’m absolutely thrilled with my  car. Great quality and amazing support throughout!",
        profileImage: image5
    },
];

const NextArrow = ({ onClick }) => {
    return (
        <div
            className="absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer z-10"
            onClick={onClick}
        >
            <MdOutlineArrowForwardIos  className=" text-white bg-[#90ee90] h-10 w-10 p-2 rounded-lg text-2xl" />

        </div>
    );
};

// Custom Prev Arrow
const PrevArrow = ({ onClick }) => {
    return (
        <div
            className="absolute top-1/2 left-0 transform -translate-y-1/2 cursor-pointer z-10"
            onClick={onClick}
        >
           <MdOutlineArrowBackIos className=" text-white bg-[#90ee90] h-10 w-10 p-2 rounded-lg text-2xl"/>
        </div>
    );
};



const Contact = () => {
    const { register, handleSubmit, formState: { errors }, } = useForm();

    const [mailSuccess, setMailSucces] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmit = (data) => {
        // console.log("Form Data:", data);
        setLoading(true);
        emailjs.send(
            'service_qdy4jve', // Replace with your EmailJS Service ID
            'template_8jn8t9g', // Replace with your EmailJS Template ID
            data,
            'zwBhqFLkg41DjCXAa' // Replace with your EmailJS Public Key
        ).then((response) => {
            // console.log('Email sent successfully:', response);
            setMailSucces(response.status)
            setLoading(false);
        }).catch((error) => {
            console.error('Failed to send email:', error);
            setLoading(false);
        });
    };

    const renderStars = (rating) => {
        return Array(rating)
            .fill("⭐")
            .join("");
    };

    // Slider Settings
    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 767,
            settings: {
              slidesToShow: 1,
              nextArrow: '',
              prevArrow: '',
            },
          },
        ],
      };

    return (
        <section className="pt-[50px]">
            <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                <div className="flex flex-col lg:flex-row items-center space-y-12 lg:space-y-0 lg:space-x-12 ">
                    {/* Left Image Section */}
                    <div className="flex justify-center lg:w-1/2">
                        <img
                            src={contactImage}
                            alt="Contact Illustration"
                            className="w-full max-w-md lg:max-w-none"
                        />
                    </div>

                    {/* Right Form Section */}
                    <div className="lg:w-1/2 ">
                        <h2 className=" text-4xl lg:text-5xl xl:text-[64px] font-bold text-gray-900 mb-4">
                            Have Questions?
                            <span className=" block mt-5 bg-gradient text-transparent bg-clip-text">Let's Talk.</span>
                        </h2>
                        <p className="text-gray-800 font-semibold mb-8">
                            Our support team is here to guide you every step of the way.
                        </p>

                        {/* Contact Form */}
                        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                            {/* Name and Email */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        {...register("name", { required: "Name is required" })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none bg-zinc-50 focus:border-green-400"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        {...register("email", {
                                            required: "Email is required",
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: "Invalid email address",
                                            },
                                        })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none bg-zinc-50 focus:border-green-400"
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    {...register("phone", {
                                        required: "Phone number is required",
                                        pattern: {
                                            value: /^[0-9]{10,15}$/,
                                            message: "Invalid phone number",
                                        },
                                    })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none bg-zinc-50 focus:border-green-400"
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                )}
                            </div>

                            {/* Message */}
                            <div>
                                <textarea
                                    placeholder="Type your message here...."
                                    rows="5"
                                    {...register("message", { required: "Message is required" })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none bg-zinc-50 focus:border-green-400"
                                ></textarea>
                                {errors.message && (
                                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-32 bg-gradient border hover:border-black text-white font-semibold py-3 rounded-lg shadow hover:bg-blue-700 transition duration-200"
                            >
                                {loading ? 'Submitting...' : 'Submit'}
                            </button>
                            {mailSuccess === 200 && (
                                <div className='border p-2 rounded-xl w-fit shadow-md'>
                                    <p className='text-3xl font-semibold text-center flex items-center gap-2 text-green-500'><span><FaRegCheckCircle className="" /></span> Message has successfully sent </p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>


                {/* will slider */}
                <div className="bg-zinc-50  pt-[50px] md:pb-[100px] pb-[50px] mt-[50px]">
                    <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                    <h2 className="text-3xl lg:text-5xl xl:text-[64px] font-bold text-center text-black mb-8">
                        What Our <span className="bg-gradient bg-clip-text text-transparent">Customers</span> Say
                    </h2>
                    <Slider {...settings} className="md:px-2">
                        {testimonials.map(({ id, name, rating, review, profileImage }) => (
                            <div key={id} className="py-4">
                                <div  className="p-6 md:p-3 lg:p-4 bg-white shadow-md  rounded-lg text-center mx-3 ">
                                <div className="flex justify-center mb-4 ">
                                    <img
                                        src={profileImage}
                                        alt={name}
                                        className="w-16 h-16 rounded-full border border-[#90ee90] object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
                                <p className="text-yellow-500 my-2">{renderStars(rating)}</p>
                                <p className="text-gray-600">{review}</p>
                            </div>
                            </div>
                        ))}
                    </Slider>
                    </div>
                </div>
        </section>
    );
};

export default Contact;

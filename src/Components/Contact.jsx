import React from "react";
import { useForm } from "react-hook-form";
import contactImage from "./../assets/images/Contact.png";
import bgImage from "./../assets/images/contact.svg";

const Contact = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Form Data:", data);
    };

    return (
        <section className="py-[50px]">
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
                                Submit
                            </button>
                        </form>
                    </div>
                </div>

                <div
                    className="relative py-[100px] px-8 md:px-[70px] bg-no-repeat bg-cover rounded-2xl mt-20 md:mt-[100px]"
                    style={{ backgroundImage: `url(${bgImage})` }}
                >
                    {/* Main Content */}
                    <div className="relative">
                        <h1 className="text-2xl md:text-4xl font-bold text-white w-[14ch]">
                            Make an Informed Decision Today
                        </h1>
                        <button className="mt-2 bg-white text-green-500 px-4 py-2.5 font-bold rounded-md shadow hover:bg-gray-200">
                            Check your car
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

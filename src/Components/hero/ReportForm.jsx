import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PayPalButtons } from '@paypal/react-paypal-js';

const ReportForm = ({ values, isFocus, selectedPrice }) => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const emailInputRef = useRef(null);
    const [showPayPal, setShowPayPal] = useState(false);
    const [price, setPrice] = useState(null);

    useEffect(() => {
        if ((values || isFocus) && emailInputRef.current) {
            emailInputRef.current.focus();
        }
    }, [values, isFocus]);

    const onSubmit = (data) => {
        const packagePrice = data.package_id === "1" ? 44.99 : data.package_id === "2" ? 64.99 : 77.99;
        setPrice(packagePrice);
        setShowPayPal(true);
    };

    return (
        <div className="p-8 border border-green-500 rounded-[20px] bg-[#eef2fe] w-full lg:w-fit h-fit">
            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                <div className="form-inner">
                    <h5 className="text-sm font-medium">Your Car Inspection Report is just a click away!</h5>
                    <div className="mt-4 flex flex-col gap-4">
                        <div>
                            <input
                                ref={emailInputRef}
                                className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                                required
                                name="email"
                                placeholder="Your Email"
                                type="email"
                                id="email"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>
                            )}
                        </div>
                        <div>
                            <input
                                className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                                required
                                name="name"
                                placeholder="Your Name"
                                type="text"
                                id="name"
                                {...register('name', { required: 'Name is required' })}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.name.message}</p>
                            )}
                        </div>
                        <div>
                            <input
                                className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                                required
                                name="verification_number"
                                placeholder="Vin Number"
                                type="text"
                                id="verification_number"
                                {...register('vin_number', { required: 'Vin number is required' })}
                            />
                            {errors.vin_number && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.vin_number.message}</p>
                            )}
                        </div>
                        <div>
                            <select
                                name="package_id"
                                required
                                id="package_id"
                                className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                                {...register('package_id', { required: 'This field is required' })}
                            >
                                <option value="">Please Select</option>
                                <option value="1" data-value="44.99">BASIC $44.99</option>
                                <option value="2" data-value="64.99">SILVER $64.99</option>
                                <option value="3" data-value="77.99">GOLD $77.99</option>
                            </select>
                            {errors.package_id && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.package_id.message}</p>
                            )}
                        </div>
                        <div>
                            <button
                                type="submit"
                                className="bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg"
                            >
                                Get your report now!
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            {showPayPal && price && (
                <div className="mt-4 flex flex-col gap-4">
                    <p className='text-xs text-gray-500 font-semibold p-2 border rounded-xl bg-gray-100 text-center'>Pays for the report</p>
                    <h5 className="text-sm font-medium">Proceed to Payment:</h5>
                    <PayPalButtons
                        createOrder={(data, actions) => {
                            return actions.order.create({
                                purchase_units: [
                                    {
                                        amount: {
                                            value: price.toFixed(2),
                                        },
                                    },
                                ],
                            });
                        }}
                        onApprove={(data, actions) => {
                            return actions.order.capture().then((details) => {
                                console.log('Payment Successful:', details);
                                // Handle post-payment actions here, like API calls or success messages.
                            });
                        }}
                        onError={(err) => {
                            console.error('PayPal Checkout Error:', err);
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default ReportForm;

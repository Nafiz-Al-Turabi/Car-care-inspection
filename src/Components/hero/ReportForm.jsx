import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { PayPalButtons } from '@paypal/react-paypal-js';
import emailjs from 'emailjs-com';

const ReportForm = ({ values, isFocus, selectedPrice }) => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const emailInputRef = useRef(null);
    const [showPayPal, setShowPayPal] = useState(false);
    const [price, setPrice] = useState(null);
    const [formData, setFormData] = useState(null);
    const [mailSuccess, setMailSucces] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [mailLoading, setMailLoading] = useState(false);

    useEffect(() => {
        if ((values || isFocus) && emailInputRef.current) {
            emailInputRef.current.focus();
        }
    }, [values, isFocus]);

    const onSubmit = async (data) => {
        // console.log('data', data)
        const apiKey = '5BgOoOylR3LigeMu6/UYzw==Ft9V8qCNjkGjU9Mf'; // Replace with your Ninja API key
        const vin = data.vin_number;
        setLoading(true);
        try {
            // Call the Ninja API to verify the VIN
            const response = await fetch(`https://api.api-ninjas.com/v1/vinlookup?vin=${vin}`, {
                method: 'GET',
                headers: {
                    'X-Api-Key': apiKey,
                },
            });
    
            const result = await response.json();
            // console.log('RESPONSE', response)
            
            if (response.ok && result.vin) {
                // Proceed if the VIN is valid
                const packagePrice = data.package_id === "1" ? 44.99 : data.package_id === "2" ? 64.99 : 77.99;
                // console.log('data', data);
                setPrice(packagePrice);
                setFormData(data); // Save form data for email
                setShowPayPal(true);
                setErrorMessage('');
            } else {
                setErrorMessage(result.error)
                console.log('result', result)
                // Handle invalid VIN
                // alert('Invalid VIN number. Please check and try again.');
            }
        } catch (error) {
            console.error('Error verifying VIN:', error);
            alert('An error occurred while verifying the VIN. Please try again.');
        }
        setLoading(false)
    };
    

    const sendEmail = (paymentDetails) => {
        const packages = {
            1: { name: "BASIC", price: "44.99", description: "Basic car inspection report" },
            2: { name: "SILVER", price: "64.99", description: "Silver package with advanced features" },
            3: { name: "GOLD", price: "77.99", description: "Comprehensive car inspection report" },
        };
        
        // Map the selected package ID to its details
        const selectedPackage = packages[formData.package_id];
        
        // Extract transaction ID from the PayPal response
        const transactionId = paymentDetails.purchase_units[0]?.payments?.captures[0]?.id || "N/A";

        const emailData = {
            user_name: formData.name,
            user_email: formData.email,
            vin_number: formData.vin_number,
            package_name: selectedPackage.name,
            package_price: selectedPackage.price,
            package_description: selectedPackage.description,
            transaction_id: transactionId, // Send the extracted transaction ID
            payment_status: paymentDetails.status,
        };
        
        setMailLoading(true);
        emailjs.send(
            'service_qdy4jve', // Replace with your EmailJS Service ID
            'template_64rt5zv', // Replace with your EmailJS Template ID
            emailData,
            'zwBhqFLkg41DjCXAa' // Replace with your EmailJS Public Key
        ).then((response) => {
            // console.log('Email sent successfully:', response);
            setMailSucces(response.status)
            setMailLoading(false);
            setShowPayPal(false);
        }).catch((error) => {
            console.error('Failed to send email:', error);
            setMailLoading(false);
        });
    };

    return (
        <div className="p-8 border border-green-500 rounded-[20px] bg-[#eef2fe] w-full lg:w-fit h-fit">
            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
            <div className="form-inner">
                <h5 className="text-sm font-medium">Your Car Inspection Report is just a click away!</h5>
                <div className="mt-4 flex flex-col gap-4">
                    <div>
                        <input
                            className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                            required
                            name="email"
                            placeholder="Your Email"
                            type="email"
                            id="email"
                            {...register('email', { 
                                required: 'Email is required',
                                // onBlur: () => {
                                //     console.log(emailInputRef.current?.value);
                                // }
                            })}
                            ref={(e) => {
                                register('email').ref(e); // Pass the ref to react-hook-form
                                emailInputRef.current = e; // Assign the ref for external use
                            }}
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
                            onChange={() => setShowPayPal(false)}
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
                    {!showPayPal && (
                        <div>
                            <button
                                type="submit"
                                className="bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg"
                            >
                                {loading ? 'Checking the VIN...' : 'Get your report now!'}
                            </button>
                        </div>
                    )}
                    {errorMessage && (
                        <div className='bg-red-500 p-2 rounded-xl'>
                            <p className='text-base font-semibold text-white text-center'>{errorMessage}</p>
                        </div>
                    )}
                    {mailSuccess === 200 && (
                        <div className='bg-green-500 p-2 rounded-xl'> 
                            <p className='text-base font-semibold text-white text-center'>Payment has successfully done</p>
                            <p className='text-sm text-white text-center'>Submitted details have mailed to the owner</p>
                        </div>
                    )}
                    {mailLoading && (
                        <div className='bg-green-500 p-2 rounded-xl'> 
                            <p className='text-base font-semibold text-white text-center'>Processing...</p>
                        </div>
                    )}
                </div>
            </div>
            </form>

            {showPayPal && price && (
                <div className="mt-4 flex flex-col gap-4">
                    <p>Choose payment option:</p>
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
                                sendEmail(details); // Send email after payment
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

import React, { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form';

const ReportForm = ({ values }) => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const emailInputRef = useRef(null); 
    console.log(values,"vakluesssssssssssssssss")

    useEffect(() => {

        console.log(values,"vakluesssssssssssssssss---------------useEffect")
        if (values  && emailInputRef.current) {
            emailInputRef.current.focus(); // Set focus when `values` is true
        }
    }, [values]);

    const onSubmit = (data) => {
        console.log('data', data)
    }



    return (
        <div className='p-8 border border-green-500 rounded-[20px] bg-[#eef2fe] w-full lg:w-fit h-fit'>
            <form onSubmit={handleSubmit(onSubmit)} enctype="multipart/form-data">
                <div className="form-inner">
                    <h5 className='text-sm font-medium'>Your Car Inspection Report is just a click away!</h5>
                    <div className="mt-4 flex flex-col gap-4">
                        <div className="">
                            <div className="form-group ">
                                {/* <input   ref={emailInputRef} className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400" required="" name="email" placeholder="Your Email" type="email" id="email"
                            
                            /> */}
                                <input
                                    ref={emailInputRef} // Attach the ref to the input
                                    className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none focus:border-green-400"
                                    required
                                    name="email"
                                    placeholder="Your Email"
                                    type="email"
                                    id="email"
                                    
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>
                            )}
                        </div>
                        <div className="">
                            <div className="form-group ">
                                <input className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none focus:border-green-400" required="" name="name" placeholder="Your Name" type="text" id="name"
                                    {...register('name', { required: 'name is required' })}
                                />
                            </div>
                            {errors.name && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.name.message}</p>
                            )}
                        </div>
                        <div className="">
                            <div className="form-group ">
                                <input className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none focus:border-green-400" required="" name="verification_number" placeholder="Vin Number" type="text" id="verification_number"
                                    {...register('vin_number', { required: 'Vin number is required' })}
                                />
                            </div>
                            {errors.vin_number && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.vin_number.message}</p>
                            )}
                        </div>
                        <div className="">
                            <div className="form-group ">
                                <select name="package_id" required="" id="package_id" className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none focus:border-green-400"
                                    {...register('package_id', { required: 'This field is required' })}
                                >
                                    <option value="">Please Select</option>
                                    <option value="1" data-value="45"> BASIC $45</option>
                                    <option value="2" data-value="65">SILVER $65</option>
                                    <option value="3" data-value="78">GOLD $78</option>
                                </select>
                            </div>
                            {errors.package_id && (
                                <p className="text-red-500 text-xs ml-1 mt-1">{errors.package_id.message}</p>
                            )}
                        </div>
                        <div className="">
                            <button type="submit" className=" bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg">Get your report now!</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default ReportForm
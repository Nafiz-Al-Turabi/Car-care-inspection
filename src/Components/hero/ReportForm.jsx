import React from 'react'
import { useForm } from 'react-hook-form';

const ReportForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log('data', data)
    }

  return (
    <div className='p-8 border border-green-500 rounded-[20px] bg-[#eef2fe] w-full lg:w-fit h-fit'>
        <form method="POST" action="https://globalinspectionhub.com/verification" id="payment-form" accept-charset="UTF-8" enctype="multipart/form-data">
            <div className="form-inner">
                <h5 className='text-base font-medium'>Your Free VIN Check is just a click away!</h5>
                <div className="mt-4 flex flex-col gap-4">
                    <div className="">
                        <div className="form-group ">
                            <input className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full outline-none" required="" name="email" placeholder="Your Email" type="email" id="email" value=""/>
                        </div>
                    </div>
                    <div className="">
                        <div className="form-group ">
                            <input className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none" required="" name="phone" placeholder="Your Phone" type="text" id="phone" value=""/>
                            
                        </div>
                    </div>
                    <div className="">
                        <div className="form-group ">
                            <input className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none" required="" name="verification_number" placeholder="Vin Number" type="text" id="verification_number" value=""/>
                                    </div>
                    </div>
                    <div className="">
                        <div className="form-group ">
                            <select name="package_id" required="" id="package_id" className="border border-[#cecece] rounded-lg py-[12.5px] px-[15px] bg-[#EFEFEF] w-full  outline-none">
                                <option value="">Please Select</option>
                                <option value="1" data-value="45"> BASIC $45</option>
                                <option value="2" data-value="65">SILVER $65</option>
                                <option value="3" data-value="78">GOLD $78</option>
                            </select>
                        </div>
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
import React from 'react'
import heroBg from '../../assets/images/bg-car.jpg'
import MarqueText from '../hero/MarqueText'
import ReportForm from '../hero/ReportForm'
import { PayPalScriptProvider } from '@paypal/react-paypal-js'


const Hero = ({ values, isFocus, selectedPrice }) => {



    return (
        <div className='overflow-hidden relative w-full  bg-cover bg-top md:bg-bottom ' style={{ backgroundImage: `url(${heroBg})` }}>
            <div className='max-w-[1320px] mx-4 xl:mx-auto pt-36'>
                <div className='flex flex-col lg:flex-row-reverse gap-10 lg:gap-0 justify-between'>
                    <div className='flex flex-col gap-4 items-center lg:items-end'>
                        <h1 className='text-[40px] lg:text-[64px] font-bold leading-tight text-center lg:text-right xl:w-[21ch] text-black md:text-white'>Your
                            Cars Safety and Performance, Our Top Priority — Get Your Inspection <br /> <span className='bg-gradient text-transparent bg-clip-text'>Report Now!</span></h1>
                        {/* <p className='text-slate-50'>Your Car Inspection Report is just a click away!</p> */}
                    </div>
                    <div className='w-full flex justify-start'>
                        <PayPalScriptProvider
                                options={{
                                    "client-id": "AWjupKGA-YfZQhoFQ9d1WBCUlh-HEDEx51NsMhk3KaAcAy3cqF0fyCp5aRCjZAQvlGzZfWCiIg15cFhk",
                                    currency: "USD",
                                }}
                            >
                            <ReportForm values = {values} isFocus = {isFocus} selectedPrice={selectedPrice} />
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='my-10'>
                <MarqueText />
            </div>
        </div>
    )
}

export default Hero
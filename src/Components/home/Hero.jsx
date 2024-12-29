import React from 'react'
import heroBg from '../../assets/images/bg-car.jpg'
import MarqueText from '../hero/MarqueText'
import ReportForm from '../hero/ReportForm'

const Hero = () => {
  return (
    <div className='overflow-hidden relative w-full  bg-cover bg-top md:bg-bottom ' style={{ backgroundImage: `url(${heroBg})` }}>
        <div className='max-w-[1320px] mx-4 xl:mx-auto pt-36'>
            <div className='flex flex-col lg:flex-row-reverse gap-10 lg:gap-0 justify-between'>
                <div className='flex flex-col gap-4 items-center lg:items-end'>
                    <h1 className='text-[40px] lg:text-[64px] font-bold leading-tight text-center lg:text-right xl:w-[20ch] text-black lg:text-gray-100'>Helping you choose the Buying a Used Car? Make a <span className='bg-gradient text-transparent bg-clip-text'>Confident Choice.</span></h1>
                    <p className='text-slate-300'>Your Free VIN Check is Just a Click Away!</p>
                    <div className=' mt-4'>
                        <a
                        href="#contact"
                        className="w-full bg-gradient-to-b to-green-500 from-green-400 px-5 py-[10px] text-white text-base font-semibold rounded-lg hover:bg-red-400"
                        >
                            Get your report now!
                        </a>
                    </div>
                </div>
                <div className='w-full flex justify-start'>
                    <ReportForm />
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
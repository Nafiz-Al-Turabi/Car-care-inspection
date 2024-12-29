import React from 'react'
import logo1 from "../../assets/images/choose-1.svg"
import logo2 from "../../assets/images/choose-2.svg"
import logo3 from "../../assets/images/choose-3.svg"
import logo4 from "../../assets/images/choose-4.svg"

const WhyChooseUs = () => {
  return (
    <div className="py-[50px]">
        <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                <div className="text-center mb-[50px]">
                    <h1 className="text-black lg:text-[64px] md:text-[56px] text-[32px] sm:text-[52px] font-[700] tracking-[2.56p] ">Why Choose <span className="bg-gradient text-transparent bg-clip-text">Us?</span></h1>
                </div>
                <div className="md:grid md:grid-cols-2 lg:grid-cols-4 grid gap-6">
                    <div className="flex flex-col items-center text-black">
                        <img src={logo1} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px]"  />
                        <h3 className=" mb-[8px] font-[500] text-[18px] lg:text-[20px]">Comprehensive History</h3>
                        <p className="text-[16px] text-center">Everything from ownership details to damage checks.</p>
                    </div>
                    <div className="flex flex-col items-center text-black">
                        <img src={logo2} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px] "  />
                        <h3 className="text-[18px] lg:text-[20px] mb-[8px] font-[500]">Accurate Valuation</h3>
                        <p  className="text-[16px] text-center">Know the true worth of the car.</p>
                    </div>
                    <div className="flex flex-col items-center text-black">
                        <img src={logo3} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px]"  />
                        <h3 className="text-[18px] lg:text-[20px] mb-[8px] font-[500]">Fraud Detection</h3>
                        <p className="text-[16px] text-center">Uncover stolen or altered VINs.</p>
                    </div>
                    <div className="flex flex-col items-center text-black">
                        <img src={logo4} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px]"  />
                        <h3 className="text-[18px] lg:text-[20px] mb-[8px] font-[500]">Fraud Detection</h3>
                        <p className="text-[16px] text-center">Uncover stolen or altered VINs.</p>
                    </div>
                </div>
                <div className="mt-[50px] text-center">
                    <a href="">
                    <button className="text-white btn bg-gradient px-[20px] py-[12px] rounded-[8px] font-[600]">Check my vehicle now</button>
                    </a>
                </div>
        </div>
    </div>
  )
}

export default WhyChooseUs
import { MdCheckCircle } from "react-icons/md";

const Pricing = () => {

    return (
        <div className="bg-gradient py-[50px]">
            <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                <div className="text-center mb-[40px]">
                    <h1 className="text-white lg:text-[55px] md:text-[46px] text-[32px] font-[700]">Pricing Options for Every Need</h1>
                </div>
                <div className="md:grid md:grid-cols-3 grid gap-6  ">
                    <div className="rounded-[15px] bg-white text-black lg:p-[50px] md:p-[20px] p-[24px] border-[#fff]">
                        <div className="mb-[16px]">
                            <h5 className="uppercase text-[28px] font-[600] md:text-[24px] lg:text-[28px]">BASIC</h5>
                            <p className="text-[36px] font-[600] md:text-[32px] lg:text-[36px] ">$ 45.00</p>
                        </div>
                        <ul className="mb-[16px]">
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">1 vehicle report</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">DMV title history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">Safety recall status</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">Vehicle specification</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">Accident information</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">Online listing history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-green-400 " /> <span className="md:text-[14px] lg:text-[16px] text-base">No expiry</span> </li>
                        </ul>
                        <div>
                            <a href="">
                                <button className="text-white btn bg-gradient px-[20px] py-[12px] rounded-[8px] w-full font-[600]">Get your report</button>
                            </a>
                        </div>
                    </div>
                    <div className="rounded-[15px]  lg:p-[50px] md:p-[20px] p-[24px] border-[#fff] border text-white">
                        <div className="mb-[16px] ">
                            <h5 className="uppercase text-[28px] font-[600] md:text-[24px] lg:text-[28px]">SILVER</h5>
                            <p className="text-[36px] font-[600] md:text-[32px] lg:text-[36px]">$ 65.00</p>
                        </div>
                        <ul className="mb-[16px]">
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] text-white" /> <span className="md:text-[14px] lg:text-[16px] text-base">2 vehicle report</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px]  " /> <span className="md:text-[14px] lg:text-[16px] text-base">DMV title history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Safety recall status</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Vehicle specification</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px]" /> <span className="md:text-[14px] lg:text-[16px] text-base">Accident information</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px]  " /> <span className="md:text-[14px] lg:text-[16px] text-base">Online listing history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px]  " /> <span className="md:text-[14px] lg:text-[16px] text-base">No expiry</span> </li>
                        </ul>
                        <div>
                            <a href="">
                                <button className="text-green-500 btn bg-white hover:bg-green-500 hover:text-white duration-300 px-[20px] py-[12px] rounded-[8px] w-full font-[600]">Get your report</button>
                            </a>
                        </div>
                    </div>
                    <div className="rounded-[15px]  text-white lg:p-[50px] md:p-[20px] p-[24px] border-[#fff] border">
                        <div className="mb-[16px]">
                            <h5 className="uppercase text-[28px] font-[600] md:text-[24px] lg:text-[28px]">GOLD</h5>
                            <p className="text-[36px] font-[600] md:text-[32px] lg:text-[36px]">$ 78.00</p>
                        </div>
                        <ul className="mb-[16px]">
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">1 vehicle report</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">DMV title history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Safety recall status</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Vehicle specification</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Accident information</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">Online listing history</span> </li>
                            <li className="flex font-[600] gap-[10px] py-[5px]"><MdCheckCircle className="text-[24px] " /> <span className="md:text-[14px] lg:text-[16px] text-base">No expiry</span> </li>
                        </ul>
                        <div>
                            <a href="">
                                <button className="text-green-500 btn bg-white hover:bg-green-500 hover:text-white duration-300 px-[20px] py-[12px] rounded-[8px] w-full font-[600]">Get your report</button>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-[50px] text-center">
                       <a href="">
                       <button className="text-green-500 btn bg-white px-[20px] py-[12px] rounded-[8px] font-[600]">Check my vehicle now</button>
                       </a>
                    </div>
            </div>
        </div>
    )
}

export default Pricing;
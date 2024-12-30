import { useNavigate } from "react-router-dom";
import logo1 from "../../assets/images/getting1.png"
import logo2 from "../../assets/images/getting2.png"
import logo3 from "../../assets/images/getting3.png"

const GettingStart = () => {

    const navigate = useNavigate();

    const handleScrollToHero = () => {
        navigate('#hero');
    };

    return(
        <div className="border-t border-[#EDEDED] py-[50px] bg-[#fafafa]">
            <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                    <div className="text-center mb-[50px]">
                        <h1 className="text-black lg:text-[64px] md:text-[56px] text-[32px] sm:text-[52px] font-[700] tracking-[2.56p] ">Getting Started is <span className="bg-gradient text-transparent bg-clip-text">Simple</span></h1>
                        <p className="lg:text-[20px] text-[16px] md:text-[18px] font-[500] mb-[16px] mt-[6px]">Uncover comprehensive insights with a Global Vehicle History Report</p>
                    </div>
                    <div className="md:grid md:grid-cols-3 grid gap-6">
                        <div className="py-[40px] md:py-[34px] px-[30px]  md:px-[24px] bg-gradient rounded-[15px] border-[#B8B8B8] border flex flex-col items-center text-white">
                            <img src={logo1} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px]"  />
                            <h3 className=" mb-[8px] font-[500] text-[18px] lg:text-[20px]">Odometer Check</h3>
                            <p className="text-[16px] text-center">Past Odometer Readings -Has the odometer ever been rolled back?</p>
                        </div>
                        <div className="py-[40px] md:py-[34px] px-[30px]  md:px-[24px] rounded-[15px] border-[#B8B8B8] border flex flex-col items-center text-black" style={{background:"linear-gradient(180deg, rgba(61, 109, 255, 0.05) 0%, rgba(0, 40, 161, 0.15) 100%)"}}>
                            <img src={logo2} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px] "  />
                            <h3 className="text-[18px] lg:text-[20px] mb-[8px] font-[500]">Ownership History</h3>
                            <p  className="text-[16px] text-center">How was the car previously used? Was it a prior
                            taxi or a rental car?</p>
                        </div>
                        <div className="py-[40px] md:py-[34px] px-[30px]  md:px-[24px] rounded-[15px] border-[#B8B8B8] border flex flex-col items-center text-black" style={{background:"linear-gradient(180deg, rgba(61, 109, 255, 0.05) 0%, rgba(0, 40, 161, 0.15) 100%)"}}>
                            <img src={logo3} alt="" className="w-[73px] h-[73px] mb-[30px] md:mb-[20px] lg:mb-[30px]"  />
                            <h3 className="text-[18px] lg:text-[20px] mb-[8px] font-[500]">Photos on Sale</h3>
                            <p className="text-[16px] text-center">Photos of Previous Sales - Has this vehicle
                            previously been listed for sale?</p>
                        </div>
                    </div>
                    <div className="mt-[50px] text-center">
                       <button onClick={handleScrollToHero} className="text-white btn bg-gradient px-[20px] py-[12px] rounded-[8px] font-[600] hover:border-black border">Check my vehicle now</button>
                    </div>
            </div>
        </div>
    )
}

export default GettingStart;
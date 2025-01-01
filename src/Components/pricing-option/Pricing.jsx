import { useState } from "react";
import { useForm } from "react-hook-form";
import { MdCheckCircle } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Pricing = ({handleScrollToHero}) => {

    const { register, handleSubmit, formState: { errors } } = useForm();
        const [price, setPrice] = useState(null);

    const onSubmit = (data) => {
        const packagePrice = data.package_id === "1" ? 44.99 : data.package_id === "2" ? 64.99 : 77.99;
        setPrice(packagePrice);
        console.log(data);
    };

    const pricingOptions = [
        {
            title: 'BASIC',
            price: '$44.99',
            features: [
                "1 vehicle report",
                "DMV title history",
                "Safety recall status",
                "Vehicle specification",
                "Accident information",
                "Online listing history",
                "No expiry"
            ],
            buttonText: 'Get your report',
            buttonClass: 'bg-gradient text-white',
            iconClass: 'text-green-400'
        },
        {
            title: 'SILVER',
            price: '$64.99',
            features: [
                "2 vehicle report",
                "DMV title history",
                "Safety recall status",
                "Vehicle specification",
                "Accident information",
                "Online listing history",
                "No expiry"
            ],
            buttonText: 'Get your report',
            buttonClass: 'bg-white text-green-500 hover:bg-green-500 hover:text-white duration-300',
            iconClass: 'text-white'
        },
        {
            title: 'GOLD',
            price: '$77.99',
            features: [
                "3 vehicle report",
                "DMV title history",
                "Safety recall status",
                "Vehicle specification",
                "Accident information",
                "Online listing history",
                "No expiry"
            ],
            buttonText: 'Get your report',
            buttonClass: 'bg-white text-green-500 hover:bg-green-500 hover:text-white duration-300',
            iconClass: 'text-white'
        }
    ];

    return (
        <div className="bg-gradient py-[50px] pb-[100px]">
            <div className="max-w-[1320px] mx-auto px-4 2xl:px-0">
                <div className="text-center mb-[40px]">
                    <h1 className="text-white lg:text-[55px] md:text-[46px] text-[32px] font-[700]">Pricing Options for Every Need</h1>
                </div>
                <div className="grid grid-cols-1 md:grid md:grid-cols-3 gap-6">
                    {pricingOptions.map((option, index) => (
                        <div key={index} className={`rounded-[15px] ${option.buttonClass === 'bg-gradient text-white' ? 'bg-white text-black' : 'text-white bg-white/10'} lg:p-[50px] md:p-[20px] p-[24px] border border-[#fff]`}>
                            <div className="mb-[16px]">
                                <h5 className="uppercase text-[28px] font-[600] md:text-[24px] lg:text-[28px]">{option.title}</h5>
                                <p className="text-[36px] font-[600] md:text-[32px] lg:text-[36px]">{option.price}</p>
                            </div>
                            <ul className="mb-[16px]">
                                {option.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex font-[600] gap-[10px] py-[5px]">
                                        <MdCheckCircle className={`text-[24px] ${option.iconClass}`} />
                                        <span className="md:text-[14px] lg:text-[16px] text-base">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <div>
                                {/* <a href=""> */}
                                    <button onClick={ () => handleScrollToHero(true) } className={`text-green-500 btn ${option.buttonClass} px-[20px] py-[12px] rounded-[8px] w-full font-[600]`}>
                                        {option.buttonText}
                                    </button>
                                {/* </a> */}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-[50px] text-center">
                    <button onClick={ () => handleScrollToHero(true) } className="text-green-500 btn bg-white px-[20px] hover:bg-zinc-100 duration-300 ease-in-out py-[12px] rounded-[8px] font-[600]">
                        Check my vehicle now
                    </button>
                </div>

                <form className="bg-white rounded-xl p-8 mx-auto shadow-lg mt-[50px]" onSubmit={handleSubmit(onSubmit)}>
                    <div className="md:flex justify-between items-start mb-6">
                        <div className="w-full">
                            <h1 className="text-2xl font-bold mb-2">Get your report now!</h1>
                            <p className="text-gray-700 text-base lg:text-base">
                                Don't wait until it's too late. Check your VIN now and drive away with confidence.
                            </p>
                        </div>
                        <div className="flex justify-end w-full">
                            <button
                                type="submit"
                                className="bg-gradient font-bold border hover:border-black text-white px-6 py-3 rounded-lg transition-colors text-base mt-4 md:mt-0"
                            >
                                Check Now
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex flex-col gap-2">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                                {...register('email', { required: 'Email is required' })}
                                />
                            {errors.email && <span className="text-red-500 ml-2 text-sm">{errors.email.message}</span>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                                {...register('name', { required: 'Name is required' })}
                                />
                            {errors.name && <span className="text-red-500 ml-2 text-sm">{errors.name.message}</span>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <input
                                type="text"
                                placeholder="Vin Number"
                                className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                                {...register('vin', { required: 'VIN number is required' })}
                                />
                            {errors.vin && <span className="text-red-500 ml-2 text-sm">{errors.vin.message}</span>}
                        </div>

                        <div className="flex flex-col gap-2">
                            <select
                                className="custom-select rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-500"
                                {...register('package', { required: 'Please select a package' })}
                                >
                                <option value="">Please Select</option>
                                <option value="1" data-value="44.99">BASIC $44.99</option>
                                <option value="2" data-value="64.99">SILVER $64.99</option>
                                <option value="3" data-value="77.99">GOLD $77.99</option>
                            </select>
                            {errors.package && <span className="text-red-500 ml-2 text-sm">{errors.package.message}</span>}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Pricing;

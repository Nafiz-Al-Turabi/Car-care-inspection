import React from 'react'
import './marquecss.css'

const MarqueText = () => {
  return (
    <>
        <div className="main-container bg-gradient-to-r to-white/60 via-white from-white/60">
            {/* Scrolling Wrapper */}
            <div className="scrolling-wrapper">
                {/* Repeated Content to ensure seamless scrolling */}
                {[...Array(2)].map((_, index) => (
                    <div key={index} className="content-loop">
                        {[...Array(10)].map((_, innerIndex) => (
                            <div key={innerIndex} className="item-wrapper">
                                {/* Circle */}
                                {/* <div className="circle"> </div> */}

                                {/* Sui DOGE Text */}
                                <div className="text-wrapper ml-12">
                                    <span>Get your report now:</span>
                                </div>
                                <div className="text-wrapper ml-12">
                                    <span><a href="mailto:info@globalinspectionhub.com">info@globalinspectionhub.com <img src="https://globalinspectionhub.com/assets-global-v/img/arrow.png" alt=""/></a></span>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    </>
  )
}

export default MarqueText


import buildwrapshopimg from "../../../assets/forshops/Buildwrapshop.png"

const BuildWrapShop = () => {
  return (
   <div className=" rounded-lg gap-4">
        {/* -------heading section------ */}


<div className=" lg:max-w-3xl lg:pl-20 mb-12 lg:mb-16 ">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] md:leading-[60px] lg:leading-[65px] mb-5 md:mb-6">
           Built for <br />  the Modern Wrap Shop
          </h1>
          <p className="text-base md:text-lg text-[#000000B2] max-w-[700px] ">
           You create stunning wraps. We help you sell more of them, faster and with less hassle.
          </p>
        </div>
      {/* -------image section------ */}
      <div className="w-full  m-4 rounded-3xl shadow-sm overflow-hidden">
        <img 
          src={buildwrapshopimg} 
          alt="Built for the modern wrap shop" 
          className="w-full h-auto object-cover rounded-3xl"
        />
      </div>

     
    </div>
  )
}

export default BuildWrapShop;
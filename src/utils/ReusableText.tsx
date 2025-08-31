

export default function ReusableText({title, desc, classname}: {title: string, desc: string, classname?: string}) {
  return (
    <div className={` lg:max-w-3xl lg:pl-20 mb-12 lg:mb-16 ${classname}`}>
          <h1 className="text-2xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C] md:leading-[60px] lg:leading-[72px] mb-5 md:mb-6">
            {title}
          </h1>
          <p className="text-base md:text-lg text-[#000000B2] max-w-[700px] ">
           {desc}
          </p>
        </div>
  )
}

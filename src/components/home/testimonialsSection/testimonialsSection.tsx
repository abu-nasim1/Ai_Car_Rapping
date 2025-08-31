

import { useState } from "react"
import {  MdStar } from "react-icons/md"
import avater from "../../../assets/icon/testomonia.png"
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";
const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "wrapmyride.ai doubled our leads in a month. Customers love seeing the preview — and we love how many book on the spot.",
    author: {
      name: "Julio",
      business: "Custom Auto Wraps TX",
      avatar: avater, // Use the imported avatar image",
    },
  },
  {
    id: 2,
    rating: 5,
    text: "wrapmyride.ai doubled our leads in a month. Customers love seeing the preview — and we love how many book on the spot.",
    author: {
      name: "Julio",
      business: "Custom Auto Wraps TX",
       avatar: avater,
    },
  },
  {
    id: 3,
    rating: 5,
    text: "wrapmyride.ai doubled our leads in a month. Customers love seeing the preview — and we love how many book on the spot.",
    author: {
      name: "Julio",
      business: "Custom Auto Wraps TX",
      avatar: avater,
    },
  },
  {
    id: 4,
    rating: 5,
    text: "Another great testimonial about how amazing this service is for growing business.",
    author: {
      name: "Sarah",
      business: "Premium Wraps LLC",
       avatar: avater,
    },
  },
  {
    id: 5,
    rating: 5,
    text: "Another great testimonial about how amazing this service is for growing business.",
    author: {
      name: "Sarah",
      business: "Premium Wraps LLC",
       avatar: avater,
    },
  },
  {
    id: 6,
    rating: 5,
    text: "Another great testimonial about how amazing this service is for growing business.",
    author: {
      name: "Sarah",
      business: "Premium Wraps LLC",
       avatar: avater,
    },
  },

]

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, index) => (
      <MdStar
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? index % 2 === 0
              ? "text-pink-500"
              : "text-blue-500"
            : "text-gray-300"
        }`}
      />
    ))}
  </div>
)

const TestimonialCard = ({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0]
}) => (
  <div className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 px-2">
    <div className=" rounded-lg  p-6 h-full flex flex-col justify-between">
      <div>
        <StarRating rating={testimonial.rating} />
        <blockquote className="text-gray-800 text-base md:text-lg leading-relaxed mb-4 font-medium">
          “{testimonial.text}”
        </blockquote>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100">
          <img
            src={testimonial.author.avatar}
            alt={testimonial.author.name}
            loading="lazy"
            className="object-cover"
          />
        </div>
        <div>
          <div className="font-semibold text-gray-900">
            {testimonial.author.name}
          </div>
          <div className="text-gray-600 text-sm">{testimonial.author.business}</div>
        </div>
      </div>
    </div>
  </div>
)

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3
  const maxIndex = Math.max(0, testimonials.length - itemsPerView)

  const goToPrevious = () => setCurrentIndex((prev) => Math.max(0, prev - 1))
  const goToNext = () => setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
  const goToSlide = (index: number) => setCurrentIndex(index)

  return (
    <section className="py-8 md:py-12 px-4 ">
   
        {/* Header */}
        <div className="mb-4 md:mb-10 mt-4">
          <h2 className="text-2xl  md:text-4xl lg:text-5xl font-semibold text-[#2C2C2C]">
            Real Results from Real Shops
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
            }}
          >
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/*-------------- Nav + dots-------------------- */}
        <div className="flex items-center justify-between mt-4 flex-wrap gap-4  px-6">
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full ${
                  index === currentIndex ? "bg-gray-700" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
          {/* --------left & right arrow---------- */}
          <div className="flex gap-2 p-2">
            <button
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
            >
              <RiArrowLeftLine className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={goToNext}
              disabled={currentIndex === maxIndex}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
            >
              <RiArrowRightLine  className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
     
    </section>
  )
}

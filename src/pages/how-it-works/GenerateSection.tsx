import car1 from "../../assets/howitworks/1.png"
import car2 from "../../assets/howitworks/2.png"
import car3 from "../../assets/howitworks/3.png"
import car4 from "../../assets/howitworks/4.jpg"
import car5 from "../../assets/howitworks/5.jpg"
import car6 from "../../assets/howitworks/6.jpg"
const carData = [
    {title: 'Matte black vinyl wrap', image: car1},
    {title: 'Psychedelic iridescent chrome vinyl wrap that shifts from deep purple to cyan', image: car2},
    {title: 'Japanese-style racing livery with bold red and white graphics over a gloss white base', image: car3},
    {title: 'Japanese-style racing livery with bold red and white graphics over a gloss white base', image: car4},
    {title: 'high-gloss, detailed carbon fiber vinyl', image: car5},
    {title: 'A matte finish desert camouflage vinyl wrap in shades of tan, brown, and khaki', image: car6},
]
export default function GenerateSection() {
  return (
    <div>
        <div className="lg:pl-20 mb-8 md:mb-16 lg:mb-20">
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-center md:text-left  text-[#2C2C2C] font-semibold">Generated with wrapmyride.ai</h1>
    </div>
    <div className="grid md:grid-cols-2 gap-5 md:gap-7 ">
        {
            carData.map(car => <div className="relative group" key={car.title}>
                    <img className="rounded-[32px] group-hover:shadow-2xl transition-all duration-500" src={car.image} alt={car.title}/>
                    <div className="absolute bottom-0 bg-gradient-to-t w-full from-black/50 to-transparent   px-6 py-4 rounded-b-[32px]">
                        <p className="text-white text-lg">{car.title}</p>
                    </div>
            </div>)
        }
    </div>
    </div>
  )
}

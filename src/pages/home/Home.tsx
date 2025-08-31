import Aifame from "../../components/home/Aifame/Aifame"
import Businesschnage from "../../components/home/Businesschange/Businesschange"
import BusinessSection from "../../components/home/BusinessSection/BusinessSection"
import PricingSection from "../../components/home/Price/price"
import TestimonialsSection from "../../components/home/testimonialsSection/testimonialsSection"
import WrapsCTASection from "../../components/home/WrapsCTASection/WrapsCTASection"

import Container from "../../components/reusable/container/Container"

const Home = () => {
  return (
    <Container>
 <Aifame/>
 <BusinessSection/> 
 <Businesschnage/>
 <TestimonialsSection/>
 <PricingSection/>
 <WrapsCTASection/>
    {/* <Bannerai/> */}
    </Container>
  )
}

export default Home
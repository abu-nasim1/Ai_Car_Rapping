import CTASection from "@/components/ForShops/CtaSection/CtaSection"
import BuildWrapShop from "../../components/ForShops/BuildWrapShop/BuildWrapShop"
import BusinessGroth from "../../components/ForShops/BusinessGrowth/BusinessGrowth"
import ProblemSolve from "../../components/ForShops/ProblemSolve/ProblemSolve"
import OperationSection from "../../components/ForShops/WrapOperation/WrapOperation"
import Container from "../../components/reusable/container/Container"
import ConnectWithUs from "./../../components/ForShops/connectWithus/connectWithus"

const Forshops = () => {
  return (
    <Container>
      <BuildWrapShop/>
      < ProblemSolve/>
      <BusinessGroth/>
      <OperationSection/>
      <ConnectWithUs/>
      <CTASection/>
   
    </Container>
  )
}

export default Forshops
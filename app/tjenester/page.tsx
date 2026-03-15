import Services from "../components/Services";
import Pricing from "../components/Pricing";
import Prices from "../components/Prices";
import Cancellation from "../components/Cancellation";
export default function Page() {
  return (
   <>
    <Services showDescription = {true}/>
    <Pricing/>
    <Prices/>
    <Cancellation/>
    </>
  );
}
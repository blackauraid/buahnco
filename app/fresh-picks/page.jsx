import Link from "next/link";
import FruitGrid from "../../components/FruitGrid";
export const metadata={title:"Seasonal Picks"};
export default function Page(){return <><section className="wrap section"><h1 className="headline">Fresh picks of the week.</h1><p className="mt-3 mb-8">Explore our fruit selection. Illustrative menu; ask us about current availability.</p><FruitGrid/></section></>}

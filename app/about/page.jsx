import Link from "next/link";
import Story from "../../components/Story";
export const metadata={title:"Our Story"};
export default function Page(){return <><Story/><section className="wrap section"><h2 className="headline">More than just fruit.</h2><p className="mt-4 max-w-xl">Our purpose is to make enjoying fruit easier, more personal and more fun.</p><Link className="btn mt-6" href="/quiz">Find your fruit match</Link></section></>}

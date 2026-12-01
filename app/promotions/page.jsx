import Link from "next/link";

export const metadata={title:"Promotions"};
export default function Page(){return <><section className="wrap section"><div className="bg-surface-orange rounded-[40px] p-10 md:p-20"><h1 className="headline">Sweet little extras.</h1><p className="mt-4">Something fresh is coming. Check back for confirmed offers.</p><Link href="/subscriptions" className="btn mt-6">Explore subscriptions</Link></div></section></>}

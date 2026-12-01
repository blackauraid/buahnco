import Link from "next/link";
import {phone} from "../../lib/content"; import {ChatLink} from "../../components/Shell";
export const metadata={title:"Contact"};
export default function Page(){return <><section className="wrap section"><div className="bg-soft-pear rounded-[40px] p-10 md:p-20"><h1 className="headline">Good things start with a hello.</h1><p className="mt-4">Questions about fruit, subscriptions or your fruity match?</p>{phone?<ChatLink className="btn mt-6"/>:<p className="mt-6 text-sm">Official contact details will be available here soon.</p>}</div></section></>}

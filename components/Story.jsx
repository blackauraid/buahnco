import Link from "next/link";
import {HiOutlineArrowUpRight,HiOutlineFaceFrown,HiOutlineHeart} from "react-icons/hi2";
import {MdOutlineDeleteOutline,MdOutlineAlarmOff} from "react-icons/md";
export default function Story(){return (<section className={"max-w-[1320px] mx-auto px-4 sm:px-5 lg:px-12 py-12 sm:py-16 lg:py-28"} id={"story"}>
<div className={"flex flex-col gap-12"}>

<div className={"flex flex-col md:flex-row md:items-end justify-between gap-6"}>
<div className={"max-w-2xl"}>
<span className={"inline-block px-3 py-1 rounded-full bg-papaya-peach/40 text-secondary font-bold text-xs uppercase tracking-wider mb-2"}>{"\n              Our Little Story\n            "}</span>
<h2 className={"font-display font-black text-4xl sm:text-5xl text-primary tracking-tight"}>{"\n              Eating better shouldn’t be complicated.\n            "}</h2>
</div>
<Link className={"inline-flex items-center gap-2 text-primary font-bold text-base hover:text-secondary transition-colors group active:scale-95"} href={"/fresh-picks"}>
<span>{"Explore our fruit picks"}</span>
<HiOutlineArrowUpRight className="text-[20px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true"/>
</Link>
</div>

<div className={"grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"}>

<div className={"lg:col-span-5 bg-surface-container rounded-3xl p-8 lg:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden border border-surface-variant/50"}>
<div className={"space-y-6"}>
<div className={"w-12 h-12 rounded-2xl bg-papaya-peach text-primary flex items-center justify-center font-display font-black text-xl shadow-sm"}>{"\n                01\n              "}</div>
<h3 className={"font-display font-bold text-2xl text-primary"}>{"The Busy Day Rut"}</h3>
<p className={"font-body text-base text-on-surface-variant leading-relaxed"}>{"\n                Busy days make fresh fruit easy to forget. Peeling, slicing and planning can feel like another chore.\n              "}</p>

<div className={"flex flex-wrap gap-2.5 pt-2"}>
<span className={"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-secondary text-xs font-bold border border-secondary/20 shadow-xs hover:scale-105 transition-transform"}>
<HiOutlineFaceFrown className="text-[16px]" aria-hidden="true"/>{"\n                  Busy afternoons\n                "}</span>
<span className={"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-secondary text-xs font-bold border border-secondary/20 shadow-xs hover:scale-105 transition-transform"}>
<MdOutlineDeleteOutline className="text-[16px]" aria-hidden="true"/>{"\n                  Forgotten fruit\n                "}</span>
<span className={"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-secondary text-xs font-bold border border-secondary/20 shadow-xs hover:scale-105 transition-transform"}>
<MdOutlineAlarmOff className="text-[16px]" aria-hidden="true"/>{"\n                  No time to prep\n                "}</span>
</div>
</div>

</div>

<div className={"lg:col-span-7 bg-surface-melon/40 rounded-3xl p-8 lg:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative border border-surface-melon"}>
<div className={"grid grid-cols-1 md:grid-cols-2 gap-8 items-center"}>
<div className={"space-y-5"}>
<div className={"w-12 h-12 rounded-2xl bg-primary text-mango-yellow flex items-center justify-center font-display font-black text-xl shadow-sm"}>{"\n                  02\n                "}</div>
<h3 className={"font-display font-bold text-2xl text-primary"}>{"Tailored Fruit Rituals"}</h3>
<p className={"font-body text-base text-on-surface-variant leading-relaxed"}>{"\n                  Buah&Co. makes fruit part of your everyday routine with ready-to-enjoy fruit boxes and personalized choices.\n                "}</p>
<div className={"inline-flex items-center gap-2 bg-primary text-surface font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full shadow-xs"}>
<HiOutlineHeart className="text-[16px] text-mango-yellow" aria-hidden="true"/>
<span>{"Curated with intentional love"}</span>
</div>
</div>

<div className={"relative w-full aspect-[4/5] rounded-t-[100px] rounded-b-3xl overflow-hidden shadow-xl border-4 border-surface bg-surface group"}>
<img alt={"Hands unpacking fresh fruit box in kitchen"} className={"w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"} src={"https://lh3.googleusercontent.com/aida/ALJJyrDzWR5kuGHapdvXp2S_spkTTEwZ6JfCE172xtORBcdtevSNCpaeL5gXZMVbeUiW-ZV44-pg3_UmQ8sety-ZkT1Gmmg98m_51pNEfEEE2NaX5j-0lFUzi9I9gmOgCJeslqEz_Wep5tTYzvISCVqBBWUonwedSansZm-1w3a05EIdXh1HF6bZ-COZ9neyDhWRJyH8WRfW5biNUDEdkGbahxskCx4NdM-rTFdmgy6LyEdq"} />



<div className={"absolute top-4 right-4 bg-mango-yellow text-primary px-3 py-1 rounded-full text-xs font-black shadow-md sticker-border transform rotate-6 hover:rotate-0 transition-transform"}>{"\n                  Artisan Cut\n                "}</div>
</div>
</div>
</div>
</div>
</div>
</section>);}

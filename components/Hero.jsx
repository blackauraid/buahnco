"use client";
import Link from "next/link";
import {useRef} from "react";
import HeroMedia from "./HeroMedia";
import {HiOutlineArrowRight,HiOutlineArrowDown,HiOutlineSparkles,HiOutlineSun} from "react-icons/hi2";
import {MdOutlineSpa,MdOutlineSoap} from "react-icons/md";
import {HiBadgeCheck} from "react-icons/hi";
export default function Hero(){const art=useRef(null);function move(e){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!art.current)return;const r=e.currentTarget.getBoundingClientRect();art.current.style.transform=`translate3d(${((e.clientX-r.left)/r.width-.5)*16}px,${((e.clientY-r.top)/r.height-.5)*16}px,0)`;}function reset(){if(art.current)art.current.style.transform="";}return (<section className={"relative bg-primary text-surface overflow-hidden pt-8 pb-20 lg:pt-16 lg:pb-32"} id={"hero-section"} onMouseMove={move} onMouseLeave={reset}>

<div className={"absolute -top-20 -left-20 w-[480px] h-[480px] bg-primary-container/60 rounded-full blur-3xl pointer-events-none"}></div>
<div className={"absolute top-1/3 right-10 w-[420px] h-[420px] bg-mango-yellow/15 rounded-full blur-[100px] pointer-events-none"}></div>

<div className={"absolute top-24 left-1/2 -translate-x-1/2 opacity-25 pointer-events-none rotate-slow"}>
<svg fill={"none"} height={"48"} viewBox={"0 0 24 24"} width={"48"}>
<path d={"M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"} fill={"#FFC857"} />
</svg>
</div>
<div className={"max-w-[1320px] mx-auto px-5 lg:px-12 relative z-10"}>
<div className={"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"}>

<div className={"lg:col-span-6 flex flex-col items-start gap-6"}>

<div className={"hero-enter-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1e4d3f] border border-mango-yellow/30 text-mango-yellow shadow-inner"}>
<HiBadgeCheck className="text-[18px]" aria-hidden="true"/>
<span className={"font-bold text-xs uppercase tracking-[0.18em]"}>{"A little goodness every day"}</span>
</div>

<h1 className={"hero-enter-2 font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[1.02] tracking-tight"}>
<span className={"text-surface block"}>{"Good fruit."}</span>
<span className={"text-mango-yellow italic font-normal block drop-shadow-sm"}>{"Better days."}</span>
</h1>
<p className={"hero-enter-3 font-body text-lg md:text-xl text-surface-dim/90 max-w-xl leading-relaxed"}>{"\n              Fresh fruit boxes, picked for your taste and your everyday rhythm.\n            "}</p>

<div className={"hero-enter-4 flex w-full flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2"}>
<Link className={"group inline-flex justify-center items-center gap-3 bg-mango-yellow hover:bg-[#ffb92b] text-primary px-5 sm:px-8 py-4 rounded-full font-bold text-sm sm:text-base shadow-[0_8px_24px_rgba(255,200,87,0.35)] hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 active:scale-95"} href={"/quiz"}>
<span>{"Find My Fruit Match"}</span>
<HiOutlineArrowRight className="text-[20px] group-hover:translate-x-1.5 transition-transform duration-200" aria-hidden="true"/>
</Link>
<Link className={"group inline-flex justify-center items-center gap-2 px-5 sm:px-7 py-4 rounded-full bg-primary-container/80 hover:bg-dark-forest text-surface font-semibold text-sm sm:text-base border border-surface/15 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 active:scale-95"} href={"/fresh-picks"}>
<span>{"This Week's Harvest"}</span>
<HiOutlineArrowDown className="text-[18px] group-hover:translate-y-1 transition-transform duration-200" aria-hidden="true"/>
</Link>
</div>


</div>

<div className={"lg:col-span-6 relative flex justify-center items-center mt-6 lg:mt-0 hero-enter-art"}>
<div className={"relative w-full max-w-[540px] transition-transform duration-300 ease-out will-change-transform"} id={"hero-parallax-art"} ref={art}>

<div className={"relative z-10 w-full aspect-square rounded-tl-[64px] rounded-br-[64px] rounded-tr-3xl rounded-bl-3xl overflow-hidden shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5)] border-4 border-surface/20 group"}>
<HeroMedia />
<div className={"absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"}></div>
<div className={"absolute bottom-6 left-6 right-6 flex items-center justify-between"}>
<div>
<span className={"font-display italic text-mango-yellow text-sm tracking-wide"}>{"Fruit inspiration"}</span>
<h3 className={"font-display font-bold text-2xl text-surface"}>{"A colorful little box"}</h3>
<p className={"text-xs text-surface-dim font-medium"}>{"A little taste of sunshine"}</p>
</div>
<span className={"bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-surface border border-white/20"}>{"\n                    Fresh picks\n                  "}</span>
</div>
</div>

<div className={"absolute -bottom-8 -left-8 sm:-left-12 w-48 sm:w-60 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-surface z-20 hidden sm:block float-reverse"}>
<img alt={"Unpacking chilled fruit subscription box on kitchen countertop"} className={"w-full h-full object-cover"} src={"https://lh3.googleusercontent.com/aida/ALJJyrDzWR5kuGHapdvXp2S_spkTTEwZ6JfCE172xtORBcdtevSNCpaeL5gXZMVbeUiW-ZV44-pg3_UmQ8sety-ZkT1Gmmg98m_51pNEfEEE2NaX5j-0lFUzi9I9gmOgCJeslqEz_Wep5tTYzvISCVqBBWUonwedSansZm-1w3a05EIdXh1HF6bZ-COZ9neyDhWRJyH8WRfW5biNUDEdkGbahxskCx4NdM-rTFdmgy6LyEdq"} />
<div className={"absolute bottom-2 left-2 bg-primary/80 backdrop-blur-sm text-[11px] font-bold text-surface px-2.5 py-0.5 rounded-full"}>{"\n                  Fruit time\n                "}</div>
</div>


<div className={"absolute -top-6 -left-4 sm:-left-6 bg-surface text-primary p-3 sm:p-4 rounded-2xl shadow-2xl flex items-center gap-3 z-30 sticker-border transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 badge-float-1"}>
<div className={"w-10 h-10 rounded-xl bg-surface-melon flex items-center justify-center text-primary"}>
<MdOutlineSpa className="text-[24px]" aria-hidden="true"/>
</div>
<div>
<p className={"text-[10px] font-extrabold uppercase tracking-widest text-on-surface-variant"}>{"Good mood food"}</p>
<p className={"font-display font-bold text-base leading-none text-primary"}>{"Freshly picked"}</p>
</div>
</div>

<div className={"absolute -bottom-6 -right-4 sm:-right-6 bg-mango-yellow text-primary p-3 sm:p-4 rounded-2xl shadow-2xl flex items-center gap-3 z-30 sticker-border transform rotate-4 hover:rotate-0 hover:scale-105 transition-all duration-300 badge-float-2"}>
<div className={"w-10 h-10 rounded-xl bg-primary text-mango-yellow flex items-center justify-center"}>
<MdOutlineSoap className="text-[24px]" aria-hidden="true"/>
</div>
<div>
<p className={"font-display font-black text-base leading-tight"}>{"Naturally fruity"}</p>
<p className={"text-[11px] font-semibold text-primary/80"}>{"A little daily joy"}</p>
</div>
</div>

<div className={"absolute top-1/4 -right-6 w-12 h-12 rounded-full bg-papaya-peach flex items-center justify-center text-primary shadow-lg z-30 rotate-slow border-2 border-surface"}>
<HiOutlineSun className="text-[24px]" aria-hidden="true"/>
</div>
</div>
</div>
</div>
</div>

<div className={"absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none"}>
<svg className={"relative block w-full h-12 md:h-20"} fill={"none"} preserveAspectRatio={"none"} viewBox={"0 0 1440 96"}>
<path d={"M0,32 C320,96 520,0 820,48 C1120,96 1300,16 1440,32 L1440,96 L0,96 Z"} fill={"#fff8ef"} />
</svg>
</div>
</section>);}

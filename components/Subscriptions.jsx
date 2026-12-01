"use client";
import {useState} from "react";
import {ChatLink} from "./Shell";
import {phone} from "../lib/content";
import {HiOutlineArrowDown,HiOutlineCalendarDays,HiOutlineCheckCircle,HiOutlineMinus,HiOutlinePlus,HiOutlineShieldCheck,HiOutlineSparkles} from "react-icons/hi2";
import {MdOutlineEco,MdOutlineRecycling} from "react-icons/md";
import {FaWhatsapp} from "react-icons/fa";

const heroImage="https://lh3.googleusercontent.com/aida-public/AB6AXuBkAKlcIMGVgEcWRHY38kRiOx-uuj6G_bp29U87oT58FDOe1SF6AK9ELAcsh_g8PEa_ABqv7a68V5exC56F8rCteMz9oCswXA1PjnTxrCw3FF7dTNhcZ5qfp9CbsrxM8c9DuAbay7h1FLBarQSBP_OYn7PFSy7W6wTtMe4WtuJkN8GwqL9xxxgxCZOL9MAWeM52jk7KySayQagfw1URsEtTcz0oG96Gu4Tkl8Ij-So";
const packagingImage="https://lh3.googleusercontent.com/aida-public/AB6AXuD0tjhDQKDR94boJKef7U6a5dZf8_4jZ6eJ9wR4o9kWvHbide7RKK-bqAXTBBr7sgxcqvSOn5TbFyfeGTGBcgoYULcRbz4NRSUB_n19O3pbiKtPg_uuSYQtR6gR0Hf818egyKpRbR4f7Aewl-620JQdwOvh6YVJB0BecZu9D7mCEg_xW3NCNt3jucwM75WAYkkihbnofMkbVXLqo6MlguYJ0tBJ8vTdgzJEiP867E";

export default function Subscriptions(){
const [freq,setFreq]=useState(3),[selected,setSelected]=useState(1),[openFaq,setOpenFaq]=useState(null);
const prices={
 3:{
  label:"Mon • Wed • Fri",
  plans:[["Rp 149.000","Approx Rp 49.600 / chilled drop"],["Rp 279.000","Approx Rp 46.500 / chilled drop"],["Rp 520.000","Approx Rp 43.300 / chilled drop"]]
 },
 5:{
  label:"Mon – Fri",
  plans:[["Rp 239.000","Approx Rp 47.800 / chilled drop"],["Rp 449.000","Approx Rp 44.900 / chilled drop"],["Rp 825.000","Approx Rp 41.250 / chilled drop"]]
 }
};
const plans=[
 {name:"The Fresh Start",duration:"1 Week Commitment",tag:"Trial Pack",tagStyle:"bg-surface-melon",card:"bg-surface-container",description:"Light awakening portion for fresh fruit newcomers.",priceUnit:"/ week",features:["3 curated seasonal fruit varieties","350g eco-bento daily portion","Doorstep delivery before 9:30 AM","Eco sugarcane pulp tray & bamboo fork"],button:"Select Fresh Start"},
 {name:"The Fruity Habit",duration:"Save 10% on Drops",tag:"2 Weeks Habit",tagStyle:"bg-mango-yellow",card:"bg-surface-mango/30",description:"Our golden standard for effortless morning health habits.",priceUnit:"/ 2 weeks",features:["4 premium curated varieties","450g power portion","Free 1 weekly herbal infusion tea pouch","Flexible WhatsApp pause & address skip","Doorstep delivery before 9:30 AM guaranteed"],button:"Subscribe via WhatsApp",popular:true},
 {name:"The Fresh Routine",duration:"1 Month Ritual",tag:"Full Anchor",tagStyle:"bg-surface-dragonfruit",card:"bg-surface-container",description:"Complete monthly wellness with chef garnishes & exotics.",priceUnit:"/ month",features:["5 supreme exotic varieties","500g large chef bento portion","Free insulated cooler tote bag","Dedicated WhatsApp concierge line"],button:"Select Fresh Routine"}
];
const active=plans[selected],[price,perDrop]=prices[freq].plans[selected];
const cadenceLabel=`${freq} Days/Wk: ${prices[freq].label}`;
const message=`Halo Buah&Co. Saya ingin berlangganan paket: ${active.name} (${cadenceLabel}) - ${price}. Bisa bantu proses pengirimannya?`;
const faqs=[
 ["Can I pause or skip when I am traveling or on leave?","Yes. Tell our WhatsApp concierge before 6:00 PM the evening prior, and we will pause or skip the delivery. Your remaining drops will rollover automatically."],
 ["Can I blacklist specific fruits or customize portion ratios?","Yes. Declare up to 3 blacklisted fruits or allergies during onboarding via WhatsApp. Our fruit curators will replace them with equal-value seasonal alternatives."],
 ["Exactly when is the fruit sliced, and how does it stay crisp?","Our kitchen prepares fruit at 4:30–6:30 AM inside a climate-controlled 4°C facility. The fruit is packed immediately in our moisture-lock vessels and chilled for delivery."],
 ["Do you deliver to offices and co-working hubs?","Yes. We deliver across Jakarta, including SCBD, Kuningan, Sudirman, Senopati, and TB Simatupang."]
];
return <div className="w-full">
<section className="relative overflow-hidden bg-surface pb-16 lg:pb-24 pt-10 lg:pt-14">
<div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-surface-mango/50 blur-3xl"/>
<div className="wrap relative grid lg:grid-cols-12 gap-12 items-center">
<div className="lg:col-span-6 space-y-6">
<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-soft-pear text-primary text-xs font-bold uppercase tracking-widest"><span className="w-2 h-2 rounded-full bg-secondary"/>Doorstep Wellness Rituals</div>
<h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-primary leading-[1.05]">Freshness on <em className="text-secondary font-normal">repeat.</em></h1>
<p className="text-base sm:text-lg text-on-surface-variant max-w-xl">Wholesome, flexible, pause-anytime fruit bentos. Hand-cut every sunrise inside our sterile 4°C lab and gently delivered chilled straight to your doorstep before 9:30 AM.</p>
<div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-7 pt-2">
{[["9:30 AM","Guaranteed Drop"],["12°+ Brix","Sugar Peak"],["100% Zero","Plastic Packaging"]].map(([v,l])=><div key={l}><p className="font-display text-2xl font-black text-primary">{v}</p><p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{l}</p></div>)}
</div>
<div className="flex flex-wrap items-center gap-4 pt-2"><a href="#plans" className="btn">Explore Subscription Rituals <HiOutlineArrowDown aria-hidden="true"/></a><span className="inline-flex items-center gap-2 text-sm text-on-surface-variant"><HiOutlineCalendarDays aria-hidden="true"/>Skip or pause anytime via WhatsApp</span></div>
</div>
<div className="lg:col-span-6">
<div className="relative max-w-lg mx-auto aspect-square rounded-3xl sm:rounded-[40px] overflow-hidden bg-surface-container shadow-2xl"><img className="w-full h-full object-cover" src={heroImage} alt="Freshly prepared fruit bento box"/><div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 rounded-xl sm:rounded-2xl bg-surface/95 p-3 sm:p-4 flex items-center justify-between gap-2 shadow-xl"><div className="min-w-0"><p className="font-bold text-primary text-sm sm:text-base truncate">Morning Harvest Bento</p><p className="text-xs sm:text-sm text-on-surface-variant truncate">450g hand-sliced goodness</p></div><span className="hidden sm:inline-block px-3 py-1 rounded-full bg-surface-melon text-xs font-bold">Cold-Prepared</span></div><div className="absolute top-3 left-3 sm:top-5 sm:left-5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/90 text-surface text-[10px] sm:text-xs font-bold">● Sunrise Drop Fleet Active</div></div>
</div>
</div>
</section>

<section className="bg-surface-container-low py-12 sm:py-16 lg:py-20">
<div className="wrap"><div className="max-w-2xl mx-auto text-center mb-14"><p className="text-xs font-bold uppercase tracking-widest text-secondary">Uncompromised Standard</p><h2 className="headline mt-3">How your bento arrives crisp</h2><p className="mt-4 text-on-surface-variant">From verified Indonesian orchards straight to you without oxidative browning.</p></div>
<div className="grid md:grid-cols-3 gap-6">{[
["01","Step 01 • Personalize","Tell Us About You","Choose your sweet-to-tart ratio and register any fruit allergies. We curate your customized daily rotation.","bg-surface-mango"],
["02","Step 02 • 4:30 AM Cut","We Pick & Cold-Cut","Crafted daily at ideal cellular freshness inside our certified 4°C sterile clean-prep room.","bg-surface-melon"],
["03","Step 03 • Morning Drop","Chilled Doorstep Drop","Delivered by a temperature-monitored fleet directly to your porch or office before 9:30 AM.","bg-surface-orange"]
].map(([n,k,t,d,c])=><div className="tile bg-surface" key={n}><div className={`w-14 h-14 rounded-full ${c} grid place-items-center text-xl font-black`}>{n}</div><p className="text-xs font-bold uppercase tracking-wider text-secondary mt-5">{k}</p><h3 className="font-display text-2xl font-bold text-primary mt-2">{t}</h3><p className="text-on-surface-variant text-sm mt-3">{d}</p></div>)}</div></div>
</section>

<section id="plans" className="scroll-mt-20 bg-surface py-12 sm:py-16 lg:py-20"><div className="wrap">
<div className="max-w-2xl mx-auto text-center mb-12"><p className="text-xs font-bold uppercase tracking-widest text-secondary">Curated Morning Cadences</p><h2 className="headline mt-3">Choose your seasonal ritual</h2><p className="mt-4 text-on-surface-variant">Hand-assembled bentos scaled to your weekly pace. Switch frequency, pause for trips, or change your address anytime.</p>
<div className="grid grid-cols-2 w-full max-w-md mx-auto p-1.5 rounded-full bg-surface-container-high mt-6">{[3,5].map(f=><button key={f} type="button" aria-pressed={freq===f} onClick={()=>setFreq(f)} className={`px-2 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-bold ${freq===f?"bg-primary text-surface":"text-on-surface-variant"}`}>{f} Days / Week</button>)}</div></div>
<div className="grid lg:grid-cols-3 gap-8 items-stretch">{plans.map((plan,i)=><div key={plan.name} className={`relative rounded-[32px] p-5 sm:p-8 flex flex-col justify-between ${plan.card} ${plan.popular?"lg:-translate-y-3 shadow-2xl":"shadow-lg"}`}>{plan.popular&&<div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-secondary text-surface text-[10px] sm:text-xs font-bold">Most Loved • Best Value</div>}<div className="space-y-5"><div className="flex items-start justify-between gap-3"><span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${plan.tagStyle}`}>{plan.tag}</span><span className="text-xs font-bold text-on-surface-variant">{plan.duration}</span></div><div><h3 className="font-display text-3xl font-black text-primary">{plan.name}</h3><p className="text-sm text-on-surface-variant mt-1">{plan.description}</p></div><div><p className="font-display text-4xl font-black text-primary">{prices[freq].plans[i][0]} <span className="font-body text-sm text-on-surface-variant font-normal">{plan.priceUnit}</span></p><p className="text-xs text-secondary font-bold mt-1">{prices[freq].plans[i][1]}</p></div><ul className="space-y-3 border-t border-surface-variant pt-5 text-sm">{plan.features.map(feature=><li className="flex gap-2" key={feature}><span className="text-secondary font-bold">✓</span><span>{feature}</span></li>)}</ul></div><button type="button" onClick={()=>setSelected(i)} className={`mt-8 w-full py-4 rounded-full font-bold ${selected===i||plan.popular?"bg-secondary text-surface":"bg-surface-container-high text-primary"}`}>{selected===i?"Selected ✓":plan.button}</button></div>)}</div>
</div></section>

<section className="bg-surface-container py-6 sm:py-8"><div className="wrap"><div className="max-w-5xl mx-auto rounded-[28px] bg-primary text-surface p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left"><div><p className="text-xs uppercase tracking-widest text-mango-yellow font-bold">Selected Configuration</p><h2 className="font-display text-xl sm:text-2xl font-bold mt-1">{active.name} ({cadenceLabel})</h2><p className="text-sm text-primary-fixed mt-1">Plan Total: {price} • Cut fresh at 4:30 AM • Pause anytime</p></div><ChatLink className="btn btn-yellow w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 text-sm sm:text-base" message={message}>{phone&&<FaWhatsapp aria-hidden="true"/>}{phone?"Lock In Ritual on WhatsApp":"Ask about this ritual"}</ChatLink></div></div></section>

<section className="bg-surface py-12 sm:py-16 lg:py-20"><div className="wrap"><div className="rounded-[32px] bg-surface-container-low p-4 sm:p-6 md:p-10 lg:p-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"><div className="lg:col-span-5 relative aspect-square rounded-3xl overflow-hidden"><img className="w-full h-full object-cover" src={packagingImage} alt="Sugarcane pulp fruit bento packaging"/><span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-surface text-xs font-bold"><MdOutlineRecycling aria-hidden="true"/>100% Home Compostable</span></div><div className="lg:col-span-7 space-y-5"><p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-melon text-xs font-bold uppercase"><MdOutlineEco aria-hidden="true"/>Earth-First Vessel</p><h2 className="headline">Sugarcane pulp, zero plastic. Breaks down naturally in 90 days.</h2><p className="text-on-surface-variant">Every Buah&Co. ritual is packed in sugarcane byproduct trays that return cleanly to your garden compost instead of a landfill.</p><div className="grid sm:grid-cols-2 gap-4"><div className="tile bg-surface p-5"><h3 className="font-bold text-primary flex items-center gap-2"><HiOutlineShieldCheck className="text-secondary" aria-hidden="true"/>Cold-Lock Seal</h3><p className="text-sm text-on-surface-variant mt-1">Locks moisture inside for 12 hours without drying fruit out.</p></div><div className="tile bg-surface p-5"><h3 className="font-bold text-primary flex items-center gap-2"><MdOutlineEco className="text-secondary" aria-hidden="true"/>Natural Bamboo Fork</h3><p className="text-sm text-on-surface-variant mt-1">Smooth, splinterless bamboo cutlery included with each drop.</p></div></div></div></div></div></section>

<section className="bg-surface-container-low py-12 sm:py-16 lg:py-20"><div className="wrap max-w-4xl"><div className="text-center mb-10"><p className="text-xs font-bold uppercase tracking-widest text-secondary">Subscription Transparency</p><h2 className="headline mt-3">Frequently asked questions</h2></div><div className="space-y-3">{faqs.map(([q,a],i)=><div className="rounded-2xl bg-surface p-5 shadow-sm" key={q}><button type="button" className="w-full flex justify-between items-center gap-4 text-left font-bold text-primary" aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{q}</span><span className="text-xl">{openFaq===i?<HiOutlineMinus aria-hidden="true"/>:<HiOutlinePlus aria-hidden="true"/>}</span></button>{openFaq===i&&<p className="mt-4 pt-4 border-t border-surface-variant text-on-surface-variant">{a}</p>}</div>)}</div></div></section>
</div>;
}

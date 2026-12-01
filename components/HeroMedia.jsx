"use client";
import {useState,useEffect,useRef} from "react";
import {heroPoster} from "../lib/content";
export default function HeroMedia(){
const source=process.env.NEXT_PUBLIC_HERO_VIDEO;const [enabled,setEnabled]=useState(false),[failed,setFailed]=useState(false),[playing,setPlaying]=useState(false);const ref=useRef(null);
useEffect(()=>{setEnabled(!!source);},[source]);
useEffect(()=>{if(enabled&&!failed&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)ref.current?.play().catch(()=>{});},[enabled,failed]);
return enabled&&!failed?<><video ref={ref} muted loop playsInline preload="metadata" poster={heroPoster} className="w-full h-full object-cover" src={source} onError={()=>setFailed(true)} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><button aria-label={playing?"Pause video":"Play video"} className="absolute top-3 right-3 z-20 bg-primary text-white rounded-full px-4 py-2" onClick={()=>playing?ref.current?.pause():ref.current?.play().catch(()=>{})}>{playing?"Pause":"Play"}</button></>:<img src={heroPoster} alt="Fresh fruit bento" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>;
}
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { articles } from "@/lib/insights";
export const metadata: Metadata = {title:"AI Insights | Practical Technology Guides for Uganda",description:"Practical guides on selecting AI companies, websites, business automation, retail software, procurement and AI education in Uganda.",alternates:{canonical:"/insights"}};
export default function Insights(){return <><Header/><main id="main-content" className="corp-home"><div className="corp-wrap corp-section"><p className="kicker"><i/> Nile AI Insights</p><h2 className="mt-4">Technology, explained practically.</h2><p className="hero-intro mt-5">Guides for business owners, educators and organisations making technology decisions in Uganda.</p><div className="portfolio-links mt-10">{articles.map(a=><Link key={a.slug} href={"/insights/"+a.slug}><p className="kicker">{a.category}</p><h3 className="mt-4">{a.title}<ArrowUpRight size={19}/></h3><p>{a.description}</p><p><time dateTime={a.date}>11 December 2026</time></p></Link>)}</div></div></main><Footer/></>}
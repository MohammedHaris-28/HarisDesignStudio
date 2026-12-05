import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, Layers3 } from "lucide-react";
import caseStudies from "../data/caseStudies.json";

type CaseStudy = (typeof caseStudies)[number];

const localAssetFiles = import.meta.glob("/src/assets/**/*.{png,webp,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const getProjectImage = (fileName: string) =>
  Object.entries(localAssetFiles).find(([path]) => path.toLowerCase().endsWith(`/${fileName.toLowerCase()}`))?.[1] ?? "";

const CaseStudyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((item: CaseStudy) => item.slug === slug) as CaseStudy | undefined;

  if (!study) {
    return <main className="min-h-[70vh] bg-[#F8F9FA] px-5 py-32"><div className="mx-auto max-w-3xl"><p className="font-mono text-xs uppercase tracking-[.18em] text-neutral-400">Case study not found</p><h1 className="mt-5 text-4xl font-bold tracking-tight">This project isn't available.</h1><Link to="/case-studies" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16}/> Back to case studies</Link></div></main>;
  }

  const heroImage = getProjectImage(study.heroImage);
  const galleryImages = study.gallery.map((fileName: string) => ({ fileName, src: getProjectImage(fileName) })).filter((item: {fileName:string;src:string}) => item.src);
  const otherStudies = caseStudies.filter((item: CaseStudy) => item.slug !== study.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#101211]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Open+Sans:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap');.h2c-case{font-family:"Open Sans",Inter,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}.h2c-case .display{font-family:"Sora",sans-serif;font-weight:700;letter-spacing:-.07em}.h2c-case .mono{font-family:"DM Mono",monospace;letter-spacing:.12em;text-transform:uppercase}.h2c-case .wrap{width:min(100% - 40px,1320px);margin-inline:auto}.h2c-case .eyebrow{display:flex;align-items:center;gap:9px;font:10px "DM Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#818983}.h2c-case .eyebrow:before{content:"";width:7px;height:7px;border-radius:50%;background:#50DC7D}.h2c-case .hero-image{overflow:hidden;border-radius:28px;background:#e8ebe8}.h2c-case .hero-image img{display:block;width:100%;max-height:760px;aspect-ratio:16/9;object-fit:cover}.h2c-case .section-rule{border-top:1px solid #e1e5e2}.h2c-case .info-card{border:1px solid #e3e7e4;border-radius:20px;background:white;padding:22px}.h2c-case .detail-list{display:grid;gap:12px}.h2c-case .detail-list li{display:flex;gap:10px;align-items:flex-start;color:#59615b;font-size:13px;line-height:1.8}.h2c-case .detail-list li:before{content:"";width:6px;height:6px;margin-top:8px;flex:0 0 auto;border-radius:50%;background:#50DC7D}.h2c-case .other-card{overflow:hidden;border-radius:22px;background:white;text-decoration:none;color:#101211;transition:transform .3s ease}.h2c-case .other-card:hover{transform:translateY(-4px)}@media(max-width:640px){.h2c-case .wrap{width:min(100% - 32px,1320px)}.h2c-case .hero-image{border-radius:19px}.h2c-case .hero-image img{aspect-ratio:4/3}.h2c-case .info-card{padding:18px}}`}</style>
    <div className="h2c-case">
      <section className="pb-14 pt-28 sm:pb-20 sm:pt-36">
        <div className="wrap">
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 transition-colors hover:text-[#101211]"><ArrowLeft size={15}/> All case studies</Link>
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-14">
            <div><p className="eyebrow">{study.number} / {study.category}</p><h1 className="display mt-6 text-[clamp(3.2rem,8vw,7.5rem)] leading-[.92]">{study.name}<span className="text-[#50DC7D]">.</span></h1></div>
            <div className="pb-1"><p className="text-lg leading-8 text-neutral-600">{study.shortDescription}</p><div className="mt-5 flex flex-wrap gap-2">{study.tags.map((tag:string)=><span key={tag} className="rounded-full border border-neutral-200 bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-wide text-neutral-500">{tag}</span>)}</div></div>
          </div>
          <div className="hero-image mt-10 sm:mt-14">{heroImage?<img src={heroImage} alt={`${study.name} product concept`} fetchPriority="high"/>:<div className="grid aspect-[16/9] place-items-center text-sm text-neutral-400">Add {study.heroImage} to src/assets</div>}</div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[10px] text-neutral-400"><span className="mono">Haris Design Studio / Product design case study</span><span className="mono">{study.status}</span></div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20"><p className="eyebrow">01 / Overview</p><div><h2 className="display text-4xl leading-[1.05] sm:text-6xl">A closer look at the idea.</h2><p className="mt-7 max-w-4xl text-base leading-8 text-neutral-600">{study.overview}</p><div className="mt-10 grid gap-3 sm:grid-cols-2"><div className="info-card"><p className="mono text-[9px] text-neutral-400">Design status</p><p className="mt-3 text-sm font-semibold">{study.status}</p></div><div className="info-card"><p className="mono text-[9px] text-neutral-400">Project focus</p><p className="mt-3 text-sm font-semibold">{study.category}</p></div></div></div></div></section>

      <section className="py-16 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20"><p className="eyebrow">02 / The story</p><div><h2 className="display text-4xl leading-[1.05] sm:text-6xl">Where the thinking began.</h2><p className="mt-7 max-w-4xl text-sm leading-8 text-neutral-600 sm:text-base">{study.story}</p><div className="mt-10 rounded-[24px] bg-[#101211] p-7 text-white sm:p-9"><p className="mono text-[9px] text-[#50DC7D]">Design intent</p><p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">{study.designIntent}</p></div></div></div></section>

      {galleryImages.length > 0 && <section className="bg-white py-14 sm:py-20"><div className="wrap"><p className="eyebrow">03 / Visual exploration</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{galleryImages.map((item:{fileName:string;src:string},index:number)=><div key={`${item.fileName}-${index}`} className="overflow-hidden rounded-[22px] bg-[#F0F2F0]"><img src={item.src} alt={`${study.name} design view ${index+1}`} loading="lazy" className="aspect-[4/3] w-full object-cover"/></div>)}</div></div></section>}

      <section className="py-16 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20"><p className="eyebrow">04 / Materials & finish</p><div><h2 className="display text-4xl leading-[1.05] sm:text-6xl">Material direction.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-500">These are proposed material directions for the concept, not confirmed production specifications.</p><div className="mt-8 grid gap-3 sm:grid-cols-2">{study.materials.map((material:{name:string;detail:string},index:number)=><div className="info-card" key={material.name}><p className="mono text-[9px] text-neutral-400">Material 0{index+1}</p><h3 className="mt-4 text-base font-bold">{material.name}</h3><p className="mt-3 text-sm leading-7 text-neutral-500">{material.detail}</p></div>)}</div></div></div></section>

      <section className="bg-white py-16 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20"><div><p className="eyebrow">05 / Use cases</p><h2 className="display mt-6 text-4xl leading-[1.05] sm:text-5xl">Where it could belong.</h2><ul className="detail-list mt-8">{study.useCases.map((item:string)=><li key={item}>{item}</li>)}</ul></div><div><p className="eyebrow">06 / Design details</p><h2 className="display mt-6 text-4xl leading-[1.05] sm:text-5xl">Details with intent.</h2><ul className="detail-list mt-8">{study.designDetails.map((item:string)=><li key={item}>{item}</li>)}</ul></div></div></section>

      <section className="py-16 sm:py-24"><div className="wrap grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20"><p className="eyebrow">07 / Further development</p><div><h2 className="display text-4xl leading-[1.05] sm:text-6xl">What comes next.</h2><p className="mt-7 max-w-4xl text-sm leading-8 text-neutral-600 sm:text-base">{study.developmentNotes}</p><div className="mt-7 flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-5"><Layers3 className="mt-0.5 shrink-0 text-[#50B96C]" size={19}/><p className="text-xs leading-6 text-neutral-500">This page documents a design concept and its proposed direction. It should not be interpreted as a claim that a production-ready or tested product is available.</p></div></div></div></section>

      <section className="bg-[#101211] py-16 text-white sm:py-24"><div className="wrap"><p className="mono text-[10px] text-[#50DC7D]">Continue exploring</p><div className="mt-6 flex flex-col justify-between gap-7 sm:flex-row sm:items-end"><h2 className="display max-w-2xl text-4xl leading-[1] sm:text-6xl">More ideas, different directions.</h2><Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-[#50DC7D]">All case studies <ArrowUpRight size={17}/></Link></div><div className="mt-10 grid gap-4 sm:grid-cols-2">{otherStudies.map((item:CaseStudy)=>{const image=getProjectImage(item.heroImage);return <Link key={item.slug} to={`/case-studies/${item.slug}`} className="other-card"><div className="aspect-[16/8] bg-neutral-800">{image?<img src={image} alt={item.name} className="h-full w-full object-cover" loading="lazy"/>:<div className="grid h-full place-items-center text-xs text-neutral-400">{item.name}</div>}</div><div className="flex items-center justify-between gap-3 p-5"><div><p className="mono text-[9px] text-neutral-400">{item.category}</p><h3 className="mt-2 text-xl font-bold">{item.name}</h3></div><span className="grid h-10 w-10 place-items-center rounded-full bg-[#50DC7D] text-[#101211]"><ArrowUpRight size={18}/></span></div></Link>;})}</div><div className="mt-14 border-t border-white/15 pt-8"><p className="display text-3xl sm:text-5xl">Have an idea of your own?</p><Link to="/contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#50DC7D] px-6 py-4 text-xs font-bold text-[#101211] transition-colors hover:bg-white">Discuss a project <ArrowUpRight size={16}/></Link></div></div></section>
    </div>
    </main>
  );
};

export default CaseStudyDetail;

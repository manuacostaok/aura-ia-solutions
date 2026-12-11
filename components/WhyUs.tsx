import { differentiators } from "@/data/content";
import Aurora from "./Aurora";
import Logo3D from "./Logo3D";
import RevealOnScroll from "./RevealOnScroll";
import ScrollWords from "./ScrollWords";
import Geometry from "./Geometry";
import Signal from "./Signal";

export default function WhyUs() {
  return (
    <section className="section relative isolate overflow-clip border-t-[1.5px] border-line">
      <Aurora subtle className="inset-x-0 top-6 h-[34rem]" />
      <Geometry kind="metatron" className="-left-28 top-6 w-[32rem]" />
      <Signal count={5} rotate={300} className="-right-72 top-1/2 h-[50rem] w-[50rem] -translate-y-1/2" />
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-20">
        <RevealOnScroll>
          <Logo3D className="-ml-3 h-56 w-56 sm:h-64 sm:w-64" />
          <h2 className="title mt-2">El aura es lo que hace que te noten.</h2>
          <ScrollWords
            className="mt-5 max-w-md text-lg leading-relaxed text-snow"
            text="Es la presencia que separa a tu negocio del resto. La construimos con webs a medida y pocos clientes a la vez, para cuidar cada proyecto de principio a fin."
          />
        </RevealOnScroll>

        <ul>
          {differentiators.map((item) => (
            <li key={item.id} className="rise-3d border-t-[1.5px] border-line py-7 last:border-b-[1.5px]">
              <RevealOnScroll>
                <h3 className="text-xl tracking-[-0.02em] sm:text-2xl">{item.title}</h3>
                <p className="mt-2 max-w-lg text-base leading-relaxed text-dim">{item.description}</p>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

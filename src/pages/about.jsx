import { Link } from "react-router-dom";
import HomeProgress from "../images/20.jpeg";
import HomeExterior from "../images/24.jpeg";
import JosphatPortrait from "../images/30.jpeg";

const values = [
  {
    number: "01",
    title: "Quality Construction",
    description:
      "We focus on quality workmanship, careful planning, and attention to detail throughout every stage of construction.",
  },
  {
    number: "02",
    title: "Professional Planning",
    description:
      "From architectural and structural plans to Bills of Quantities, we help clients plan their projects with clarity.",
  },
  {
    number: "03",
    title: "Client-Focused Service",
    description:
      "We aim to understand each client's needs and provide practical solutions for residential and commercial developments.",
  },
];

export default function About() {
  return (
    <main className="bg-white text-slate-900">
      <section className="relative isolate min-h-[420px] overflow-hidden bg-slate-950 text-white sm:min-h-[500px]">
        <img
          src={HomeProgress}
          alt="Rubu Construction residential building under construction, with its timber roof structure in place"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
          width="1600"
          height="900"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/15" />
        <div className="mx-auto flex min-h-[420px] max-w-7xl items-end px-6 py-16 sm:min-h-[500px] sm:items-center sm:px-10 sm:py-24 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-amber-400">
              About Rubu Construction
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
              Building with purpose.
              <span className="block text-amber-400">Planning for the future.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              We provide construction and building-related services for
              residential and commercial projects, helping clients turn their
              ideas into practical plans and spaces.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:px-12">
        <div>
          <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">
            Who We Are
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Your vision deserves careful planning.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Rubu Construction Company Limited offers general building works,
            architectural and structural planning, interior design, renovations,
            Bills of Quantities, and consultation for residential and commercial
            developments.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            Based in Eldoret, Kenya, we welcome enquiries from clients across the
            country and diaspora. Every project begins with understanding the
            client's requirements and identifying an appropriate way forward.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-md bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            Discuss Your Project <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>

        <figure className="relative">
          <img
            src={HomeExterior}
            alt="A completed residential home with a red tiled roof and front entry"
            className="h-[300px] w-full object-cover sm:h-[420px]"
            loading="lazy"
            width="1280"
            height="720"
          />
          <figcaption className="mt-3 border-l-2 border-amber-500 pl-3 text-sm text-slate-500">
            Residential home exterior
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">
              What Guides Us
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              The principles behind our work
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {values.map((value) => (
              <article key={value.title} className="border-t-2 border-amber-500 pt-5">
                <span className="text-sm font-bold tracking-widest text-slate-400">
                  {value.number}
                </span>
                <h3 className="mt-3 text-xl font-bold">{value.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1eb] px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col gap-4 border-b border-slate-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">
                The People Behind the Work
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
                Good work always has a human story.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-600">
              A personal comment from the people who know the work up close.
            </p>
          </div>

          <article className="grid overflow-hidden bg-slate-950 text-white md:grid-cols-[0.82fr_1.18fr]">
            <div className="relative min-h-[380px] bg-slate-800 sm:min-h-[500px]">
              <img
                src={JosphatPortrait}
                alt="Engineer Josphat Komen wearing a hard hat and yellow reflective vest at a construction site"
                className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
                loading="lazy"
                width="960"
                height="1280"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-amber-400" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  A comment from the site
                </p>
              </div>
              <h3 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Engineer Josphat Komen
              </h3>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-300 sm:text-base">
                Engineer &amp; Architect
              </p>

              <blockquote className="relative mt-9 border-l-4 border-amber-400 bg-white/[0.06] px-5 py-6 sm:mt-11 sm:px-7 sm:py-8">
                <span
                  className="absolute -top-5 left-4 font-serif text-6xl leading-none text-amber-400"
                  aria-hidden="true"
                >
                  “
                </span>
                <p className="font-serif text-xl italic leading-8 text-white sm:text-2xl sm:leading-9">
                  Everybody wants the keys to a beautiful house, but nobody wants
                  to hear the stories of the people who wrestled with the ground
                  to make it stand.
                </p>
              </blockquote>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-amber-500 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Planning a construction project?
            </h2>
            <p className="mt-3 text-slate-800">
              Let's discuss your ideas and requirements.
            </p>
          </div>
          <Link
            to="/contact"
            className="w-fit rounded-md bg-slate-950 px-7 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Contact Our Team <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

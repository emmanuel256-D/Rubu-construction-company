import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import constructionImage from "../images/20.jpeg";
import PlanningImage from "../images/36.jpg";
import BlueprintImage from "../images/dashboard.jpg";
import Renovation from '../images/130.jpeg'
import Drawing from '../images/drawing1.jpg'
const services = [
  {
    number: "01",
    title: "General Building Works",
    description:
      "Construction services for residential and commercial building projects, guided by the project's scope and requirements.",
    image:
      constructionImage,
  },
  {
    number: "02",
    title: "Architectural & Structural Plans",
    description:
      "Architectural design and structural planning to help clients prepare for their proposed building projects.",
    image: Drawing,
  },
  {
    number: "03",
    title: "Bills of Quantities",
    description:
      "Preparation of Bills of Quantities to help clients understand and plan the materials and costs associated with a project.",
    image: BlueprintImage,
  },
  {
    number: "04",
    title: "Interior Design",
    description:
      "Interior design solutions that consider the intended use, layout, appearance, and functionality of a space.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "05",
    title: "Renovations",
    description:
      "Building improvement and renovation work tailored to the condition of the property and the client's objectives.",
    image:
      Renovation,
  },
  {
    number: "06",
    title: "Project Consultation",
    description:
      "Consultation for residential and commercial developments to help clients evaluate their plans and next steps.",
    image: PlanningImage,
  },
  {
    number: "07",
    title: "Blueprint Printing",
    description:
      "Printing of building plans and blueprints for project documentation and reference.",
    image: BlueprintImage,
  },
];

const starterItems = [
  { item: "A", description: "Excavate oversite average 200mm to clear site, remove shrubs, grub up roots and cart away as directed", qty: 591, unit: "SM", rate: 100 },
  { item: "B", description: "Excavate average 200mm deep, remove vegetable soil and make up levels", qty: 591, unit: "SM", rate: 100 },
  { item: "C", description: "Excavate for foundation trenches not exceeding 1.50m deep from stripped level", qty: 416, unit: "CM", rate: 250 },
  { item: "D", description: "Excavate for column bases", qty: 299, unit: "CM", rate: 250 },
  { item: "E", description: "Return fill and ram", qty: 648, unit: "CM", rate: 150 },
  { item: "F", description: "Cart away surplus excavated materials and rock", qty: 67, unit: "CM", rate: 200 },
  { item: "G", description: "300mm thick approved hardcore well compacted in layers", qty: 499, unit: "SM", rate: 500 },
  { item: "H", description: "Imported filling to make up levels compacted in layers", qty: 848, unit: "CM", rate: 250 },
  { item: "J", description: "50mm thick approved blinding", qty: 499, unit: "SM", rate: 100 },
  { item: "K", description: "Treat surface of hardcore filling with approved insecticide", qty: 499, unit: "SM", rate: 250 },
];

function QuantitiesTable() {
  const [items, setItems] = useState(starterItems);
  const total = useMemo(() => items.reduce((sum, row) => sum + Number(row.qty || 0) * Number(row.rate || 0), 0), [items]);
  const update = (index, field, value) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, [field]: value } : row));

  return (
    <section className="bg-slate-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-amber-400">Quantity planner</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Build a simple Bill of Quantities</h2>
          <p className="mt-4 leading-7 text-slate-300">Use the sample ground-floor items below as a starting point. Change the quantity or rate and the amount and total will update automatically.</p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-700 bg-white text-left text-sm text-slate-900 shadow-2xl">
          <table className="min-w-[850px] w-full border-collapse">
            <thead className="bg-slate-200 text-xs uppercase tracking-wide text-slate-700"><tr><th className="border-r border-slate-300 px-3 py-3 text-left">Item</th><th className="border-r border-slate-300 px-3 py-3 text-left">Description</th><th className="border-r border-slate-300 px-3 py-3 text-right">Qty</th><th className="border-r border-slate-300 px-3 py-3 text-left">Unit</th><th className="border-r border-slate-300 px-3 py-3 text-right">Rate (KES)</th><th className="px-3 py-3 text-right">Amount (KES)</th></tr></thead>
            <tbody>{items.map((row, index) => <tr key={row.item} className="border-t border-slate-200 align-top"><td className="px-3 py-3 font-bold">{row.item}</td><td className="min-w-[360px] px-3 py-3 leading-6">{row.description}</td><td className="px-3 py-3"><input type="number" min="0" value={row.qty} onChange={(event) => update(index, "qty", event.target.value)} className="w-24 rounded border border-slate-300 px-2 py-1 text-right" aria-label={`Quantity for item ${row.item}`} /></td><td className="px-3 py-3"><input value={row.unit} onChange={(event) => update(index, "unit", event.target.value.toUpperCase())} className="w-16 rounded border border-slate-300 px-2 py-1 uppercase" aria-label={`Unit for item ${row.item}`} /></td><td className="px-3 py-3"><input type="number" min="0" value={row.rate} onChange={(event) => update(index, "rate", event.target.value)} className="w-28 rounded border border-slate-300 px-2 py-1 text-right" aria-label={`Rate for item ${row.item}`} /></td><td className="px-3 py-3 text-right font-semibold">{(Number(row.qty || 0) * Number(row.rate || 0)).toLocaleString()}</td></tr>)}</tbody>
            <tfoot><tr className="border-t-2 border-slate-900 bg-amber-100 font-bold"><td colSpan="5" className="px-3 py-4 text-right">Total carried to collection</td><td className="px-3 py-4 text-right">{total.toLocaleString()} KES</td></tr></tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <main className="bg-white text-slate-900">
      <section className="bg-slate-950 px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold uppercase tracking-[0.25em] text-amber-400">
            What We Do
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
            Practical solutions for your next building project.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Explore our construction, planning, design, and
            building-related services for residential and commercial
            developments across Kenya.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-widest text-amber-600">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              How we can help
            </h2>
          </div>
          <p className="max-w-lg leading-7 text-slate-600">
            Tell us what you are planning, and we can discuss the
            service that best matches your requirements.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  width="1280"
                  height="720"
                />
                <span className="absolute left-4 top-4 rounded bg-amber-500 px-3 py-1 font-bold text-slate-950">
                  {service.number}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex font-semibold text-amber-700 hover:text-amber-900"
                >
                  Enquire about this service →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <QuantitiesTable />

      <section className="bg-slate-100 px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-slate-600">
              Contact us to discuss your project requirements.
            </p>
          </div>
          <Link
            to="/contact"
            className="w-fit rounded-md bg-amber-500 px-7 py-3 font-semibold text-slate-950 hover:bg-amber-400"
          >
            Request an Enquiry →
          </Link>
        </div>
      </section>
    </main>
  );
}

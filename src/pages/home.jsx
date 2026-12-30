import { useState } from "react";
import { Link } from "react-router-dom";
import HeroPhoto from "../images/20.jpeg";
import AboutPhoto from "../images/23.jpeg";
import CompletedHome from "../images/24.jpeg";
import WeldingPhoto from "../images/welding.jpeg";
import CommercialSite from "../images/construct.jpg";
import Renovative from '../images/14.jpeg';

const features = [
  {
    icon: "🛡️",
    title: "Quality Workmanship",
    text: "Built to last, with attention to every detail.",
  },
  {
    icon: "◷",
    title: "Reliable Delivery",
    text: "We value your time and plan every stage carefully.",
  },
  {
    icon: "♙",
    title: "Skilled Professionals",
    text: "A committed team focused on quality construction.",
  },
  {
    icon: "♧",
    title: "Sustainable Building",
    text: "Thoughtful solutions for people and the environment.",
  },
];

const services = [
  {
    number: "01",
    title: "Residential Construction",
    text: "From family homes to modern luxury residences, we help turn building plans into reality.",
    image: CompletedHome,
  },
  {
    number: "02",
    title: "Commercial Buildings",
    text: "Functional, durable spaces designed around business needs and long-term value.",
    image: CommercialSite,
  },
  {
    number: "03",
    title: "Renovations & Remodeling",
    text: "Upgrade existing spaces with practical improvements and a fresh, modern finish.",
    image: Renovative,
  },
  {
  number: "04",
  title: "Welding Services",
  text: "Strong, durable welding and custom metal fabrication for gates, grills, steel structures, and other metalwork.",
  image: WeldingPhoto,
},
];

function RubuAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [messages, setMessages] = useState([{ from: "bot", text: "Hello! I’m Rubu Assistant. What construction help do you need today?" }]);
  const options = [
    { label: "Build a house", reply: "We can help with residential construction, plans, quantities and project consultation. Would you like to speak with the team?", contact: true },
    { label: "Get a quotation", reply: "For an accurate quotation or Bill of Quantities, our team needs your drawings and project details. Please call or WhatsApp us.", contact: true },
    { label: "Renovation or welding", reply: "We handle renovations, remodeling, gates, grills and custom metalwork. Share a photo or brief description with our team.", contact: true },
    { label: "See your projects", reply: "You can explore our house, bridge and structural drawing projects on the Projects page.", link: "/projects" },
  ];
  const choose = (option) => setMessages((current) => [...current, { from: "user", text: option.label }, { from: "bot", text: option.reply, contact: option.contact, link: option.link }]);
  const answerQuestion = (event) => {
    event.preventDefault();
    const questionText = question.trim();
    if (!questionText) return;
    const query = questionText.toLowerCase();
    const fallbackReplies = [
      "Sorry, at the moment I don’t have a full report for that request. Please text us on WhatsApp and our team will guide you.",
      "I’m sorry, I can’t confirm those details from the website yet. Please call us so we can discuss your project properly.",
      "That needs a personal review from our construction team. Please email your drawings or details and we will respond.",
    ];
    let reply = ""; let contact = false; let link = "";
    if (query.includes("service") || query.includes("do you") || query.includes("offer")) reply = "Rubu Construction offers general building works, architectural and structural plans, Bills of Quantities, interior design, renovations, project consultation and blueprint printing.";
    else if (query.includes("price") || query.includes("cost") || query.includes("quote") || query.includes("quantity") || query.includes("boq")) { reply = "For a proper price or Bill of Quantities, we need your drawings, location and project scope. Please call or WhatsApp us with those details."; contact = true; }
    else if (query.includes("project") || query.includes("bridge") || query.includes("house") || query.includes("drawing")) { reply = "You can view our residential house, bridge and structural drawing projects on the Projects page."; link = "/projects"; }
    else if (query.includes("renovat") || query.includes("weld") || query.includes("gate") || query.includes("grill")) { reply = "We can help with renovations, remodeling, welding, gates, grills and custom metalwork. Send us a description or photo by WhatsApp."; contact = true; }
    else if (query.includes("contact") || query.includes("phone") || query.includes("call") || query.includes("email")) { reply = "You can call or WhatsApp us on +254 724 899 484, or email rubuconstructioncompany@gmail.com."; contact = true; }
    else { reply = fallbackReplies[fallbackIndex]; setFallbackIndex((index) => (index + 1) % fallbackReplies.length); contact = true; }
    setMessages((current) => [...current, { from: "user", text: questionText }, { from: "bot", text: reply, contact, link }]);
    setQuestion("");
  };

  return <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
    {open && <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div className="bg-slate-950 px-4 py-4 text-white"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-amber-400">Rubu Assistant</p><p className="mt-1 text-sm text-slate-300">Quick project guidance</p></div><button onClick={() => setOpen(false)} className="text-2xl leading-none text-slate-300" aria-label="Close assistant">×</button></div></div>
      <div className="max-h-72 space-y-3 overflow-y-auto p-4">{messages.map((message, index) => <div key={`${message.text}-${index}`} className={message.from === "user" ? "ml-8 rounded-xl bg-amber-100 px-3 py-2 text-sm text-slate-800" : "mr-4 rounded-xl bg-slate-100 px-3 py-2 text-sm leading-6 text-slate-700"}>{message.text}{message.contact && <div className="mt-3 flex flex-wrap gap-2"><a href="tel:+254724899484" className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white">Call us</a><a href="https://wa.me/254724899484" target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white">Text / WhatsApp</a><a href="mailto:rubuconstructioncompany@gmail.com" className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700">Email</a></div>}{message.link && <Link to={message.link} className="mt-2 inline-block font-bold text-amber-700">Open projects →</Link>}</div>)}</div>
      <div className="border-t border-slate-200 p-3"><form onSubmit={answerQuestion} className="flex gap-2"><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about our services..." className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-amber-500" aria-label="Ask Rubu Assistant a question" /><button type="submit" className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-bold text-slate-950">Ask</button></form><p className="mb-2 mt-3 text-xs font-semibold text-slate-500">Or choose an option:</p><div className="grid grid-cols-2 gap-2">{options.map((option) => <button key={option.label} onClick={() => choose(option)} className="rounded-lg border border-slate-300 px-2 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-amber-500 hover:bg-amber-50">{option.label}</button>)}</div></div>
    </div>}
    <button onClick={() => setOpen((value) => !value)} className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-3 font-bold text-slate-950 shadow-xl transition hover:bg-amber-400 sm:px-5" aria-label="Open Rubu Assistant"><span className="text-lg">✦</span><span className="hidden sm:inline">Ask Rubu Assistant</span><span className="sm:hidden">Help</span></button>
  </div>;
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <RubuAssistant />
      <section className="relative flex min-h-[650px] items-center bg-slate-950">
        <img
          src={HeroPhoto}
          alt="Rubu Construction residential building under construction, with timber roof framing"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
          width="1600"
          height="900"
        />
        

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/10" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
          
            <p className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
              <span className="h-0.5 w-10 bg-amber-400" />
              Building today. Better tomorrow.
            </p>

            <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
              Quality Construction
              <span className="mt-2 block text-amber-400">
                For a Stronger Future.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Rubu Construction Limited is dedicated to delivering dependable
              construction solutions for residential and commercial projects.
              From the first plan to the final finish, we put quality first.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-md bg-amber-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-300"
              >
                Explore Our Services <span>→</span>
              </Link>

              <Link
                to="/contact"
                className="rounded-md border border-white/70 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-slate-950"
              >
                Request a Quote
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-6 text-sm text-slate-200">
              <span>✓ Quality-focused approach</span>
              <span>✓ Client-first service</span>
              <span>✓ Built around your needs</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-amber-400 lg:block" />
      </section>

      {/* FEATURES */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-6 sm:grid-cols-2 sm:px-10 sm:divide-y-0 lg:grid-cols-4 lg:px-12">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex gap-4 py-8 sm:px-5 lg:px-4"
            >
              <span className="text-3xl text-amber-500" aria-hidden="true">
                {feature.icon}
              </span>
              <div>
                <h2 className="font-extrabold text-slate-900">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {feature.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div className="relative">
          <img
            src={AboutPhoto}
            alt="Construction professionals working on a building project"
            className="h-[430px] w-full rounded-xl object-cover shadow-xl sm:h-[520px]"
            loading="lazy"
            width="960"
            height="1280"
          />

          <div className="absolute -bottom-5 right-4 max-w-xs rounded-lg border-l-4 border-amber-400 bg-slate-950 p-5 text-white shadow-xl sm:-right-5">
            <p className="text-xl font-black">Built with purpose.</p>
            <p className="mt-1 text-sm text-slate-300">
              Every project starts with understanding your vision.
            </p>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            <span className="h-0.5 w-9 bg-amber-400" />
            About Rubu Construction
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
            We Build More Than Structures.
            <span className="mt-2 block text-amber-500">
              We Build Possibilities.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Every successful building begins with a clear vision and a team
            committed to bringing it to life. Rubu Construction Limited aims to
            provide practical construction solutions shaped around each
            client's requirements.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            We believe good construction combines thoughtful planning,
            responsible workmanship, clear communication, and attention to
            detail at every stage.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 border-b-2 border-amber-400 pb-2 font-extrabold transition hover:text-amber-600"
          >
            Discover Our Company <span>→</span>
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
                What We Do
              </p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">
                Construction Solutions
                <span className="block text-amber-500">That Deliver.</span>
              </h2>
            </div>

            <Link
              to="/services"
              className="font-bold text-slate-800 transition hover:text-amber-600"
            >
              View All Services →
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    width="1280"
                    height="720"
                  />
                  <span className="absolute bottom-0 left-0 bg-amber-400 px-5 py-3 text-lg font-black text-slate-950">
                    {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-extrabold">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600">
                    {service.text}
                  </p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-amber-600 hover:text-slate-950"
                  >
                    Learn More <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-20 sm:px-10 lg:px-12">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
              Let's Build Something Great
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-5xl">
              Have a Construction Project in Mind?
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Tell us about your plans. Let's discuss the right way to move
              your project forward.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-md bg-amber-400 px-8 py-4 font-extrabold text-slate-950 transition hover:bg-amber-300 md:self-center"
          >
            Talk to Our Team <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import House07 from "../../7.jpeg";
import House09 from "../images/9.jpeg";
import House10 from "../images/10.jpeg";
import House12 from "../images/12.jpeg";
import House14 from "../images/14.jpeg";
import House16 from "../images/16.jpeg";
import House17 from "../images/17.jpeg";
import House19 from "../images/19.jpeg";
import House20 from "../images/20.jpeg";
import House21 from "../images/21.jpeg";
import House22 from "../images/22.jpeg";
import House23 from "../images/23.jpeg";
import House24 from "../images/24.jpeg";
import House25 from "../images/25.jpeg";
import House27 from "../images/27.jpeg";
import House29 from "../images/29.jpeg";
import BridgeStructure from "../images/57.jpeg";
import BridgeSite from "../images/construct.jpg";
import SiteSurvey from "../images/31.jpeg";

const albums = [
  {
    id: "bridge",
    title: "Bridge & Structural Works",
    category: "Bridge project",
    description:
      "Site views of the bridge and its structural work, gathered in one album.",
    cover: BridgeStructure,
    coverAlt: "Reinforcement arranged for a large structural foundation",
    photos: [
      {
        src: BridgeStructure,
        alt: "Steel reinforcement arranged around a large structural foundation",
        caption: "Foundation reinforcement",
      },
      {
        src: BridgeSite,
        alt: "Concrete construction site with scaffolding and workers",
        caption: "Concrete works on site",
      },
      {
        src: SiteSurvey,
        alt: "Survey equipment and construction activity at a site",
        caption: "Surveying and site work",
      },
    ],
  },
  {
    id: "house",
    title: "Residential House",
    category: "House project",
    description:
      "Follow this home from masonry and roof framing through to its finished exterior.",
    cover: House24,
    coverAlt: "Residential home with a red tiled roof and front entry",
    photos: [
      { src: House07, alt: "Early masonry work on a residential building", caption: "Masonry work" },
      { src: House09, alt: "Block walls and concrete beams taking shape", caption: "Wall construction" },
      { src: House10, alt: "Residential blockwork and concrete framing", caption: "Structural masonry" },
      { src: House12, alt: "Front view of a residential building under construction", caption: "Building progress" },
      { src: House14, alt: "Close view of masonry blockwork", caption: "Masonry detail" },
      { src: House16, alt: "Timber roof frame above a residential building", caption: "Roof framing" },
      { src: House17, alt: "Workers assembling the timber roof structure", caption: "Roof work on site" },
      { src: House19, alt: "Timber roof trusses across the house structure", caption: "Roof structure" },
      { src: House20, alt: "Residential building with its timber roof frame in place", caption: "House construction" },
      { src: House21, alt: "Residential house with a tiled roof nearing completion", caption: "Exterior progress" },
      { src: House22, alt: "Front exterior of a residential house", caption: "Home exterior" },
      { src: House23, alt: "Residential house exterior with a front porch", caption: "Front elevation" },
      { src: House24, alt: "Residential home with a red tiled roof and front entry", caption: "Residential home" },
      { src: House25, alt: "Residential house illuminated after dark", caption: "Evening view" },
      { src: House27, alt: "Side exterior of a finished residential home", caption: "Completed exterior" },
      { src: House29, alt: "Front view of a residential home with a tiled roof", caption: "Home from the front" },
    ],
  },
];

export default function Projects() {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [page, setPage] = useState(0);
  const bookRef = useRef(null);

  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    if (selectedAlbum && !book.open) book.showModal();
    if (!selectedAlbum && book.open) book.close();
  }, [selectedAlbum]);

  useEffect(() => {
    if (!selectedAlbum) return undefined;
    function handleKeyDown(event) {
      if (event.key === "ArrowRight") {
        setPage((current) => (current + 1) % selectedAlbum.photos.length);
      }
      if (event.key === "ArrowLeft") {
        setPage((current) => (current - 1 + selectedAlbum.photos.length) % selectedAlbum.photos.length);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedAlbum]);

  function openAlbum(album) {
    setPage(0);
    setSelectedAlbum(album);
  }

  function movePage(direction) {
    setPage((current) =>
      (current + direction + selectedAlbum.photos.length) % selectedAlbum.photos.length,
    );
  }

  const currentPhoto = selectedAlbum?.photos[page];

  return (
    <main className="bg-white text-slate-900">
      <section className="bg-slate-950 px-6 py-20 text-white sm:px-10 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-amber-400">
            Our Projects
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
            Open a project. See how it took shape.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Browse each project as its own photo album, from site work through
            the details of the build.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-10 sm:py-20 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-[0.18em] text-amber-700">
              Project albums
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              From the site, page by page
            </h2>
          </div>
          <p className="max-w-lg leading-7 text-slate-600">
            Select an album to open the photo book. Use the arrows or keyboard
            to move through the pictures.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {albums.map((album, index) => (
            <button
              key={album.id}
              type="button"
              onClick={() => openAlbum(album)}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
              aria-label={`Open ${album.title} photo album, ${album.photos.length} photos`}
            >
              <div className="relative aspect-[1.55] overflow-hidden bg-slate-100">
                <img
                  src={album.cover}
                  alt={album.coverAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 border border-white/70 bg-slate-950/50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {album.category}
                </span>
                <span className="absolute bottom-5 right-5 border border-white/70 bg-slate-950/55 px-3 py-2 text-sm font-semibold text-white">
                  {String(album.photos.length).padStart(2, "0")} photographs
                </span>
                <span className="absolute bottom-5 left-5 text-2xl font-bold text-white sm:text-3xl">
                  {album.title}
                </span>
              </div>
              <div className="flex items-start justify-between gap-5 border-b border-slate-200 py-5">
                <p className="max-w-lg leading-7 text-slate-600">{album.description}</p>
                <span className="shrink-0 pt-1 font-bold text-amber-700 transition group-hover:translate-x-1">
                  Open album <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <dialog
        ref={bookRef}
        aria-label={selectedAlbum ? `${selectedAlbum.title} photo book` : "Project photo book"}
        onClose={() => setSelectedAlbum(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedAlbum(null);
        }}
        className="m-auto max-h-[100dvh] w-full max-w-none border-0 bg-slate-950/90 p-0 text-slate-900 backdrop:bg-slate-950/80 sm:p-4 lg:p-8"
      >
        {selectedAlbum && currentPhoto && (
          <section className="mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col bg-[#f5f1e9] shadow-2xl sm:min-h-0 sm:max-h-[92dvh]">
            <header className="flex items-center justify-between gap-4 border-b border-slate-300 px-5 py-4 sm:px-7">
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-amber-700">
                  Rubu Construction · Project album
                </p>
                <h2 className="mt-1 text-lg font-bold sm:text-2xl">{selectedAlbum.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAlbum(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-300 text-2xl leading-none text-slate-800 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                aria-label="Close photo book"
              >
                ×
              </button>
            </header>

            <div className="grid min-h-0 flex-1 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative flex min-h-[40vh] items-center justify-center border-b border-slate-300 bg-[#e9e5de] p-4 sm:min-h-[52vh] lg:border-b-0 lg:border-r lg:p-8">
                <img
                  key={currentPhoto.src}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  className="max-h-[52vh] w-full object-contain sm:max-h-[62vh]"
                />
                <button
                  type="button"
                  onClick={() => movePage(-1)}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/80 bg-slate-950/70 text-xl text-white transition hover:bg-amber-500 hover:text-slate-950 sm:left-5"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => movePage(1)}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/80 bg-slate-950/70 text-xl text-white transition hover:bg-amber-500 hover:text-slate-950 sm:right-5"
                >
                  →
                </button>
              </div>

              <div className="flex min-h-0 flex-col justify-between p-5 sm:p-7 lg:p-9">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                    Photograph {String(page + 1).padStart(2, "0")} / {String(selectedAlbum.photos.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
                    {currentPhoto.caption}
                  </h3>
                  <p className="mt-4 max-w-md leading-7 text-slate-600">
                    {currentPhoto.alt}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between border-t border-slate-300 pt-4">
                    <span className="text-sm text-slate-500">Turn the page</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => movePage(-1)}
                        className="border border-slate-400 px-4 py-2 font-semibold transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={() => movePage(1)}
                        className="bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Choose a photograph">
                    {selectedAlbum.photos.map((photo, photoIndex) => (
                      <button
                        key={`${photo.caption}-${photoIndex}`}
                        type="button"
                        onClick={() => setPage(photoIndex)}
                        aria-label={`Show photograph ${photoIndex + 1}: ${photo.caption}`}
                        aria-current={photoIndex === page ? "true" : undefined}
                        className={`h-14 w-16 shrink-0 overflow-hidden border-2 transition sm:h-16 sm:w-20 ${photoIndex === page ? "border-amber-500" : "border-transparent opacity-70 hover:opacity-100"}`}
                      >
                        <img src={photo.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </dialog>

      <section className="bg-amber-500 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to discuss your building plans?
            </h2>
            <p className="mt-3 text-slate-800">
              Tell us about your project, wherever you are in Kenya.
            </p>
          </div>
          <Link
            to="/contact"
            className="w-fit rounded-md bg-slate-950 px-7 py-3 font-bold text-white transition hover:bg-slate-800"
          >
            Contact Us <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

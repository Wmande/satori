"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

import Landing from "./landing/page";
import Karusel from "../components/karusel";
import Mark from "@/components/mark";
import Vision from "@/components/vision";
import Navbar from "@/components/navbar";

import { Loader2 } from "lucide-react";

const API =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

function formatPrice(price) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(price);
}

// Shape a raw DB listing into the format Karusel expects
function toKaruselItem(listing) {
  const flag =
    listing.area
      ?.trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 3)
      .toUpperCase() || "LST";

  return {
    flag,
    image:
      listing.image_url ||
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    price: `${formatPrice(listing.price)}/month`,
    name: listing.name,
    location: listing.area,
    guests: `${listing.guests} guest${listing.guests !== 1 ? "s" : ""}`,
    description: listing.description,
    features: listing.amenities?.length
      ? listing.amenities
      : ["Available now"],
  };
}

// Shape a raw DB listing into the listing card format
function toCardItem(listing) {
  return {
    id: listing.id,
    title: listing.name,
    price: `${formatPrice(listing.price)}/month`,
    location: listing.area,
    guests: `${listing.bedrooms} bedroom${
      listing.bedrooms !== 1 ? "s" : ""
    }`,
    image:
      listing.image_url ||
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    description: listing.description,
  };
}

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
    </div>
  );
}

export default function Page() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const fetchListings = useCallback(async (signal) => {
    try {
      setLoading(true);
      setFetchError(null);

      const res = await fetch(`${API}/api/listings`, { signal });

      if (!res.ok) {
        throw new Error("Failed to load listings");
      }

      const data = await res.json();

      setListings(data.listings || []);
    } catch (err) {
      if (err.name !== "AbortError") {
        setFetchError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchListings(controller.signal);

    return () => controller.abort();
  }, [fetchListings]);

  // Called by Navbar when a listing is successfully created — prepend instantly, no refetch
  const handleListingCreated = useCallback((newListing) => {
    setListings((prev) => [newListing, ...prev]);
  }, []);

  // Latest 3 listings power the Karusel
  const featured = useMemo(
    () => listings.slice(0, 3).map(toKaruselItem),
    [listings]
  );

  const cardItems = useMemo(
    () => listings.map(toCardItem),
    [listings]
  );

  return (
    <main className="bg-zinc-950 text-white">
      <Navbar onListingCreated={handleListingCreated} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,.08),_transparent_35%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-8">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-amber-200 font-light">
                  Sarabi by Nairobi
                </span>

                <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight leading-tight">
                  Find your next home in Nairobi's finest neighborhoods.
                </h1>
              </div>

              <p className="text-base font-light sm:text-lg text-zinc-300 max-w-2xl leading-8">
                Sarabi connects hosts and guests with premium listings,
                thoughtful design, and flexible rental solutions.
              </p>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-900/80 shadow-2xl">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-amber-500/20 via-transparent to-sky-500/10 blur-3xl" />

              <div className="relative rounded-[2rem] overflow-hidden">
                <Landing />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured — latest 3 user-created listings */}
      <section id="featured" className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                Featured rentals
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
                Select from our spotlight collection.
              </h2>
            </div>

            <p className="text-sm text-zinc-300 max-w-xl">
              Browse tastefully styled rentals, each prepared with care and
              ready for your next stay.
            </p>
          </div>

          <div className="mt-10">
            {loading ? (
              <SectionLoader />
            ) : featured.length > 0 ? (
              <Karusel items={featured} />
            ) : (
              <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
                <p className="text-zinc-400">
                  No featured listings yet.
                </p>

                <p className="text-zinc-600 text-sm">
                  Create the first listing using the button above.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* All Listings */}
      <section id="listings" className="bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              Available now
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Rental listings made effortless.
            </h2>

            <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
              From cozy city suites to bold cultural residences, each listing
              includes premium amenities and flexible booking options.
            </p>
          </div>

          {loading ? (
            <SectionLoader />
          ) : fetchError ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <p className="text-red-400 text-sm">
                {fetchError}
              </p>

              <button
                onClick={() => fetchListings()}
                className="rounded-full border border-white/20 px-6 py-3 text-sm text-zinc-300 hover:border-white/50 transition"
              >
                Try again
              </button>
            </div>
          ) : cardItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
              <p className="text-zinc-400">
                No listings yet.
              </p>

              <p className="text-zinc-600 text-sm">
                Hit "Create listing" to add your first property.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {cardItems.map((listing) => (
                <article
                  key={listing.id}
                  className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/80 shadow-2xl transition hover:-translate-y-1 hover:border-amber-400/30"
                >
                  <div className="relative h-72 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />

                    <Image
                      src={listing.image}
                      alt={listing.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-x-0 bottom-0 z-20 p-5 text-white">
                      <p className="text-sm uppercase tracking-[0.25em] text-amber-200 font-light">
                        Rent now
                      </p>

                      <h3 className="mt-2 text-2xl font-bold">
                        {listing.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-6 gap-4">
                    <div className="flex items-center justify-between text-sm font-light text-zinc-400 uppercase tracking-[0.2em]">
                      <span>{listing.location}</span>
                      <span>{listing.guests}</span>
                    </div>

                    <p className="text-zinc-300 leading-7 flex-1">
                      {listing.description}
                    </p>

                    <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                          Price
                        </p>

                        <p className="mt-0.5 text-xl font-semibold text-white">
                          {listing.price}
                        </p>
                      </div>

                      <button className="w-full rounded-full bg-zinc-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-amber-500 hover:text-zinc-950">
                        Book
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="bg-zinc-950 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Mark />
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Vision />
        </div>
      </section>
    </main>
  );
}
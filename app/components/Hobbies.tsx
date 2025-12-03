"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import HobbyModal from "./HobbyModal";
import {
  MdInterests,
  MdTravelExplore,
  MdDirectionsBike,
  MdHiking,
  MdDirectionsCar,
  MdMovie,
  MdMusicNote,
  MdLocationOn,
  MdRoute
} from "react-icons/md";

type HobbyType = "travel" | "cycling" | "hiking" | "roadtrips" | "movies" | "music" | null;

export default function Hobbies() {
  const [activeModal, setActiveModal] = useState<HobbyType>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <section className="mb-32">
      <SectionHeader
        id="hobbies"
        icon={<MdInterests className="w-5 h-5 text-emerald-400" />}
        title="Hobbies & Interests"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <button
          onClick={() => setActiveModal("travel")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdTravelExplore className="w-12 h-12 text-blue-400" />
          <h3 className="font-semibold text-base">Travel</h3>
        </button>
        <button
          onClick={() => setActiveModal("cycling")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdDirectionsBike className="w-12 h-12 text-emerald-400" />
          <h3 className="font-semibold text-base">Cycling</h3>
        </button>
        <button
          onClick={() => setActiveModal("hiking")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdHiking className="w-12 h-12 text-amber-400" />
          <h3 className="font-semibold text-base">Hiking</h3>
        </button>
        <button
          onClick={() => setActiveModal("roadtrips")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdDirectionsCar className="w-12 h-12 text-purple-400" />
          <h3 className="font-semibold text-base">Road Trips</h3>
        </button>
        <button
          onClick={() => setActiveModal("movies")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdMovie className="w-12 h-12 text-red-400" />
          <h3 className="font-semibold text-base">Movies & Series</h3>
        </button>
        <button
          onClick={() => setActiveModal("music")}
          className="bg-stone-800/40 border border-stone-700/50 p-8 rounded-xl hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all flex flex-col items-center text-center gap-4 cursor-pointer"
        >
          <MdMusicNote className="w-12 h-12 text-pink-400" />
          <h3 className="font-semibold text-base">Music</h3>
        </button>
      </div>

      {/* Music Modal */}
      <HobbyModal
        isOpen={activeModal === "music"}
        onClose={closeModal}
        title="Music - 2025 Replay"
      >
        <MusicContent />
      </HobbyModal>

      {/* Movies & Series Modal */}
      <HobbyModal
        isOpen={activeModal === "movies"}
        onClose={closeModal}
        title="Movies & Series"
      >
        <MoviesContent />
      </HobbyModal>

      {/* Hiking Modal */}
      <HobbyModal
        isOpen={activeModal === "hiking"}
        onClose={closeModal}
        title="Hiking"
      >
        <HikingContent />
      </HobbyModal>

      {/* Cycling Modal */}
      <HobbyModal
        isOpen={activeModal === "cycling"}
        onClose={closeModal}
        title="Cycling"
      >
        <CyclingContent />
      </HobbyModal>

      {/* Travel Modal */}
      <HobbyModal
        isOpen={activeModal === "travel"}
        onClose={closeModal}
        title="Travel"
      >
        <TravelContent />
      </HobbyModal>

      {/* Road Trips Modal */}
      <HobbyModal
        isOpen={activeModal === "roadtrips"}
        onClose={closeModal}
        title="Road Trips"
      >
        <RoadTripsContent />
      </HobbyModal>
    </section>
  );
}

// Music Content Component
function MusicContent() {
  const topArtists = [
    { name: "David Guetta", minutes: "1,034 Minutes" },
    { name: "Dash Berlin", minutes: "1,002 Minutes" },
    { name: "Tiësto", minutes: "863 Minutes" },
    { name: "Avicii", minutes: "818 Minutes" },
  ];

  const topSongs = [
    { title: "Higher Love", artist: "Kygo & Whitney Houston", plays: 35 },
    { title: "People Of The Night", artist: "Dash Berlin, Disfunktion & Chris Arnott", plays: 34 },
    { title: "Peanut Butter Jelly", artist: "Galantis", plays: 27 },
    { title: "Katchi (Ofenbach vs. Nick Waterhouse)", artist: "Ofenbach & Nick Waterhouse", plays: 27 },
  ];

  const topGenres = ["Dance", "Electronic", "House", "Pop", "Trance"];

  return (
    <div className="space-y-8">
      {/* Top Artists */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-neutral-100">Top Artists</h3>
        <p className="text-neutral-400 text-sm mb-4">702 total artists</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topArtists.map((artist, index) => (
            <div
              key={artist.name}
              className="bg-gradient-to-br from-pink-500/10 to-orange-500/10 border border-pink-500/20 p-6 rounded-xl"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-pink-400">{index + 1}</span>
                <div>
                  <h4 className="font-semibold text-lg text-neutral-100">{artist.name}</h4>
                  <p className="text-neutral-400 text-sm">{artist.minutes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Songs */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-neutral-100">Top Songs</h3>
        <p className="text-neutral-400 text-sm mb-4">1,173 total songs</p>
        <div className="space-y-3">
          {topSongs.map((song, index) => (
            <div
              key={song.title}
              className="bg-gradient-to-br from-pink-500/10 to-fuchsia-500/10 border border-pink-500/20 p-4 rounded-xl flex items-center gap-4"
            >
              <span className="text-2xl font-bold text-pink-400 min-w-[2rem]">{index + 1}</span>
              <div className="flex-1">
                <h4 className="font-semibold text-neutral-100">{song.title}</h4>
                <p className="text-neutral-400 text-sm">{song.artist}</p>
              </div>
              <span className="text-neutral-400 text-sm">{song.plays} plays</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Genres */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-neutral-100">Top Genres</h3>
        <div className="space-y-3">
          {topGenres.map((genre, index) => (
            <div
              key={genre}
              className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 p-4 rounded-xl flex items-center gap-4"
            >
              <span className="text-4xl font-bold text-purple-400 min-w-[3rem]">{index + 1}</span>
              <h4 className="text-2xl font-bold text-neutral-100">{genre}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Movies & Series Content Component
function MoviesContent() {
  const favorites = [
    { title: "Up", type: "Movie" },
    { title: "Untouchable", type: "Movie" },
    { title: "The Office", type: "Series" },
    { title: "Breaking Bad", type: "Series" },
    { title: "Presumed Innocent", type: "Series" },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-6 text-neutral-100">Top 5 Favorites</h3>
      <div className="space-y-3">
        {favorites.map((item, index) => (
          <div
            key={item.title}
            className="bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 p-6 rounded-xl flex items-center gap-4 hover:border-red-500/40 transition-all"
          >
            <span className="text-4xl font-bold text-red-400 min-w-[3rem]">{index + 1}</span>
            <div>
              <h4 className="text-xl font-semibold text-neutral-100">{item.title}</h4>
              <p className="text-neutral-400 text-sm">{item.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Hiking Content Component
function HikingContent() {
  const locations = [
    "Vedder River",
    "New West Fraser River",
    "Bowen Island",
    "Harrison Hot Springs",
    "Lynn Valley"
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-6 text-neutral-100">Favorite Hiking Spots</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {locations.map((location) => (
          <div
            key={location}
            className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 p-6 rounded-xl hover:border-amber-500/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <MdLocationOn className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <h4 className="font-semibold text-lg text-neutral-100">{location}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Cycling Content Component
function CyclingContent() {
  return (
    <div className="text-center">
      <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 p-6 rounded-xl">
        <Image
          src="/hugo_bike.jpeg"
          alt="Hugo's bike"
          width={800}
          height={600}
          className="rounded-lg object-cover w-full h-auto"
        />
      </div>
    </div>
  );
}

// Travel Content Component
function TravelContent() {
  const countries = [
    { name: "Mexico", code: "MX", flag: "🇲🇽" },
    { name: "Canada", code: "CA", flag: "🇨🇦" },
    { name: "USA", code: "US", flag: "🇺🇸" },
    { name: "Argentina", code: "AR", flag: "🇦🇷" },
    { name: "France", code: "FR", flag: "🇫🇷" },
    { name: "Italy", code: "IT", flag: "🇮🇹" },
    { name: "Germany", code: "DE", flag: "🇩🇪" },
    { name: "Austria", code: "AT", flag: "🇦🇹" },
    { name: "Czech Republic", code: "CZ", flag: "🇨🇿" },
    { name: "Spain", code: "ES", flag: "🇪🇸" },
    { name: "China", code: "CN", flag: "🇨🇳" },
    { name: "Singapore", code: "SG", flag: "🇸🇬" },
    { name: "Japan", code: "JP", flag: "🇯🇵" },
    { name: "Malaysia", code: "MY", flag: "🇲🇾" },
    { name: "Vietnam", code: "VN", flag: "🇻🇳" },
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-6 text-neutral-100">Places I&apos;ve Been</h3>
      <div className="flex flex-wrap gap-3">
        {countries.map((country) => (
          <div
            key={country.code}
            className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 px-4 py-3 rounded-lg hover:border-blue-500/40 transition-all flex items-center gap-2"
          >
            <span className="text-2xl">{country.flag}</span>
            <span className="font-semibold text-neutral-100">{country.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Road Trips Content Component
function RoadTripsContent() {
  const route = [
    { city: "Querétaro", state: "Querétaro", country: "Mexico" },
    { city: "Austin", state: "Texas", country: "USA" },
    { city: "Las Cruces", state: "New Mexico", country: "USA" },
    { city: "Phoenix", state: "Arizona", country: "USA" },
    { city: "Santa Clarita", state: "California", country: "USA" },
    { city: "Sacramento", state: "California", country: "USA" },
    { city: "Vancouver", state: "Washington", country: "USA" },
    { city: "New Westminster", state: "British Columbia", country: "Canada" }
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-6 text-neutral-100">Longest Road Trip</h3>

      {/* Stats Card */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 p-6 rounded-xl mb-6">
        <div className="flex items-center justify-center gap-3">
          <MdRoute className="w-8 h-8 text-purple-400" />
          <div className="text-center">
            <p className="text-4xl font-bold text-purple-300">5,822.7 km</p>
            <p className="text-neutral-400 text-sm mt-1">Total Distance</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-6 rounded-xl">
        <div className="space-y-3">
          {route.map((location, index) => (
            <div key={`${location.city}-${index}`} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-purple-500/20 border-2 border-purple-400 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-purple-400">{index + 1}</span>
                </div>
                {index < route.length - 1 && (
                  <div className="w-0.5 h-8 bg-purple-500/30" />
                )}
              </div>
              <div className="flex-1 bg-stone-800/50 border border-stone-700/50 px-4 py-3 rounded-lg">
                <p className="font-semibold text-neutral-100">{location.city}</p>
                <p className="text-neutral-400 text-sm">{location.state}, {location.country}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-6 border-t border-stone-700/50">
          <div className="flex items-center gap-2 text-neutral-300">
            <MdRoute className="w-5 h-5 text-purple-400" />
            <span className="text-sm">Epic journey across North America</span>
          </div>
        </div>
      </div>
    </div>
  );
}

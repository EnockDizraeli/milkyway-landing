import { useState } from "react"
import { GameCard } from './GameCard'
import { CTAButton } from './CTAButton'
import  GAMES  from '../data/games'


const FILTERS = ["ALL", "KENO", "SLOTS", "FISH", "OTHERS"]

export default function GamesSection() {
  const [activeFilter, setActiveFilter] = useState("ALL")

  const filteredGames =
    activeFilter === "ALL"
      ? GAMES
      : GAMES.filter(game => game.category === activeFilter)

  return (
    <section className="w-full bg-black px-6 py-24 text-white">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center space-y-6">
        <p className="text-sm uppercase tracking-widest">Games</p>

        <h2 className="heading-2 uppercase">
          <span className="text-[#fffa32]">One </span>
          Partner
          <span className="text-[#fffa32]"> Games</span>
        </h2>

        <p className="text-white/80">
          Enjoy a wide selection of fish table games designed for smooth play on
          any device. Jump in anytime and experience arcade-level excitement.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`h-12 rounded-full px-8 text-sm uppercase transition btn
              ${
                activeFilter === filter
                  ? "bg-[#4842FA] text-white active-filter"
                  : "border border-white text-white hover:bg-white hover:text-black bg-transparent"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredGames.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 flex flex-wrap justify-center gap-6">
        <CTAButton label="Facebook Page" variant="primary" />
        <CTAButton label="Join The Milky Way" variant="secondary" />
      </div>
    </section>
  )
}

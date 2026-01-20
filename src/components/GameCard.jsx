export function GameCard({ game }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#464646] bg-[#090909]">
      <img
        src={game.image}
        alt={game.name}
        loading="lazy"
        className="h-72 w-full object-cover"
      />

      <div className="p-6">
        <p className="text-xl font-semibold uppercase text-white">
          {game.name}
        </p>
      </div>
    </div>
  )
}

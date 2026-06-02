"use client";

import { useRouter, usePathname } from "next/navigation";

export default function GameCenter() {
  const ROUTER = useRouter();

  const games = [
    {
      name: "Super Ace",
      image: "/games/SUPERACE.webp",
    },
    {
      name: "Sugar Rush 1000",
      image: "/games/SUGAR_RUSH_1000.webp",
    },
    {
      name: "Wild Bounty Showdown",
      image: "/games/WILDBOUNTYSHOWDOWN.webp",
    },
    {
      name: "Super Ace Deluxe",
      image: "/games/SUPER-ACE-DELUXE.webp",
    },
    {
      name: "Pinata Wins",
      image: "/games/PINATAWINS.webp",
    },
    {
      name: "Sweet Bonanza 1000",
      image: "/games/SWEET_BONANZA_1000.webp",
    },
  ];

  function handleClickOfTiles() {
    ROUTER.push("/play")
  }

  return (
    <section className="pt-5">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold mb-3">Games</h3>
        <div className="grid gap-2 grid-cols-3  xl:grid-cols-3">
          {games.map((game, index) => (
            <div
              onClick={handleClickOfTiles}
              key={index}
              className="group overflow-hidden rounded-2xl border bg-[#1b5629]/20 transition-all duration-300 hover:-translate-y-2 hover:border-[#eac95d] hover:shadow-[0_0_30px_rgba(234,201,93,0.25)]"
            >
              <div className="relative  overflow-hidden">
                <img
                  src={game.image}
                  alt={game.name}
                  className="h-[13vh] w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-2">
                <div className="mb-2 text-xs text-center font-bold text-white">
                  {game.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

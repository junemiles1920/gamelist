import { GameList } from "@/components/game-list"
import type React from "react";

export default function HomePage() {
  return (
    <>
        <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Featured Games</h2>
            <p className="text-gray-600">Play instantly or download to enjoy offline</p>
        </div>
        <GameList />
    </>
  )
}

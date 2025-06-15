export interface Game {
  id: string;
  title: string;
  thumbnail: string;
  type: "play" | "download";
  url: string;
  description?: string;
  category?: string;
}

export const gamesData: Game[] = [
  {
    id: "1",
    title: "Game Vault",
    thumbnail: "/images/gamevault.png",
    type: "download",
    url: "https://download.gamevault999.com/",
    description:
      "Unlock the Game Vault and discover a treasure trove of casino games.",
    category: "Casino",
  },
  {
    id: "2",
    title: "Firekirin",
    thumbnail: "/images/firekirin.png",
    type: "play",
    url: "http://start.firekirin.xyz:8580/index.html",
    description:
      "Experience Firekirin's immersive fish shooting games and slot machines.",
    category: "Casino",
  },
  {
    id: "3",
    title: "Juwa",
    thumbnail: "/images/juwa.png",
    type: "download",
    url: "https://dl.juwa777.com/",
    description:
      "Dive into Juwa's world of fish games and slot machines for endless entertainment.",
    category: "Casino",
  },
  {
    id: "4",
    title: "Orionstars",
    thumbnail: "/images/orionstars.png",
    type: "play",
    url: "http://start.orionstars.vip:8580/index.html",
    description:
      "Play Orionstars online with a variety of slot games and fish shooting games.",
    category: "Casino",
  },
  {
    id: "5",
    title: "Moolah",
    thumbnail: "/images/moolah.png",
    type: "play",
    url: "https://moolah.vip:8888/",
    description:
      "Win big with Moolah's exciting casino games and progressive jackpots.",
    category: "Casino",
  },
  {
    id: "6",
    title: "Cash Machine",
    thumbnail: "/images/cashmachine.png",
    type: "play",
    url: "https://www.cashmachine777.com/",
    description:
      "Spin the reels on Cash Machine's premium slot games and win real prizes.",
    category: "Casino",
  },
  {
    id: "7",
    title: "Vblink",
    thumbnail: "/images/vblink.png",
    type: "play",
    url: "https://www.vblink777.club/",
    description:
      "Enjoy Vblink's collection of sweepstakes games and slot machines online.",
    category: "Sweepstakes",
  },
  {
    id: "8",
    title: "Game Room",
    thumbnail: "/images/gameroom.png",
    type: "play",
    url: "https://www.gameroom777.com/",
    description:
      "Enter the Game Room for a complete casino gaming experience with multiple game types.",
    category: "Casino",
  },
  {
    id: "9",
    title: "Vegas Sweeps",
    thumbnail: "/images/vegas.png",
    type: "play",
    url: "https://m.lasvegassweeps.com/",
    description:
      "Bring Las Vegas to your device with Vegas Sweeps' authentic casino games.",
    category: "Sweepstakes",
  },
  {
    id: "10",
    title: "Cash Vault",
    thumbnail: "/images/cashvault.png",
    type: "download",
    url: "https://download.cashvault777.com/",
    description:
      "Experience the thrill of casino gaming with Cash Vault's exciting slot machines and games.",
    category: "Casino",
  },
  {
    id: "11",
    title: "Casino Royale",
    thumbnail: "/images/casinoroyale.png",
    type: "play",
    url: "http://m.casinoroyale07.com/",
    description:
      "Experience royal treatment with Casino Royale's premium gaming collection.",
    category: "Casino",
  },
  {
    id: "12",
    title: "Milkyway",
    thumbnail: "/images/milkyway.png",
    type: "play",
    url: "https://milkywayapp.xyz/",
    description:
      "Journey through the Milkyway of gaming with exciting slots and fish games.",
    category: "Casino",
  },
  {
    id: "13",
    title: "Ultra Panda",
    thumbnail: "/images/ultrapanda.png",
    type: "play",
    url: "http://www.ultrapanda.mobi/",
    description:
      "Join Ultra Panda for an ultimate gaming experience with fish shooting and slots.",
    category: "Casino",
  },
  {
    id: "14",
    title: "River Sweeps",
    thumbnail: "/images/riversweeps.png",
    type: "play",
    url: "https://river777.com/",
    description:
      "Flow with River Sweeps and enjoy their collection of sweepstakes casino games.",
    category: "Sweepstakes",
  },
  {
    id: "15",
    title: "Panda Master",
    thumbnail: "/images/pandamaster.png",
    type: "play",
    url: "https://pandamaster.vip:8888/",
    description:
      "Master the art of gaming with Panda Master's exciting fish games and slots.",
    category: "Casino",
  },
  {
    id: "16",
    title: "E-Game",
    thumbnail: "/images/egame.png",
    type: "play",
    url: "https://www.egame99.club/",
    description:
      "Dive into E-Game's digital casino world with modern gaming technology.",
    category: "Casino",
  },
  {
    id: "17",
    title: "HighStakes",
    thumbnail: "/images/highstakes.png",
    type: "download",
    url: "https://dl.highstakesweeps.com/",
    description:
      "Play for high stakes with premium sweepstakes games and big winning opportunities.",
    category: "Sweepstakes",
  },
  {
    id: "18",
    title: "High Roller (Android)",
    thumbnail: "/images/highroller.png",
    type: "download",
    url: "https://gameslist.online/HighRoller.apk",
    description:
      "Download the High Roller Android app for premium casino gaming on your mobile device.",
    category: "Casino",
  },
];

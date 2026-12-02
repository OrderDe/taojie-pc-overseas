// Video showcase data — the owner's intro film, the white-pearl TECH
// TALK feature and six factory showcase films. (The 62 TikTok re-edits
// were removed on 2026-12-02: the source clips carried a third-party
// brand's title cards.) The mp4 files and poster frames live in
// public/media/ (kept out of git; see .gitignore) and are copied into
// dist verbatim by the build. The asset folder is named media/ (not
// videos/) so it can never shadow the /videos route.
export const VIDEOS = [
  {
    "rank": 0,
    "title": "Meet Ryan — Owner of Car Paint Factory (Wengyuan, Guangdong, China)",
    "src": "/media/intro-ryan.mp4",
    "poster": "/media/posters/intro-ryan.jpg",
    "views": 0,
    "duration": 47
  },
  {
    "rank": 1,
    "title": "TECH TALK: How to Mix White Pearl — Crystal vs Regular Pearl, Check the Flop at 45°",
    "src": "/media/white-pearl.mp4",
    "poster": "/media/posters/white-pearl.jpg",
    "views": 0,
    "duration": 107
  },
  {
    "rank": 2,
    "title": "Bright Red Pour: Fresh Colour Flowing Into the Tin",
    "src": "/media/ai-01-pour-red.mp4",
    "poster": "/media/posters/ai-01-pour-red.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 3,
    "title": "Top-Down Black: Deep Gloss Filling a Willis Tin",
    "src": "/media/ai-02-topdown-black.mp4",
    "poster": "/media/posters/ai-02-topdown-black.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 4,
    "title": "Warehouse Walkthrough: Pallets of Willis Paint, Ready to Ship",
    "src": "/media/ai-03-warehouse.mp4",
    "poster": "/media/posters/ai-03-warehouse.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 5,
    "title": "Loading Day: Forklifts Filling a Container for Export",
    "src": "/media/ai-04-loading.mp4",
    "poster": "/media/posters/ai-04-loading.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 6,
    "title": "In the Booth: Spraying a Pearl White Door Panel",
    "src": "/media/ai-05-spray-booth.mp4",
    "poster": "/media/posters/ai-05-spray-booth.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 7,
    "title": "Pearl Purple Up Close: Fine Pearl, Liquid-Satin Flow",
    "src": "/media/ai-06-pearl-purple.mp4",
    "poster": "/media/posters/ai-06-pearl-purple.jpg",
    "views": 0,
    "duration": 13
  }
];

// Video showcase data — the owner's intro film, the white-pearl TECH
// TALK feature and six factory showcase films. (62 TikTok re-edits were removed on 2026-12-02 for carrying a
// third-party brand's title cards; 44 of them were de-branded the same day
// — head title card cut, frame-checked, own corner badge added — and
// restored below. 17 clips with the brand printed on the cans and 1 clip
// with a readable tool-brand print were dropped for good.) The mp4 files and poster frames live in
// public/media/ (kept out of git; see .gitignore) and are copied into
// dist verbatim by the build. The asset folder is named media/ (not
// videos/) so it can never shadow the /videos route.
// 2026-12-03: the 11 quick-app factory films were moved to the front
// (ranks 1-11) at the owner's request; the intro film now sits at rank 12.
// 2026-12-03 (later): 10 colour films rebuilt entirely from the owner's
// own materials (the branded originals were dropped for good) were
// inserted right after the intro film at ranks 13-22.
export const VIDEOS = [    {
    "rank": 1,
    "title": "Our Factory Gate — Wengyuan County, Shaoguan, Guangdong",
    "src": "/media/factory-gate.mp4",
    "poster": "/media/posters/factory-gate.jpg",
    "views": 0,
    "duration": 15
  },
  {
    "rank": 2,
    "title": "Factory Exterior — Shaoguan Sunyes Chemical, Our Production Base",
    "src": "/media/factory-exterior.mp4",
    "poster": "/media/posters/factory-exterior.jpg",
    "views": 0,
    "duration": 15
  },
  {
    "rank": 3,
    "title": "Inside the Mixing Hall — Stainless Toner Tanks in Rows",
    "src": "/media/mixing-tanks.mp4",
    "poster": "/media/posters/mixing-tanks.jpg",
    "views": 0,
    "duration": 15
  },
  {
    "rank": 4,
    "title": "Raw Material Warehouse — Drums Ready for Production",
    "src": "/media/warehouse-drums.mp4",
    "poster": "/media/posters/warehouse-drums.jpg",
    "views": 0,
    "duration": 5
  },
  {
    "rank": 5,
    "title": "Filling Line: COOLVI C-300 Fast Dry Hardener",
    "src": "/media/filling-hardener.mp4",
    "poster": "/media/posters/filling-hardener.jpg",
    "views": 0,
    "duration": 10
  },
  {
    "rank": 6,
    "title": "Filling Line: COOLVI B-9800 High Gloss Clearcoat",
    "src": "/media/filling-clearcoat.mp4",
    "poster": "/media/posters/filling-clearcoat.jpg",
    "views": 0,
    "duration": 8
  },
  {
    "rank": 7,
    "title": "Filling Line: COOLVI B-400",
    "src": "/media/filling-b400.mp4",
    "poster": "/media/posters/filling-b400.jpg",
    "views": 0,
    "duration": 12
  },
  {
    "rank": 8,
    "title": "MoonColor Warehouse — Our Company's Brand for Home & Building Coatings",
    "src": "/media/mooncolor-warehouse.mp4",
    "poster": "/media/posters/mooncolor-warehouse.jpg",
    "views": 0,
    "duration": 7
  },
  {
    "rank": 9,
    "title": "Copper Pearl — Pouring a Fresh Batch",
    "src": "/media/qimo-copper-pearl.mp4",
    "poster": "/media/posters/qimo-copper-pearl.jpg",
    "views": 0,
    "duration": 12
  },
  {
    "rank": 10,
    "title": "Stone Paint Colour Cards — Building Coatings Range",
    "src": "/media/stone-paint-cards.mp4",
    "poster": "/media/posters/stone-paint-cards.jpg",
    "views": 0,
    "duration": 15
  },
  {
    "rank": 11,
    "title": "Inside the Showroom — Wall Finishes on Display",
    "src": "/media/showroom-interior.mp4",
    "poster": "/media/posters/showroom-interior.jpg",
    "views": 0,
    "duration": 15
  },
  {
    "rank": 12,
    "title": "Meet Ryan — Owner of Car Paint Factory (Wengyuan, Guangdong, China)",
    "src": "/media/intro-ryan.mp4",
    "poster": "/media/posters/intro-ryan.jpg",
    "views": 0,
    "duration": 47
  },
  {
    "rank": 13,
    "title": "Deep Blue Metallic — Rich Colour, Fresh Off Our Mixing Bench",
    "src": "/media/rank09-own.mp4",
    "poster": "/media/posters/rank09-own.jpg",
    "views": 0,
    "duration": 31
  },
  {
    "rank": 14,
    "title": "Crystal Purple Pearl — Special Effect Colour That Shifts in the Light",
    "src": "/media/rank16-own.mp4",
    "poster": "/media/posters/rank16-own.jpg",
    "views": 0,
    "duration": 31
  },
  {
    "rank": 15,
    "title": "Crystal White Pearl — Fine Pearl, Clean and Bright",
    "src": "/media/rank20-own.mp4",
    "poster": "/media/posters/rank20-own.jpg",
    "views": 0,
    "duration": 29
  },
  {
    "rank": 16,
    "title": "Crystal Red Pearl — Medium Red With Real Depth",
    "src": "/media/rank23-own.mp4",
    "poster": "/media/posters/rank23-own.jpg",
    "views": 0,
    "duration": 30
  },
  {
    "rank": 17,
    "title": "2K Matte Black — Flat, Tough and Understated",
    "src": "/media/rank27-own.mp4",
    "poster": "/media/posters/rank27-own.jpg",
    "views": 0,
    "duration": 28
  },
  {
    "rank": 18,
    "title": "Special Effect Pearl — Super White With a Green Flop",
    "src": "/media/rank30-own.mp4",
    "poster": "/media/posters/rank30-own.jpg",
    "views": 0,
    "duration": 28
  },
  {
    "rank": 19,
    "title": "Bright Red Metallic — A Red That Turns Heads",
    "src": "/media/rank35-own.mp4",
    "poster": "/media/posters/rank35-own.jpg",
    "views": 0,
    "duration": 31
  },
  {
    "rank": 20,
    "title": "Crystal Green Pearl — Special Effect Colour, Fresh Off the Bench",
    "src": "/media/rank39-own.mp4",
    "poster": "/media/posters/rank39-own.jpg",
    "views": 0,
    "duration": 31
  },
  {
    "rank": 21,
    "title": "Dark Green — Deep Gloss With Real Depth",
    "src": "/media/rank43-own.mp4",
    "poster": "/media/posters/rank43-own.jpg",
    "views": 0,
    "duration": 31
  },
  {
    "rank": 22,
    "title": "Glass Crystal White Pearl — Extra-Sparkle Special Effect",
    "src": "/media/rank57-own.mp4",
    "poster": "/media/posters/rank57-own.jpg",
    "views": 0,
    "duration": 27
  },
  {
    "rank": 23,
    "title": "TECH TALK: How to Mix White Pearl — Crystal vs Regular Pearl, Check the Flop at 45°",
    "src": "/media/white-pearl.mp4",
    "poster": "/media/posters/white-pearl.jpg",
    "views": 0,
    "duration": 107
  },
  {
    "rank": 24,
    "title": "Bright Red Pour: Fresh Colour Flowing Into the Tin",
    "src": "/media/ai-01-pour-red.mp4",
    "poster": "/media/posters/ai-01-pour-red.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 25,
    "title": "Top-Down Black: Deep Gloss Filling a Willis Tin",
    "src": "/media/ai-02-topdown-black.mp4",
    "poster": "/media/posters/ai-02-topdown-black.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 26,
    "title": "Warehouse Walkthrough: Pallets of Willis Paint, Ready to Ship",
    "src": "/media/ai-03-warehouse.mp4",
    "poster": "/media/posters/ai-03-warehouse.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 27,
    "title": "Loading Day: Forklifts Filling a Container for Export",
    "src": "/media/ai-04-loading.mp4",
    "poster": "/media/posters/ai-04-loading.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 28,
    "title": "In the Booth: Spraying a Pearl White Door Panel",
    "src": "/media/ai-05-spray-booth.mp4",
    "poster": "/media/posters/ai-05-spray-booth.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 29,
    "title": "Pearl Purple Up Close: Fine Pearl, Liquid-Satin Flow",
    "src": "/media/ai-06-pearl-purple.mp4",
    "poster": "/media/posters/ai-06-pearl-purple.jpg",
    "views": 0,
    "duration": 13
  },
  {
    "rank": 30,
    "title": "Pearl Purple Car Paint That Shifts With the Light",
    "src": "/media/20240428_7362722900740181253.mp4",
    "poster": "/media/posters/20240428_7362722900740181253.jpg",
    "views": 10900,
    "duration": 4
  },
  {
    "rank": 31,
    "title": "Bright Red, Zero Apologies: A Red That Turns Heads in the Booth",
    "src": "/media/20240428_7362719964328938757.mp4",
    "poster": "/media/posters/20240428_7362719964328938757.jpg",
    "views": 10800,
    "duration": 6
  },
  {
    "rank": 32,
    "title": "The Finish Everyone Stops Scrolling For - Special Effect Car Paint in Motion",
    "src": "/media/20240401_7352835841724632325.mp4",
    "poster": "/media/posters/20240401_7352835841724632325.jpg",
    "views": 9754,
    "duration": 4
  },
  {
    "rank": 33,
    "title": "Pearl Black: The Deep, Quiet Shine Every Painter Wants to Spray",
    "src": "/media/20240507_7366168295420071186.mp4",
    "poster": "/media/posters/20240507_7366168295420071186.jpg",
    "views": 5179,
    "duration": 5
  },
  {
    "rank": 34,
    "title": "Mixing a Pearl Silver Palette by Hand - Inside Our Colour Lab",
    "src": "/media/20240315_7346494540242636037.mp4",
    "poster": "/media/posters/20240315_7346494540242636037.jpg",
    "views": 4863,
    "duration": 6
  },
  {
    "rank": 35,
    "title": "Pearl White Done Right: Clean, Bright and Full of Sparkle",
    "src": "/media/20240509_7366917314563804422.mp4",
    "poster": "/media/posters/20240509_7366917314563804422.jpg",
    "views": 4702,
    "duration": 4
  },
  {
    "rank": 36,
    "title": "Pure Silver, Liquid Metal Look - Customisable Refinish Colour",
    "src": "/media/20240327_7350985426171137285.mp4",
    "poster": "/media/posters/20240327_7350985426171137285.jpg",
    "views": 4545,
    "duration": 6
  },
  {
    "rank": 37,
    "title": "Dark Green With Real Depth - Not Your Average Fleet Green",
    "src": "/media/20240417_7358772729350229254.mp4",
    "poster": "/media/posters/20240417_7358772729350229254.jpg",
    "views": 1307,
    "duration": 11
  },
  {
    "rank": 38,
    "title": "Orange That Pops Under Any Light - Custom Car Paint Colour",
    "src": "/media/20240509_7366912343621537029.mp4",
    "poster": "/media/posters/20240509_7366912343621537029.jpg",
    "views": 1132,
    "duration": 4
  },
  {
    "rank": 39,
    "title": "Silver Gray: The Understated Colour That Sells Itself",
    "src": "/media/20240419_7359505590034435334.mp4",
    "poster": "/media/posters/20240419_7359505590034435334.jpg",
    "views": 956,
    "duration": 4
  },
  {
    "rank": 40,
    "title": "Grass Green, Fresh Off the Mixing Bench",
    "src": "/media/20240419_7359500904690617606.mp4",
    "poster": "/media/posters/20240419_7359500904690617606.jpg",
    "views": 927,
    "duration": 5
  },
  {
    "rank": 41,
    "title": "Glass Green - A Clear, Gem-Like Green for Standout Finishes",
    "src": "/media/20240412_7356919689353727238.mp4",
    "poster": "/media/posters/20240412_7356919689353727238.jpg",
    "views": 898,
    "duration": 6
  },
  {
    "rank": 42,
    "title": "Silver White With a Soft Pearl Glow",
    "src": "/media/20240413_7357153732016016646.mp4",
    "poster": "/media/posters/20240413_7357153732016016646.jpg",
    "views": 885,
    "duration": 6
  },
  {
    "rank": 43,
    "title": "Today's Bench Work: Dialling In a Pearl Blue",
    "src": "/media/20240315_7346489854353558790.mp4",
    "poster": "/media/posters/20240315_7346489854353558790.jpg",
    "views": 822,
    "duration": 8
  },
  {
    "rank": 44,
    "title": "Pick a Colour, Any Colour - Tell Us Your Favourite in the Comments",
    "src": "/media/20240408_7355439845503700230.mp4",
    "poster": "/media/posters/20240408_7355439845503700230.jpg",
    "views": 793,
    "duration": 7
  },
  {
    "rank": 45,
    "title": "Laser Silver: Sharp, Bright and Mirror-Clean",
    "src": "/media/20240418_7359007811323448582.mp4",
    "poster": "/media/posters/20240418_7359007811323448582.jpg",
    "views": 758,
    "duration": 5
  },
  {
    "rank": 46,
    "title": "Dark Blue, Full-Length Look - 17 Seconds of Deep Gloss",
    "src": "/media/20240507_7366175179283680530.mp4",
    "poster": "/media/posters/20240507_7366175179283680530.jpg",
    "views": 751,
    "duration": 15
  },
  {
    "rank": 47,
    "title": "Inside the Factory: Where Your Next Paint Order Starts",
    "src": "/media/20240614_7380310554121948422.mp4",
    "poster": "/media/posters/20240614_7380310554121948422.jpg",
    "views": 681,
    "duration": 8
  },
  {
    "rank": 48,
    "title": "Is This Bright Enough for You? Twenty Seconds, You Decide",
    "src": "/media/20240105_7320502442976677125.mp4",
    "poster": "/media/posters/20240105_7320502442976677125.jpg",
    "views": 659,
    "duration": 17
  },
  {
    "rank": 49,
    "title": "Hand-Mixed at the Bench: No Machines, Just a Colourist's Eye",
    "src": "/media/20240613_7379791475648875781.mp4",
    "poster": "/media/posters/20240613_7379791475648875781.jpg",
    "views": 655,
    "duration": 12
  },
  {
    "rank": 50,
    "title": "From Our Mixing Room to Your Spray Booth",
    "src": "/media/20240615_7380681573768727813.mp4",
    "poster": "/media/posters/20240615_7380681573768727813.jpg",
    "views": 643,
    "duration": 8
  },
  {
    "rank": 51,
    "title": "Custom Colour, Mixed to Order - See How It Flows",
    "src": "/media/20240408_7355441263698578693.mp4",
    "poster": "/media/posters/20240408_7355441263698578693.jpg",
    "views": 634,
    "duration": 6
  },
  {
    "rank": 52,
    "title": "Cobalt Blue - Bold, Saturated and Ready for Clear Coat",
    "src": "/media/20240423_7360877416111279366.mp4",
    "poster": "/media/posters/20240423_7360877416111279366.jpg",
    "views": 618,
    "duration": 5
  },
  {
    "rank": 53,
    "title": "Dark Red on the Mixer - Fresh From Our Factory Line",
    "src": "/media/20240616_7381052703520099590.mp4",
    "poster": "/media/posters/20240616_7381052703520099590.jpg",
    "views": 591,
    "duration": 7
  },
  {
    "rank": 54,
    "title": "Another Batch, Another Booth-Ready Colour Leaving the Factory",
    "src": "/media/20240615_7380867107094875397.mp4",
    "poster": "/media/posters/20240615_7380867107094875397.jpg",
    "views": 581,
    "duration": 11
  },
  {
    "rank": 55,
    "title": "Simple Pleasure: Watching a Perfect Colour Come Together",
    "src": "/media/20240313_7345787427635629318.mp4",
    "poster": "/media/posters/20240313_7345787427635629318.jpg",
    "views": 571,
    "duration": 10
  },
  {
    "rank": 56,
    "title": "Black Gold - When Black Decides to Show Off",
    "src": "/media/20240423_7360884157087501574.mp4",
    "poster": "/media/posters/20240423_7360884157087501574.jpg",
    "views": 561,
    "duration": 5
  },
  {
    "rank": 57,
    "title": "Pearl Green: Spring's Colour, Bottled for the Booth",
    "src": "/media/20240319_7348007346674732294.mp4",
    "poster": "/media/posters/20240319_7348007346674732294.jpg",
    "views": 445,
    "duration": 7
  },
  {
    "rank": 58,
    "title": "Dark Blue, Honest Opinion Needed - Yay or Nay?",
    "src": "/media/20240322_7349070487214918917.mp4",
    "poster": "/media/posters/20240322_7349070487214918917.jpg",
    "views": 436,
    "duration": 4
  },
  {
    "rank": 59,
    "title": "Yellow Pearl: Sunshine With a Shimmer",
    "src": "/media/20240313_7345794777348132101.mp4",
    "poster": "/media/posters/20240313_7345794777348132101.jpg",
    "views": 344,
    "duration": 7
  },
  {
    "rank": 60,
    "title": "The Shade That Wins Hearts - A Colour Made to Be Loved",
    "src": "/media/20240401_7352839756121754885.mp4",
    "poster": "/media/posters/20240401_7352839756121754885.jpg",
    "views": 314,
    "duration": 6
  },
  {
    "rank": 61,
    "title": "Effect Pigments Doing Their Thing, Up Close",
    "src": "/media/20240118_7325361845714357510.mp4",
    "poster": "/media/posters/20240118_7325361845714357510.jpg",
    "views": 304,
    "duration": 7
  },
  {
    "rank": 62,
    "title": "Deep Purple With a Royal Streak",
    "src": "/media/20240327_7350959328213486854.mp4",
    "poster": "/media/posters/20240327_7350959328213486854.jpg",
    "views": 282,
    "duration": 8
  },
  {
    "rank": 63,
    "title": "Second Round at the Mixing Bench - Hand-Blended Colour, Take Two",
    "src": "/media/20240612_7379698726190763270.mp4",
    "poster": "/media/posters/20240612_7379698726190763270.jpg",
    "views": 275,
    "duration": 10
  },
  {
    "rank": 64,
    "title": "Built in Our Factory, Ready for Your Market",
    "src": "/media/20240109_7322042903767813381.mp4",
    "poster": "/media/posters/20240109_7322042903767813381.jpg",
    "views": 274,
    "duration": 9
  },
  {
    "rank": 65,
    "title": "Your Turn: Which Colour Should We Mix Next?",
    "src": "/media/20240322_7349079621444340997.mp4",
    "poster": "/media/posters/20240322_7349079621444340997.jpg",
    "views": 273,
    "duration": 5
  },
  {
    "rank": 66,
    "title": "The Pour Never Lies - Judging a Colour by Its Flow",
    "src": "/media/20240116_7324617594932169990.mp4",
    "poster": "/media/posters/20240116_7324617594932169990.jpg",
    "views": 267,
    "duration": 8
  },
  {
    "rank": 67,
    "title": "Rose Colour: Soft Pink With a Pearl Attitude",
    "src": "/media/20240308_7343840207407435013.mp4",
    "poster": "/media/posters/20240308_7343840207407435013.jpg",
    "views": 256,
    "duration": 10
  },
  {
    "rank": 68,
    "title": "Customisable Colour, Made by the Manufacturer, Not a Middleman",
    "src": "/media/20240111_7322761248985156869.mp4",
    "poster": "/media/posters/20240111_7322761248985156869.jpg",
    "views": 248,
    "duration": 6
  },
  {
    "rank": 69,
    "title": "Bright Colours Only: Which One Gets Your Vote?",
    "src": "/media/20240319_7348014484910329093.mp4",
    "poster": "/media/posters/20240319_7348014484910329093.jpg",
    "views": 244,
    "duration": 6
  },
  {
    "rank": 70,
    "title": "Fifteen Seconds Inside a Working Paint Factory",
    "src": "/media/20240118_7325362207884086534.mp4",
    "poster": "/media/posters/20240118_7325362207884086534.jpg",
    "views": 243,
    "duration": 13
  },
  {
    "rank": 71,
    "title": "Made to Your Spec: Custom Colour Mixing in Action",
    "src": "/media/20240111_7322760924383677702.mp4",
    "poster": "/media/posters/20240111_7322760924383677702.jpg",
    "views": 229,
    "duration": 11
  },
  {
    "rank": 72,
    "title": "Third Visit to the Bench: Hand-Mixing, Slow and Precise",
    "src": "/media/20240612_7379605998924762374.mp4",
    "poster": "/media/posters/20240612_7379605998924762374.jpg",
    "views": 181,
    "duration": 14
  },
  {
    "rank": 73,
    "title": "The Long Pour: 26 Seconds With a Colour That Keeps Changing",
    "src": "/media/20240104_7320170149661789445.mp4",
    "poster": "/media/posters/20240104_7320170149661789445.jpg",
    "views": 72,
    "duration": 24
  }
];

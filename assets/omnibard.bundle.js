(function() {
"use strict";

// === src/catalog.js ===
﻿// OmniBard 2.0 - Каталог локаций, музыки, погоды, окружения и разовых эффектов

const MUSIC_TRACKS = {
  wilds: {
    id: "wilds",
    title: "Into the Wilds",
    composer: "Scott Buckley",
    src: "audio/music/into-the-wilds.mp3",
    duration: 246.831,
    moods: ["heroic", "mystery"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/into-the-wilds/"
  },
  sea: {
    id: "sea",
    title: "The Great Sea",
    composer: "Scott Buckley",
    src: "audio/music/the-great-sea.mp3",
    duration: 280.32,
    moods: ["mystery", "heroic"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/the-great-sea/"
  },
  amberlight: {
    id: "amberlight",
    title: "Amberlight",
    composer: "Scott Buckley",
    src: "audio/music/amberlight.mp3",
    duration: 282.932,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/amberlight/"
  },
  threeSheets: {
    id: "threeSheets",
    title: "Three Sheets to the Wind",
    composer: "Scott Buckley",
    src: "audio/music/three-sheets-to-the-wind.mp3",
    duration: 200.359,
    moods: ["heroic", "calm"],
    combat: true,
    sourceUrl: "https://www.scottbuckley.com.au/library/three-sheets-to-the-wind/"
  },
  mountains: {
    id: "mountains",
    title: "Path Through the Mountains",
    composer: "Scott Buckley",
    src: "audio/music/path-through-the-mountains.mp3",
    duration: 321.019,
    moods: ["mystery", "calm", "tense"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/path-through-the-mountains/"
  },
  adventure: {
    id: "adventure",
    title: "Call to Adventure",
    composer: "Scott Buckley",
    src: "audio/music/call-to-adventure.mp3",
    duration: 259.892,
    moods: ["heroic"],
    combat: true,
    sourceUrl: "https://www.scottbuckley.com.au/library/call-to-adventure/"
  },
  dragonLullaby: {
    id: "dragonLullaby",
    title: "A Dragon's Lullaby (2023 Remaster)",
    composer: "Scott Buckley",
    src: "audio/music/a-dragons-lullaby.mp3",
    duration: 168.176,
    moods: ["mystery", "tense"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/a-dragons-lullaby/"
  },
  glow: {
    id: "glow",
    title: "Glow",
    composer: "Scott Buckley",
    src: "audio/music/glow.mp3",
    duration: 191.112,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/glow/"
  },
  simplicity: {
    id: "simplicity",
    title: "Simplicity",
    composer: "Scott Buckley",
    src: "audio/music/simplicity.mp3",
    duration: 184.555,
    moods: ["calm"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/simplicity/"
  },
  homeWasYou: {
    id: "homeWasYou",
    title: "Home Was You",
    composer: "Scott Buckley",
    src: "audio/music/home-was-you.mp3",
    duration: 269.427,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/home-was-you/"
  },
  clearSkies: {
    id: "clearSkies",
    title: "Clear Skies",
    composer: "Scott Buckley",
    src: "audio/music/clear-skies.mp3",
    duration: 195.03,
    moods: ["calm", "heroic"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/clear-skies/"
  },
  riseAbove: {
    id: "riseAbove",
    title: "Rise Above",
    composer: "Scott Buckley",
    src: "audio/music/rise-above.mp3",
    duration: 267.912,
    moods: ["heroic"],
    combat: true,
    sourceUrl: "https://www.scottbuckley.com.au/library/rise-above/"
  },
  ageOfWonder: {
    id: "ageOfWonder",
    title: "Age of Wonder",
    composer: "Scott Buckley",
    src: "audio/music/age-of-wonder.mp3",
    duration: 350.981,
    moods: ["mystery", "heroic"],
    combat: false,
    sourceUrl: "https://www.scottbuckley.com.au/library/age-of-wonder/"
  },
  ritesOfPassage: {
    id: "ritesOfPassage",
    title: "Rites of Passage",
    composer: "Scott Buckley",
    src: "audio/music/rites-of-passage.mp3",
    duration: 336.248,
    moods: ["tense", "heroic"],
    combat: true,
    sourceUrl: "https://www.scottbuckley.com.au/library/rites-of-passage/"
  },
  hyperion: {
    id: "hyperion",
    title: "Hyperion",
    composer: "Scott Buckley",
    src: "audio/music/hyperion.mp3",
    duration: 251.611,
    moods: ["tense", "heroic"],
    combat: true,
    sourceUrl: "https://www.scottbuckley.com.au/library/hyperion/"
  },
  lordOfLand: {
    id: "lordOfLand",
    title: "Lord of the Land",
    composer: "Kevin MacLeod",
    src: "audio/music/lord-of-the-land.mp3",
    duration: 186.514,
    moods: ["tense", "mystery"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lord%20of%20the%20Land.mp3"
  },
  masterOfFeast: {
    id: "masterOfFeast",
    title: "Master of the Feast",
    composer: "Kevin MacLeod",
    src: "audio/music/master-of-the-feast.mp3",
    duration: 228.284,
    moods: ["calm", "heroic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Master%20of%20the%20Feast.mp3"
  },
  tellerOfTales: {
    id: "tellerOfTales",
    title: "Teller of the Tales",
    composer: "Kevin MacLeod",
    src: "audio/music/teller-of-the-tales.mp3",
    duration: 212.402,
    moods: ["mystery", "calm"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Teller%20of%20the%20Tales.mp3"
  },
  suonatoreLiuto: {
    id: "suonatoreLiuto",
    title: "Suonatore di Liuto",
    composer: "Kevin MacLeod",
    src: "audio/music/suonatore-di-liuto.mp3",
    duration: 144.509,
    moods: ["calm"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Suonatore%20di%20Liuto.mp3"
  },
  drumsOfDeep: {
    id: "drumsOfDeep",
    title: "Drums of the Deep",
    composer: "Kevin MacLeod",
    src: "audio/music/drums-of-the-deep.mp3",
    duration: 174.211,
    moods: ["tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Drums%20of%20the%20Deep.mp3"
  },
  villageConsort: {
    id: "villageConsort",
    title: "Village Consort",
    composer: "Kevin MacLeod",
    src: "audio/music/village-consort.mp3",
    duration: 214.831,
    moods: ["calm"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Village%20Consort.mp3"
  },
  villageDawn: {
    id: "villageDawn",
    title: "Village Dawn",
    composer: "Kevin MacLeod",
    src: "audio/music/village-dawn.mp3",
    duration: 87.014,
    moods: ["calm"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Village%20Dawn.mp3"
  },
  ascendingVale: {
    id: "ascendingVale",
    title: "Ascending the Vale",
    composer: "Kevin MacLeod",
    src: "audio/music/ascending-the-vale.mp3",
    duration: 247.667,
    moods: ["mystery", "heroic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ascending%20the%20Vale.mp3"
  },
  skyeCuillin: {
    id: "skyeCuillin",
    title: "Skye Cuillin",
    composer: "Kevin MacLeod",
    src: "audio/music/skye-cuillin.mp3",
    duration: 193.44,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Skye%20Cuillin.mp3"
  },
  celticImpulse: {
    id: "celticImpulse",
    title: "Celtic Impulse",
    composer: "Kevin MacLeod",
    src: "audio/music/celtic-impulse.mp3",
    duration: 158.256,
    moods: ["heroic"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Celtic%20Impulse.mp3"
  },
  clashDefiant: {
    id: "clashDefiant",
    title: "Clash Defiant",
    composer: "Kevin MacLeod",
    src: "audio/music/clash-defiant.mp3",
    duration: 376,
    moods: ["tense", "heroic"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Clash%20Defiant.mp3"
  },
  volatileReaction: {
    id: "volatileReaction",
    title: "Volatile Reaction",
    composer: "Kevin MacLeod",
    src: "audio/music/volatile-reaction.mp3",
    duration: 165,
    moods: ["tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Volatile%20Reaction.mp3"
  },
  crusade: {
    id: "crusade",
    title: "Crusade",
    composer: "Kevin MacLeod",
    src: "audio/music/crusade.mp3",
    duration: 199,
    moods: ["heroic", "tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Crusade.mp3"
  },
  stormfront: {
    id: "stormfront",
    title: "Stormfront",
    composer: "Kevin MacLeod",
    src: "audio/music/stormfront.mp3",
    duration: 334,
    moods: ["tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Stormfront.mp3"
  },
  heroDown: {
    id: "heroDown",
    title: "Hero Down",
    composer: "Kevin MacLeod",
    src: "audio/music/hero-down.mp3",
    duration: 214,
    moods: ["tense", "heroic"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Hero%20Down.mp3"
  },
  theEscalation: {
    id: "theEscalation",
    title: "The Escalation",
    composer: "Kevin MacLeod",
    src: "audio/music/the-escalation.mp3",
    duration: 327,
    moods: ["tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Escalation.mp3"
  },
  oppressiveGloom: {
    id: "oppressiveGloom",
    title: "Oppressive Gloom",
    composer: "Kevin MacLeod",
    src: "audio/music/oppressive-gloom.mp3",
    duration: 199,
    moods: ["tense", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Oppressive%20Gloom.mp3"
  },
  darkling: {
    id: "darkling",
    title: "Darkling",
    composer: "Kevin MacLeod",
    src: "audio/music/darkling.mp3",
    duration: 170,
    moods: ["tense", "mystery"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Darkling.mp3"
  },
  unseenHorrors: {
    id: "unseenHorrors",
    title: "Unseen Horrors",
    composer: "Kevin MacLeod",
    src: "audio/music/unseen-horrors.mp3",
    duration: 251,
    moods: ["tense", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Unseen%20Horrors.mp3"
  },
  shadowlandsCodex: {
    id: "shadowlandsCodex",
    title: "Shadowlands 7 - Codex",
    composer: "Kevin MacLeod",
    src: "audio/music/shadowlands-7-codex.mp3",
    duration: 212,
    moods: ["tense", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Shadowlands%207%20-%20Codex.mp3"
  },
  fiveArmies: {
    id: "fiveArmies",
    title: "Five Armies",
    composer: "Kevin MacLeod",
    src: "audio/music/five-armies.mp3",
    duration: 156,
    moods: ["heroic", "tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Five%20Armies.mp3"
  },
  blackVortex: {
    id: "blackVortex",
    title: "Black Vortex",
    composer: "Kevin MacLeod",
    src: "audio/music/black-vortex.mp3",
    duration: 170,
    moods: ["tense"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Black%20Vortex.mp3"
  },
  finalCount: {
    id: "finalCount",
    title: "Final Count",
    composer: "Kevin MacLeod",
    src: "audio/music/final-count.mp3",
    duration: 203,
    moods: ["tense", "tragic"],
    combat: true,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Final%20Count.mp3"
  },
  theDread: {
    id: "theDread",
    title: "The Dread",
    composer: "Kevin MacLeod",
    src: "audio/music/the-dread.mp3",
    duration: 215,
    moods: ["tense", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/The%20Dread.mp3"
  },
  longNoteTwo: {
    id: "longNoteTwo",
    title: "Long Note Two",
    composer: "Kevin MacLeod",
    src: "audio/music/long-note-two.mp3",
    duration: 462,
    moods: ["tragic", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Long%20Note%20Two.mp3"
  },
  lostTime: {
    id: "lostTime",
    title: "Lost Time",
    composer: "Kevin MacLeod",
    src: "audio/music/lost-time.mp3",
    duration: 227,
    moods: ["tragic", "calm"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Lost%20Time.mp3"
  },
  heartbreaking: {
    id: "heartbreaking",
    title: "Heartbreaking",
    composer: "Kevin MacLeod",
    src: "audio/music/heartbreaking.mp3",
    duration: 200,
    moods: ["tragic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartbreaking.mp3"
  },
  minstrelGuild: {
    id: "minstrelGuild",
    title: "Minstrel Guild",
    composer: "Kevin MacLeod",
    src: "audio/music/minstrel-guild.mp3",
    duration: 186,
    moods: ["calm", "heroic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Minstrel%20Guild.mp3"
  },
  folkRound: {
    id: "folkRound",
    title: "Folk Round",
    composer: "Kevin MacLeod",
    src: "audio/music/folk-round.mp3",
    duration: 184,
    moods: ["calm", "heroic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Folk%20Round.mp3"
  },
  pippinHunchback: {
    id: "pippinHunchback",
    title: "Pippin the Hunchback",
    composer: "Kevin MacLeod",
    src: "audio/music/pippin-the-hunchback.mp3",
    duration: 193,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Pippin%20the%20Hunchback.mp3"
  },
  desertCity: {
    id: "desertCity",
    title: "Desert City",
    composer: "Kevin MacLeod",
    src: "audio/music/desert-city.mp3",
    duration: 89,
    moods: ["calm", "mystery"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Desert%20City.mp3"
  },
  achaidhCheide: {
    id: "achaidhCheide",
    title: "Achaidh Cheide",
    composer: "Kevin MacLeod",
    src: "audio/music/achaidh-cheide.mp3",
    duration: 134,
    moods: ["calm", "heroic"],
    combat: false,
    sourceUrl: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Achaidh%20Cheide.mp3"
  }
};

// Осмысленное распределение музыки по локациям и настроениям (без перемешивания колыбельной в бой!)
const LOCATION_MUSIC_POOLS = {
  forest: {
    calm: ["mountains", "clearSkies", "amberlight", "skyeCuillin"],
    mystery: ["dragonLullaby", "tellerOfTales", "mountains", "unseenHorrors"],
    tense: ["darkling", "theEscalation", "unseenHorrors", "theDread"],
    heroic: ["wilds", "adventure", "riseAbove", "crusade"],
    tragic: ["heartbreaking", "lostTime", "longNoteTwo", "homeWasYou"],
    combat: ["clashDefiant", "volatileReaction", "blackVortex", "stormfront", "fiveArmies"]
  },
  village: {
    calm: ["folkRound", "villageConsort", "villageDawn", "pippinHunchback", "amberlight"],
    mystery: ["tellerOfTales", "homeWasYou", "amberlight", "glow"],
    tense: ["theEscalation", "oppressiveGloom", "lordOfLand", "darkling"],
    heroic: ["adventure", "wilds", "clearSkies", "achaidhCheide"],
    tragic: ["heartbreaking", "lostTime", "homeWasYou", "longNoteTwo"],
    combat: ["clashDefiant", "crusade", "volatileReaction", "fiveArmies", "celticImpulse"]
  },
  city: {
    calm: ["minstrelGuild", "villageConsort", "suonatoreLiuto", "amberlight"],
    mystery: ["tellerOfTales", "ascendingVale", "ageOfWonder", "lordOfLand"],
    tense: ["theEscalation", "oppressiveGloom", "hyperion", "theDread"],
    heroic: ["crusade", "fiveArmies", "hyperion", "riseAbove"],
    tragic: ["lostTime", "heartbreaking", "longNoteTwo", "heroDown"],
    combat: ["clashDefiant", "fiveArmies", "crusade", "blackVortex", "stormfront"]
  },
  market: {
    calm: ["minstrelGuild", "folkRound", "masterOfFeast", "suonatoreLiuto"],
    mystery: ["pippinHunchback", "tellerOfTales", "skyeCuillin"],
    tense: ["theEscalation", "lordOfLand", "darkling"],
    heroic: ["achaidhCheide", "threeSheets", "celticImpulse", "adventure"],
    tragic: ["lostTime", "heartbreaking", "homeWasYou"],
    combat: ["volatileReaction", "threeSheets", "clashDefiant", "blackVortex", "celticImpulse"]
  },
  tavern: {
    calm: ["minstrelGuild", "folkRound", "suonatoreLiuto", "pippinHunchback", "masterOfFeast"],
    mystery: ["tellerOfTales", "pippinHunchback", "skyeCuillin"],
    tense: ["darkling", "theEscalation", "lordOfLand"],
    heroic: ["achaidhCheide", "threeSheets", "celticImpulse", "masterOfFeast"],
    tragic: ["lostTime", "heartbreaking", "homeWasYou"],
    combat: ["threeSheets", "volatileReaction", "clashDefiant", "celticImpulse", "blackVortex"]
  },
  shop: {
    calm: ["simplicity", "pippinHunchback", "villageDawn", "glow", "suonatoreLiuto"],
    mystery: ["glow", "tellerOfTales", "ageOfWonder"],
    tense: ["unseenHorrors", "darkling", "theDread"],
    heroic: ["minstrelGuild", "masterOfFeast", "clearSkies"],
    tragic: ["lostTime", "heartbreaking", "homeWasYou"],
    combat: ["volatileReaction", "clashDefiant", "threeSheets", "drumsOfDeep"]
  },
  swamp: {
    calm: ["glow", "homeWasYou", "mountains"],
    mystery: ["theDread", "unseenHorrors", "shadowlandsCodex", "dragonLullaby"],
    tense: ["oppressiveGloom", "theDread", "darkling", "unseenHorrors"],
    heroic: ["ritesOfPassage", "wilds", "hyperion"],
    tragic: ["longNoteTwo", "heartbreaking", "oppressiveGloom", "lostTime"],
    combat: ["blackVortex", "stormfront", "volatileReaction", "darkling", "finalCount"]
  },
  river: {
    calm: ["clearSkies", "skyeCuillin", "sea", "amberlight"],
    mystery: ["sea", "mountains", "ageOfWonder", "glow"],
    tense: ["theEscalation", "ritesOfPassage", "darkling"],
    heroic: ["riseAbove", "wilds", "adventure", "sea"],
    tragic: ["heartbreaking", "lostTime", "longNoteTwo", "homeWasYou"],
    combat: ["clashDefiant", "stormfront", "volatileReaction", "fiveArmies", "blackVortex"]
  },
  dungeon: {
    calm: ["longNoteTwo", "glow", "dragonLullaby", "oppressiveGloom"],
    mystery: ["theDread", "shadowlandsCodex", "unseenHorrors", "darkling"],
    tense: ["oppressiveGloom", "theDread", "darkling", "unseenHorrors", "shadowlandsCodex"],
    heroic: ["finalCount", "heroDown", "ritesOfPassage"],
    tragic: ["longNoteTwo", "oppressiveGloom", "heroDown", "heartbreaking"],
    combat: ["finalCount", "blackVortex", "volatileReaction", "clashDefiant", "stormfront"]
  },
  shrine: {
    calm: ["villageDawn", "simplicity", "homeWasYou", "glow"],
    mystery: ["ageOfWonder", "shadowlandsCodex", "dragonLullaby", "longNoteTwo"],
    tense: ["finalCount", "oppressiveGloom", "unseenHorrors", "theDread"],
    heroic: ["ascendingVale", "ageOfWonder", "crusade", "fiveArmies"],
    tragic: ["heartbreaking", "longNoteTwo", "lostTime", "heroDown"],
    combat: ["finalCount", "heroDown", "fiveArmies", "clashDefiant", "crusade"]
  },
  castle: {
    calm: ["suonatoreLiuto", "minstrelGuild", "amberlight", "villageConsort"],
    mystery: ["ageOfWonder", "ascendingVale", "oppressiveGloom", "lordOfLand"],
    tense: ["theEscalation", "oppressiveGloom", "finalCount", "heroDown"],
    heroic: ["fiveArmies", "crusade", "hyperion", "riseAbove"],
    tragic: ["heartbreaking", "heroDown", "lostTime", "longNoteTwo"],
    combat: ["fiveArmies", "crusade", "finalCount", "clashDefiant", "blackVortex"]
  },
  ship: {
    calm: ["sea", "achaidhCheide", "clearSkies", "skyeCuillin"],
    mystery: ["sea", "mountains", "unseenHorrors", "tellerOfTales"],
    tense: ["theEscalation", "stormfront", "ritesOfPassage", "theDread"],
    heroic: ["threeSheets", "achaidhCheide", "wilds", "riseAbove"],
    tragic: ["lostTime", "longNoteTwo", "heartbreaking", "heroDown"],
    combat: ["stormfront", "blackVortex", "clashDefiant", "volatileReaction", "threeSheets"]
  },
  winter: {
    calm: ["mountains", "homeWasYou", "glow", "clearSkies"],
    mystery: ["longNoteTwo", "mountains", "unseenHorrors", "dragonLullaby"],
    tense: ["oppressiveGloom", "theDread", "theEscalation", "unseenHorrors"],
    heroic: ["fiveArmies", "riseAbove", "crusade", "wilds"],
    tragic: ["heartbreaking", "longNoteTwo", "lostTime", "heroDown"],
    combat: ["finalCount", "heroDown", "stormfront", "fiveArmies", "clashDefiant"]
  },
  crypt: {
    calm: ["longNoteTwo", "oppressiveGloom", "shadowlandsCodex"],
    mystery: ["theDread", "shadowlandsCodex", "unseenHorrors", "oppressiveGloom"],
    tense: ["theDread", "oppressiveGloom", "shadowlandsCodex", "unseenHorrors", "darkling"],
    heroic: ["finalCount", "heroDown", "ritesOfPassage"],
    tragic: ["longNoteTwo", "heartbreaking", "oppressiveGloom", "heroDown"],
    combat: ["finalCount", "blackVortex", "heroDown", "volatileReaction", "stormfront"]
  },
  battlefield: {
    calm: ["heroDown", "oppressiveGloom", "longNoteTwo"],
    mystery: ["oppressiveGloom", "theEscalation", "theDread"],
    tense: ["theEscalation", "stormfront", "heroDown", "finalCount"],
    heroic: ["fiveArmies", "crusade", "clashDefiant", "hyperion"],
    tragic: ["heroDown", "heartbreaking", "longNoteTwo", "lostTime"],
    combat: ["fiveArmies", "clashDefiant", "blackVortex", "crusade", "volatileReaction"]
  },
  desert: {
    calm: ["desertCity", "amberlight", "glow", "simplicity"],
    mystery: ["desertCity", "longNoteTwo", "ageOfWonder", "theDread"],
    tense: ["theEscalation", "theDread", "unseenHorrors", "oppressiveGloom"],
    heroic: ["desertCity", "crusade", "wilds", "riseAbove"],
    tragic: ["longNoteTwo", "heartbreaking", "lostTime", "heroDown"],
    combat: ["clashDefiant", "blackVortex", "stormfront", "fiveArmies", "volatileReaction"]
  },
  port: {
    calm: ["achaidhCheide", "folkRound", "sea", "masterOfFeast"],
    mystery: ["sea", "pippinHunchback", "tellerOfTales", "theDread"],
    tense: ["theEscalation", "darkling", "lordOfLand", "stormfront"],
    heroic: ["threeSheets", "achaidhCheide", "celticImpulse", "adventure"],
    tragic: ["lostTime", "heartbreaking", "longNoteTwo"],
    combat: ["threeSheets", "volatileReaction", "stormfront", "clashDefiant", "blackVortex"]
  },
  ballroom: {
    calm: ["minstrelGuild", "suonatoreLiuto", "villageConsort", "amberlight", "simplicity"],
    mystery: ["pippinHunchback", "ageOfWonder", "ascendingVale", "glow"],
    tense: ["finalCount", "theEscalation", "oppressiveGloom", "lordOfLand"],
    heroic: ["minstrelGuild", "ascendingVale", "crusade", "riseAbove"],
    tragic: ["heartbreaking", "lostTime", "homeWasYou", "longNoteTwo"],
    combat: ["finalCount", "clashDefiant", "volatileReaction", "fiveArmies", "hyperion"]
  }
};

const BARD_LUTE_TRACKS = [
  { id: "lute-minstrel", title: "Minstrel Guild (средневековый зал)", composer: "Kevin MacLeod", src: "audio/music/minstrel-guild.mp3", duration: 186 },
  { id: "lute-folk", title: "Folk Round (таверна и флейта)", composer: "Kevin MacLeod", src: "audio/music/folk-round.mp3", duration: 184 },
  { id: "lute-pippin", title: "Pippin the Hunchback (бард-рассказчик)", composer: "Kevin MacLeod", src: "audio/music/pippin-the-hunchback.mp3", duration: 193 },
  { id: "lute-suonatore", title: "Suonatore di Liuto (лютня)", composer: "Kevin MacLeod", src: "audio/music/suonatore-di-liuto.mp3", duration: 144.509 },
  { id: "lute-consort", title: "Village Consort (баллада)", composer: "Kevin MacLeod", src: "audio/music/village-consort.mp3", duration: 214.831 },
  { id: "lute-cuillin", title: "Skye Cuillin (кельтская флейта)", composer: "Kevin MacLeod", src: "audio/music/skye-cuillin.mp3", duration: 193.44 },
  { id: "lute-home", title: "Home Was You (лирика)", composer: "Scott Buckley", src: "audio/music/home-was-you.mp3", duration: 269.427 },
  { id: "lute-simplicity", title: "Simplicity (тихая струнная)", composer: "Scott Buckley", src: "audio/music/simplicity.mp3", duration: 184.555 }
];

const BARD_TRACKS = [
  {
    id: "beer",
    title: "Beer, Beer, Beer",
    composer: "Marc Gunn",
    src: "audio/bard/beer-beer-beer.mp3",
    duration: 156.056
  },
  {
    id: "hobbits",
    title: "Don't Go Drinking With Hobbits",
    composer: "Marc Gunn",
    src: "audio/bard/dont-go-drinking-with-hobbits.mp3",
    duration: 221.179
  },
  {
    id: "finnegan",
    title: "Finnegan's Wake",
    composer: "Marc Gunn",
    src: "audio/bard/finnegans-wake.mp3",
    duration: 172.46
  },
  {
    id: "gypsy",
    title: "Gypsy Rover",
    composer: "Marc Gunn",
    src: "audio/bard/gypsy-rover.mp3",
    duration: 241.136
  },
  {
    id: "leprechaun",
    title: "The Leprechaun",
    composer: "Marc Gunn",
    src: "audio/bard/the-leprechaun.mp3",
    duration: 246.152
  }
];

const LOCATIONS = [
  {
    id: "forest",
    title: "Дремучий лес",
    shortTitle: "Лес",
    description: "Старые кроны, туман и далёкие голоса чащи.",
    artwork: "scenes/forest.webp",
    ambience: "audio/ambience/forest.normal.mp3",
    ambienceTitle: "Тихая чаща и редкие птичьи фразы с паузами",
    outdoor: true,
    natureNight: true,
    hasTense: false,
    icon: "trees"
  },
  {
    id: "village",
    title: "Деревня",
    shortTitle: "Деревня",
    description: "Редкие дворы, тихие животные и спокойная дорога.",
    artwork: "scenes/village.webp",
    ambience: "audio/ambience/village.normal.mp3",
    ambienceTitle: "Редкие животные и повозка, почти без голосов",
    outdoor: true,
    natureNight: true,
    hasTense: true,
    icon: "house"
  },
  {
    id: "city",
    title: "Крупный город",
    shortTitle: "Город",
    description: "Каменные улицы, повозки и неумолкающая толпа.",
    artwork: "scenes/city.webp",
    ambience: "audio/ambience/city.normal.mp3",
    ambienceTitle: "Уличная толпа, повозка и далёкий молот",
    outdoor: true,
    natureNight: false,
    hasTense: true,
    icon: "building"
  },
  {
    id: "market",
    title: "Шумный рынок",
    shortTitle: "Рынок",
    description: "Торговые ряды, разговоры и движение городской толпы.",
    artwork: "scenes/market.webp",
    ambience: "audio/ambience/market.normal.mp3",
    ambienceTitle: "Средневековые торговые ряды и движение между прилавками",
    outdoor: true,
    natureNight: false,
    hasTense: true,
    icon: "store"
  },
  {
    id: "tavern",
    title: "Фэнтези-таверна",
    shortTitle: "Таверна",
    description: "Обеденный зал, тихий очаг, деревянные кубки и разговоры.",
    artwork: "scenes/tavern.webp",
    ambience: "audio/ambience/tavern.normal.mp3",
    ambienceTitle: "Зал, очаг, кубки и редкие двери",
    outdoor: false,
    natureNight: false,
    hasTense: true,
    icon: "beer"
  },
  {
    id: "shop",
    title: "Торговая лавка",
    shortTitle: "Лавка",
    description: "Тихая торговая комната и редкий звон дверного колокольчика.",
    artwork: "scenes/shop.webp",
    ambience: "audio/ambience/shop.normal.mp3",
    ambienceTitle: "Почти тихая комната и два дверных колокольчика",
    outdoor: false,
    natureNight: false,
    hasTense: true,
    icon: "bag"
  },
  {
    id: "swamp",
    title: "Топкое болото",
    shortTitle: "Болото",
    description: "Опасная топь, редкие лягушки и пузыри с долгими паузами.",
    artwork: "scenes/swamp.webp",
    ambience: "audio/ambience/swamp.normal.mp3",
    ambienceTitle: "Редкие лягушачьи фразы и пузыри газа",
    outdoor: true,
    natureNight: true,
    hasTense: false,
    icon: "droplets"
  },
  {
    id: "river",
    title: "Берег реки",
    shortTitle: "Река",
    description: "Непрерывное течение, камни и редкие птицы.",
    artwork: "scenes/river.webp",
    ambience: "audio/ambience/river.normal.mp3",
    ambienceTitle: "Непрерывное течение и редкие птичьи фразы",
    outdoor: true,
    natureNight: true,
    hasTense: false,
    icon: "waves"
  },
  {
    id: "dungeon",
    title: "Подземелье",
    shortTitle: "Подземелье",
    description: "Каменные своды, эхо и редкие серии капель в темноте.",
    artwork: "scenes/dungeon.webp",
    ambience: "audio/ambience/dungeon.normal.mp3",
    ambienceTitle: "Каменное эхо и серии капель с тихими паузами",
    outdoor: false,
    natureNight: false,
    hasTense: false,
    icon: "door"
  },
  {
    id: "shrine",
    title: "Святилище",
    shortTitle: "Святилище",
    description: "Древний алтарь, свечи и далёкий распев под сводами.",
    artwork: "scenes/shrine.webp",
    ambience: "audio/ambience/shrine.normal.mp3",
    ambienceTitle: "Далёкие распевы, свечи и одинокий колокол",
    outdoor: false,
    natureNight: false,
    hasTense: false,
    icon: "landmark"
  },
  {
    id: "castle",
    title: "Замок и тронный зал",
    shortTitle: "Замок",
    description: "Каменные своды крепости, очаг и тяжёлые дубовые двери.",
    artwork: "scenes/castle.jpg",
    ambience: "audio/ambience/tavern.tense.normal.mp3",
    ambienceTitle: "Тихий очаг, гулкий камень и редкий скрип дверей",
    outdoor: false,
    natureNight: false,
    hasTense: false,
    companionDsp: "hearth",
    icon: "castle"
  },
  {
    id: "ship",
    title: "Корабль в море",
    shortTitle: "Корабль",
    description: "Океанский прибой, скрип деревянного корпуса и такелаж.",
    artwork: "scenes/ship.jpg",
    ambience: "audio/effects/surf.normal.mp3",
    ambienceTitle: "Волны за бортом и скрип дубовых балок",
    outdoor: true,
    natureNight: false,
    hasTense: false,
    companionDsp: "creaks",
    icon: "ship"
  },
  {
    id: "winter",
    title: "Зимние горы",
    shortTitle: "Зима",
    description: "Заснеженный перевал, ледяная позёмка и горный ветер.",
    artwork: "scenes/winter.jpg",
    ambience: "audio/weather/wind.normal.mp3",
    ambienceTitle: "Холодное завывание ветра и морозная вьюга",
    outdoor: true,
    natureNight: false,
    hasTense: false,
    companionDsp: "blizzard",
    icon: "mountain"
  },
  {
    id: "crypt",
    title: "Склеп и руины",
    shortTitle: "Склеп",
    description: "Проклятые катакомбы, давящая тишина и шёпот древних стен.",
    artwork: "scenes/crypt.jpg",
    ambience: "audio/ambience/dungeon.normal.mp3",
    ambienceTitle: "Каменная пустота, глубокий гул и редкие капли",
    outdoor: false,
    natureNight: false,
    hasTense: false,
    companionDsp: "cryptDrone",
    icon: "crypt"
  },
  {
    id: "battlefield",
    title: "Поле боя и осада",
    shortTitle: "Поле боя",
    description: "Дым пожарищ, далёкий лязг оружия и глухие удары осады.",
    artwork: "scenes/battlefield.jpg",
    ambience: "audio/effects/campfire.normal.mp3",
    ambienceTitle: "Тлеющие костры, далёкий лязг и грохот осады",
    outdoor: true,
    natureNight: false,
    hasTense: false,
    companionDsp: "battleAmbience",
    icon: "swords"
  },
  {
    id: "desert",
    title: "Пустыня и оазис",
    shortTitle: "Пустыня",
    description: "Сухой ветер в песчаных арках, караванные фонари и восточные мотивы.",
    artwork: "scenes/desert.jpg",
    ambience: "audio/weather/wind.normal.mp3",
    ambienceTitle: "Сухой пустынный ветер и тишина дюн",
    outdoor: true,
    natureNight: false,
    hasTense: false,
    icon: "desert"
  },
  {
    id: "port",
    title: "Пиратский порт",
    shortTitle: "Порт",
    description: "Прибой у деревянных причалов, скрип канатов и шум гавани.",
    artwork: "scenes/port.jpg",
    ambience: "audio/effects/surf.normal.mp3",
    ambienceTitle: "Волны гавани и скрип деревянных пристаней",
    outdoor: true,
    natureNight: false,
    hasTense: false,
    companionDsp: "creaks",
    icon: "anchor"
  },
  {
    id: "ballroom",
    title: "Бал во дворце",
    shortTitle: "Дворец",
    description: "Светские разговоры под хрустальными люстрами и торжественная музыка.",
    artwork: "scenes/ballroom.jpg",
    ambience: "audio/effects/voices.normal.mp3",
    ambienceTitle: "Приглушённый гул светского зала и придворная музыка",
    outdoor: false,
    natureNight: false,
    hasTense: false,
    icon: "crown"
  }
];

const WEATHER_LAYERS = [
  {
    id: "rain",
    title: "Дождь",
    src: "audio/weather/rain.normal.mp3",
    description: "Капли и всплески по лужам и деревянному настилу",
    icon: "rain",
    procedural: false
  },
  {
    id: "storm",
    title: "Гроза",
    src: "audio/weather/storm.normal.mp3",
    description: "Громкие удары и долгие раскаты грома без дождя",
    icon: "storm",
    procedural: false
  },
  {
    id: "wind",
    title: "Ветер",
    src: "audio/weather/wind.normal.mp3",
    description: "Сильное завывание ветра без посторонних звуков",
    icon: "wind",
    procedural: false
  },
  {
    id: "blizzard",
    title: "Метель",
    src: null,
    description: "Морозная вьюга и ледяная позёмка (генератор Web Audio)",
    icon: "snowflake",
    procedural: true
  }
];

const ENV_LAYERS = [
  {
    id: "campfire",
    title: "Костёр",
    src: "audio/effects/campfire.normal.mp3",
    description: "Горение дров и треск углей",
    icon: "flame",
    procedural: false
  },
  {
    id: "hearth",
    title: "Камин",
    src: null,
    description: "Мягкое тепло очага и редкий треск поленьев (Web Audio)",
    icon: "hearth",
    procedural: true
  },
  {
    id: "river",
    title: "Река рядом",
    src: "audio/effects/river.normal.mp3",
    description: "Близкое непрерывное течение",
    icon: "droplets",
    procedural: false
  },
  {
    id: "surf",
    title: "Прибой",
    src: "audio/effects/surf.normal.mp3",
    description: "Морские волны на берегу",
    icon: "waves",
    procedural: false
  },
  {
    id: "foliage",
    title: "Шум листвы",
    src: "audio/effects/foliage.normal.mp3",
    description: "Шелест листьев и ветвей без птиц",
    icon: "leaf",
    procedural: false
  },
  {
    id: "blacksmith",
    title: "Кузница",
    src: "audio/effects/blacksmith.normal.mp3",
    description: "Молот и наковальня",
    icon: "hammer",
    procedural: false
  },
  {
    id: "wagon",
    title: "Скрип телеги",
    src: "audio/effects/wagon.normal.mp3",
    description: "Старая деревянная повозка и скрипящие оси",
    icon: "caravan",
    procedural: false
  },
  {
    id: "hooves",
    title: "Цокот копыт",
    src: "audio/effects/hooves.normal.mp3",
    description: "Лошадь шагает по каменной мостовой",
    icon: "hooves",
    procedural: false
  },
  {
    id: "boots",
    title: "Шаги сапог",
    src: "audio/effects/boots.normal.mp3",
    description: "Отчётливые шаги по камню",
    icon: "footprints",
    procedural: false
  },
  {
    id: "voices",
    title: "Голоса",
    src: "audio/effects/voices.normal.mp3",
    description: "Негромкий гомон людей в помещении",
    icon: "voices",
    procedural: false
  },
  {
    id: "crickets",
    title: "Сверчки",
    src: "audio/effects/crickets.normal.mp3",
    description: "Непрерывный стрекот сверчков",
    icon: "crickets",
    procedural: false
  },
  {
    id: "birds",
    title: "Птицы",
    src: "audio/effects/birds.day.mp3",
    description: "Дневные птицы днём и редкие ночные крики ночью",
    icon: "birds",
    procedural: false
  },
  {
    id: "whispers",
    title: "Шёпоты тьмы",
    src: null,
    description: "Тревожные потусторонние шёпоты для склепов и руин (Web Audio)",
    icon: "ghost",
    procedural: true
  },
  {
    id: "cryptDrone",
    title: "Гул склепа",
    src: null,
    description: "Глубокий давящий резонанс древних катакомб (Web Audio)",
    icon: "skull",
    procedural: true
  },
  {
    id: "torch",
    title: "Факел",
    src: null,
    description: "Близкое шипение и треск смоляного факела (Web Audio)",
    icon: "torch",
    procedural: true
  },
  {
    id: "cauldron",
    title: "Кипящий котёл",
    src: null,
    description: "Алхимическое варево и пузыри в котле (Web Audio)",
    icon: "cauldron",
    procedural: true
  },
  {
    id: "creaks",
    title: "Скрип дома",
    src: null,
    description: "Редкий скрип старых половиц и деревянных балок (Web Audio)",
    icon: "creak",
    procedural: true
  },
  {
    id: "clockwork",
    title: "Часы / механизм",
    src: null,
    description: "Мерное тиканье шестерён башни мага или ловушки (Web Audio)",
    icon: "clock",
    procedural: true
  }
];

const MOODS = [
  { id: "calm", title: "Безмятежно", shortTitle: "Покой", description: "Мягкие струнные и тёплая мелодия." },
  { id: "mystery", title: "Таинственно", shortTitle: "Тайна", description: "Воздушная оркестровая неопределённость." },
  { id: "tense", title: "Тревожно", shortTitle: "Тревога", description: "Нарастающий пульс и тёмная драматичность." },
  { id: "heroic", title: "Героически", shortTitle: "Подвиг", description: "Медь, струнные и широкий простор." },
  { id: "tragic", title: "Трагически", shortTitle: "Печаль", description: "Тихие минорные темы для утрат, руин и прощаний." }
];

const INTENSITIES = [
  { level: 0, title: "Фон", detail: "Тихая основа" },
  { level: 1, title: "Путь", detail: "Движение" },
  { level: 2, title: "Опасность", detail: "Нарастание" },
  { level: 3, title: "Бой", detail: "Боевая музыка" }
];

const SFX_CATEGORIES = [
  { id: "combat", title: "Бой" },
  { id: "magic", title: "Магия" },
  { id: "world", title: "Мир и ловушки" },
  { id: "drama", title: "Акценты и твари" }
];

const SFX_PADS = [
  // Бой
  { id: "sword", title: "Лязг мечей", category: "combat", hotkey: "1", icon: "swords", desc: "Удар клинка о клинок (3 реальных сэмпла CC0)", samples: ["audio/sfx/sword-1.ogg", "audio/sfx/sword-2.ogg", "audio/sfx/sword-3.ogg"] },
  { id: "arrow", title: "Свист стрелы", category: "combat", hotkey: "2", icon: "arrow", desc: "Тетива, полёт и попадание в цель" },
  { id: "impact", title: "Тяжёлый удар", category: "combat", hotkey: "3", icon: "impact", desc: "Глухой критический удар (3 реальных сэмпла CC0)", samples: ["audio/sfx/impact-1.ogg", "audio/sfx/impact-2.ogg", "audio/sfx/impact-3.ogg"] },
  { id: "horn", title: "Боевой рог", category: "combat", hotkey: "4", icon: "horn", desc: "Далёкий сигнал тревоги или атаки" },
  // Магия
  { id: "fireball", title: "Огненный шар", category: "magic", hotkey: "5", icon: "flame", desc: "Вспышка пламени и ударная волна" },
  { id: "ice", title: "Ледяной треск", category: "magic", hotkey: "6", icon: "snowflake", desc: "Хруст и осколки льда (реальные сэмплы CC0)", samples: ["audio/sfx/ice-1.ogg", "audio/sfx/ice-2.ogg"] },
  { id: "darkWhisper", title: "Тёмная магия", category: "magic", hotkey: "7", icon: "ghost", desc: "Некромантия и шёпот из тени" },
  { id: "heal", title: "Исцеление", category: "magic", hotkey: null, icon: "sparkle", desc: "Светлый гармонический перезвон" },
  { id: "teleport", title: "Телепорт", category: "magic", hotkey: null, icon: "portal", desc: "Пространственный хлопок и вихрь" },
  { id: "book", title: "Книга / свиток", category: "magic", hotkey: null, icon: "book", desc: "Открытие гримуара и шелест страниц (CC0)", samples: ["audio/sfx/book-1.ogg", "audio/sfx/book-2.ogg"] },
  // Мир и ловушки
  { id: "door", title: "Скрип двери", category: "world", hotkey: "8", icon: "door", desc: "Тяжёлая деревянная дверь (3 реальных сэмпла CC0)", samples: ["audio/sfx/door-1.ogg", "audio/sfx/door-2.ogg", "audio/sfx/door-3.ogg"] },
  { id: "trap", title: "Щелчок ловушки", category: "world", hotkey: null, icon: "trap", desc: "Спусковой механизм замка/ловушки (CC0)", samples: ["audio/sfx/trap-1.ogg", "audio/sfx/trap-2.ogg"] },
  { id: "collapse", title: "Обвал камней", category: "world", hotkey: null, icon: "rocks", desc: "Удар породы и камней (CC0)", samples: ["audio/sfx/collapse-1.ogg", "audio/sfx/collapse-2.ogg"] },
  { id: "coins", title: "Звон монет", category: "world", hotkey: null, icon: "coins", desc: "Горсть золотых в кошеле (CC0)", samples: ["audio/sfx/coins-1.ogg", "audio/sfx/coins-2.ogg"] },
  { id: "knock", title: "Стук в дверь", category: "world", hotkey: null, icon: "knock", desc: "Глухой удар в дубовую дверь (CC0)", samples: ["audio/sfx/knock-1.ogg", "audio/sfx/knock-2.ogg"] },
  { id: "twig", title: "Хруст ветки", category: "world", hotkey: null, icon: "twig", desc: "Резкий треск дерева в темноте (CC0)", samples: ["audio/sfx/twig-1.ogg", "audio/sfx/twig-2.ogg"] },
  { id: "glasses", title: "Звон бокалов", category: "world", hotkey: null, icon: "glasses", desc: "Тост в таверне или на балу (CC0)", samples: ["audio/sfx/glasses-1.ogg", "audio/sfx/glasses-2.ogg"] },
  // Акценты и существа
  { id: "thunder", title: "Удар грома", category: "drama", hotkey: "9", icon: "storm", desc: "Внезапная молния и раскат" },
  { id: "bell", title: "Колокол", category: "drama", hotkey: null, icon: "bell", desc: "Глубокий храмовый или набатный удар (CC0)", samples: ["audio/sfx/bell-1.ogg", "audio/sfx/bell-2.ogg"] },
  { id: "roar", title: "Рык зверя", category: "drama", hotkey: null, icon: "skull", desc: "Низкий утробный рёв монстра" },
  { id: "wolf", title: "Волчий вой", category: "drama", hotkey: null, icon: "wolf", desc: "Протяжный далёкий вой в ночном лесу" },
  { id: "crow", title: "Крик ворона", category: "drama", hotkey: null, icon: "crow", desc: "Два хриплых карканья над руинами" },
  { id: "hush", title: "Тишина в зале!", category: "drama", hotkey: null, icon: "mute", desc: "Резко приглушает всю сцену на 3.5 сек для важной фразы мастера" }
];

const DEFAULT_SCENE = {
  location: "forest",
  mood: "mystery",
  intensity: 1,
  timeOfDay: "day",
  indoor: false,
  nightAuto: false,
  musicEnabled: true,
  bardEnabled: false,
  bardStyle: "tavern", // "tavern" | "lute"
  ambienceEnabled: true,
  loopTrack: false,
  selectedTrackId: null,
  weather: [],
  effects: [],
  trackVolumes: {}
};

const BUILTIN_PRESETS = [
  {
    id: "forest-road",
    name: "Дорога через чащу",
    campaign: "Заготовки",
    location: "forest",
    mood: "mystery",
    intensity: 1,
    timeOfDay: "day",
    indoor: false,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: ["foliage"],
    trackVolumes: {}
  },
  {
    id: "rainy-tavern",
    name: "Дождливая таверна",
    campaign: "Заготовки",
    location: "tavern",
    mood: "calm",
    intensity: 0,
    timeOfDay: "night",
    indoor: true,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: ["rain"],
    effects: ["hearth"],
    trackVolumes: {}
  },
  {
    id: "village-evening",
    name: "Вечер в деревне",
    campaign: "Заготовки",
    location: "village",
    mood: "calm",
    intensity: 0,
    timeOfDay: "night",
    indoor: false,
    nightAuto: true,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: ["crickets", "birds", "campfire"],
    trackVolumes: {}
  },
  {
    id: "city-heroes",
    name: "Герои в столице",
    campaign: "Заготовки",
    location: "city",
    mood: "heroic",
    intensity: 1,
    timeOfDay: "day",
    indoor: false,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: [],
    trackVolumes: {}
  },
  {
    id: "dungeon-danger",
    name: "Опасность под сводами",
    campaign: "Заготовки",
    location: "dungeon",
    mood: "tense",
    intensity: 2,
    timeOfDay: "night",
    indoor: true,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: ["cryptDrone"],
    trackVolumes: {}
  },
  {
    id: "dungeon-combat",
    name: "Бой в катакомбах",
    campaign: "Заготовки",
    location: "dungeon",
    mood: "tense",
    intensity: 3,
    timeOfDay: "night",
    indoor: true,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: ["cryptDrone", "whispers"],
    trackVolumes: {}
  },
  {
    id: "quiet-shrine",
    name: "Тихое святилище",
    campaign: "Заготовки",
    location: "shrine",
    mood: "mystery",
    intensity: 0,
    timeOfDay: "day",
    indoor: true,
    nightAuto: false,
    musicEnabled: true,
    bardEnabled: false,
    ambienceEnabled: true,
    weather: [],
    effects: [],
    trackVolumes: {}
  }
];

const DEFAULT_VOLUMES = {
  music: 0.68,
  bard: 0.68,
  ambience: 0.55,
  weather: 0.48,
  effects: 0.52,
  sfx: 0.78,
  master: 0.82
};

function getLocation(id) {
  return LOCATIONS.find((l) => l.id === id) || LOCATIONS[0];
}

function getMood(id) {
  return MOODS.find((m) => m.id === id) || MOODS[0];
}

function formatSceneSubtitle(scene) {
  return `${getLocation(scene.location).shortTitle} · ${getMood(scene.mood).shortTitle}`;
}

function resolveAmbiencePath(basePath, id, scene) {
  let src = basePath;
  if (id === "birds") {
    src = src.replace(".day.mp3", `.${scene.timeOfDay}.mp3`);
  }
  const loc = LOCATIONS.find((l) => l.id === id);
  if (scene.mood === "tense" && loc && loc.hasTense) {
    src = src.replace(".normal.mp3", ".tense.normal.mp3");
  }
  return src;
}

function getAtmosphereMultiplier(scene, kind, id) {
  if (kind !== "ambience" && kind !== "effect") return 1;
  const moodScale = { calm: 1, mystery: 0.92, tense: 0.82, heroic: 0.96, tragic: 0.88 }[scene.mood] ?? 1;
  if (scene.timeOfDay === "day" || id === "crickets" || id === "birds" || id === "whispers" || id === "cryptDrone") {
    return moodScale;
  }
  return moodScale * (kind === "ambience" ? 0.62 : 0.84);
}

function normalizeScene(raw = {}) {
  const locId = raw.location === "hamlet"
    ? "village"
    : LOCATIONS.some((l) => l.id === raw.location)
      ? raw.location
      : DEFAULT_SCENE.location;
  const loc = getLocation(locId);
  const mood = MOODS.some((m) => m.id === raw.mood) ? raw.mood : DEFAULT_SCENE.mood;
  const intensity = typeof raw.intensity === "number" && Number.isFinite(raw.intensity)
    ? Math.max(0, Math.min(INTENSITIES.length - 1, Math.round(raw.intensity)))
    : DEFAULT_SCENE.intensity;
  const timeOfDay = raw.timeOfDay === "night" ? "night" : "day";
  const indoor = typeof raw.indoor === "boolean" ? raw.indoor : !loc.outdoor;
  const weather = Array.isArray(raw.weather)
    ? [...new Set(raw.weather.filter((w) => WEATHER_LAYERS.some((x) => x.id === w)))]
    : [];
  const rawEffects = Array.isArray(raw.effects)
    ? raw.effects.flatMap((e) => (e === "night" ? ["crickets", "birds"] : [e]))
    : [];
  const effects = [...new Set(rawEffects.filter((e) => ENV_LAYERS.some((x) => x.id === e)))];
  const bardEnabled = raw.bardEnabled === true;
  const trackVolumes = {};
  if (raw.trackVolumes && typeof raw.trackVolumes === "object") {
    for (const [k, v] of Object.entries(raw.trackVolumes)) {
      if (typeof v === "number" && Number.isFinite(v)) {
        trackVolumes[k] = Math.max(0, Math.min(1, v));
      }
    }
  }
  return {
    location: locId,
    mood,
    intensity,
    timeOfDay,
    indoor,
    nightAuto: timeOfDay === "night" && raw.nightAuto === true && loc.natureNight && effects.includes("crickets") && effects.includes("birds"),
    musicEnabled: bardEnabled ? false : raw.musicEnabled ?? true,
    bardEnabled,
    bardStyle: raw.bardStyle === "lute" ? "lute" : "tavern",
    ambienceEnabled: raw.ambienceEnabled ?? true,
    loopTrack: raw.loopTrack === true,
    selectedTrackId: typeof raw.selectedTrackId === "string" ? raw.selectedTrackId : null,
    weather,
    effects,
    trackVolumes
  };
}

function getMusicQueueIds(scene, customMusicIds = []) {
  const pool = LOCATION_MUSIC_POOLS[scene.location] || LOCATION_MUSIC_POOLS.forest;
  const slot = scene.intensity >= 3 ? "combat" : scene.mood;
  const primary = pool[slot] || pool.calm;
  // Добавляем дополнительные подходящие треки из общего пула, чтобы очередь не иссякала быстро
  const extras = Object.values(MUSIC_TRACKS)
    .filter((t) => {
      if (primary.includes(t.id)) return false;
      if (slot === "combat") return t.combat;
      return t.moods.includes(slot);
    })
    .map((t) => t.id);

  const combined = [...primary, ...extras, ...customMusicIds];
  return [...new Set(combined)];
}


// === src/icons.js ===
﻿// OmniBard 2.0 - Набор минималистичных SVG-иконок (в стиле Lucide)

const ICON_PATHS = {
  trees: `<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>`,
  house: `<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`,
  building: `<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>`,
  store: `<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>`,
  beer: `<path d="M17 11h1a3 3 0 0 1 0 6h-1"/><path d="M9 12v6"/><path d="M13 12v6"/><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"/><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/>`,
  bag: `<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>`,
  droplets: `<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>`,
  waves: `<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>`,
  door: `<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>`,
  landmark: `<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>`,
  rain: `<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>`,
  storm: `<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>`,
  wind: `<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>`,
  snowflake: `<line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>`,
  flame: `<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>`,
  hearth: `<path d="M3 21h18"/><path d="M5 21V9a7 7 0 0 1 14 0v12"/><path d="M12 11c.5 1.8 2 2.8 2 4.5a2.5 2.5 0 0 1-5 0c0-1.2.6-2 1.2-2.8.3.9 1 1.3 1.4 1.3 0-1 .1-2 .4-3Z"/>`,
  leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
  hammer: `<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>`,
  caravan: `<path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"/><path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2"/><path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9"/><circle cx="8" cy="19" r="2"/>`,
  hooves: `<path d="M5 18c0-5 2-10 7-10s7 5 7 10"/><path d="M8 18c0-3 1.5-6 4-6s4 3 4 6"/><path d="M4 18h4"/><path d="M16 18h4"/>`,
  footprints: `<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>`,
  voices: `<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/>`,
  crickets: `<path d="M12 6c-3 0-5 3-5 7s2 6 5 6 5-2 5-6-2-7-5-7Z"/><path d="M9 6 7 3"/><path d="m15 6 2-3"/><path d="M7 11H4"/><path d="M17 11h3"/><path d="M7 15 4 17"/><path d="m17 15 3 2"/>`,
  birds: `<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/>`,
  ghost: `<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>`,
  skull: `<path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/>`,
  swords: `<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>`,
  arrow: `<path d="M2 20 20 2"/><path d="M14 2h6v6"/><path d="M2 15v5h5"/>`,
  impact: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  horn: `<path d="M3 11v3a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19 6a9 9 0 0 1 0 12"/>`,
  sparkle: `<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>`,
  portal: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,
  trap: `<path d="M3 18h18"/><path d="M5 18 7 12l3 4 2-5 2 5 3-4 2 6"/>`,
  rocks: `<polygon points="4 19 8 10 14 13 18 7 21 19 4 19"/><path d="M8 10 10 19"/>`,
  coins: `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>`,
  knock: `<rect width="14" height="20" x="5" y="2" rx="2"/><circle cx="15" cy="12" r="1"/><path d="M2 8h2"/><path d="M2 12h2"/><path d="M2 16h2"/>`,
  bell: `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
  music: `<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>`,
  guitar: `<path d="m11.9 12.1 4.514-4.514"/><path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z"/><path d="m6 16 2 2"/><path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`,
  moon: `<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>`,
  play: `<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>`,
  pause: `<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>`,
  stop: `<rect width="16" height="16" x="4" y="4" rx="2"/>`,
  next: `<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>`,
  prev: `<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>`,
  repeat: `<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>`,
  volume: `<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>`,
  mute: `<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>`,
  save: `<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>`,
  trash: `<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,
  edit: `<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>`,
  download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>`,
  upload: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>`,
  keyboard: `<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.001"/><path d="M10 8h.001"/><path d="M14 8h.001"/><path d="M18 8h.001"/><path d="M8 12h.001"/><path d="M12 12h.001"/><path d="M16 12h.001"/><path d="M7 16h10"/>`,
  sliders: `<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>`,
  list: `<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>`,
  plus: `<path d="M5 12h14"/><path d="M12 5v14"/>`,
  check: `<path d="M20 6 9 17l-5-5"/>`,
  x: `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
  reset: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,
  bookmark: `<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>`,
  shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
  compass: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
  castle: `<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>`,
  ship: `<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>`,
  mountain: `<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/>`,
  crypt: `<path d="M4 21h16"/><path d="M6 21V9a6 6 0 0 1 12 0v12"/><path d="M12 8v5"/><path d="M9.5 10.5h5"/>`,
  torch: `<path d="M12 2c1.8 2.2 3 4 3 6a3 3 0 1 1-6 0c0-2 1.2-3.8 3-6Z"/><path d="M9 11h6l-1.5 11h-3L9 11Z"/>`,
  cauldron: `<path d="M4 11h16"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M7 20l1.5-2.5"/><path d="M17 20l-1.5-2.5"/><path d="M9 7c0-1.5 1-2 1-3"/><path d="M14 7c0-1.5 1-2 1-3"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  creak: `<path d="M3 20h18"/><path d="M5 20V8l7-5 7 5v12"/><path d="M9 14l6-4"/><path d="M9 10l6 4"/>`,
  wolf: `<path d="M4 18 7 8l3 3h4l3-3 3 10-4 2-4 1-4-1-4-2Z"/><circle cx="9.5" cy="14" r=".7"/><circle cx="14.5" cy="14" r=".7"/>`,
  crow: `<path d="M21 6c-3 0-5 2-7 4-2.5 2.5-6 4-11 4 3 2 7 3 11 1 3-1.5 5-4 7-9Z"/><path d="m14 10-3-6"/>`,
  twig: `<path d="m4 20 7-7 2 2 7-7"/><path d="m11 13-3-5"/><path d="m13 15 4 3"/>`,
  glasses: `<path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/>`,
  wifi: `<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>`,
  desert: `<circle cx="17" cy="6" r="3"/><path d="M2 19c4-3 7-3 10 0s6 3 10 0"/><path d="M2 15c3-2 6-2 9 0"/>`,
  anchor: `<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>`,
  crown: `<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>`,
  book: `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>`
};

function iconSvg(name, size = 18, strokeWidth = 1.65, fill = "none") {
  const inner = ICON_PATHS[name] || ICON_PATHS.music;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}


// === src/storage.js ===
﻿// OmniBard 2.0 - Хранение настроек, сцен, кампаний и пользовательских аудиофайлов

const STORAGE_KEY_V2 = "omnibard-settings-v2";
const STORAGE_KEY_V1 = "omnibard-settings-v1";
const STORAGE_KEY_LEGACY = "dirizher-draft-v1";

const IDB_NAME = "omnibard-media-v2";
const IDB_STORE = "files";

function loadAppState() {
  const fallback = {
    scene: { ...DEFAULT_SCENE },
    saved: [],
    volumes: { ...DEFAULT_VOLUMES },
    transition: 1.6,
    batterySaver: false,
    customMeta: {
      music: [],   // [{ id, title, composer, duration }]
      sfx: {}      // { [padId]: { name, custom: true, title?, category? } }
    }
  };
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY_V2) ||
      localStorage.getItem(STORAGE_KEY_V1) ||
      localStorage.getItem(STORAGE_KEY_LEGACY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const saved = Array.isArray(parsed.saved)
      ? parsed.saved.flatMap((item) => {
          if (!item || typeof item.id !== "string" || typeof item.name !== "string") return [];
          return [{
            ...normalizeScene(item),
            id: item.id,
            name: item.name,
            campaign: typeof item.campaign === "string" && item.campaign.trim() ? item.campaign.trim() : "Общие сцены"
          }];
        })
      : [];
    return {
      scene: normalizeScene(parsed.scene),
      saved,
      volumes: { ...DEFAULT_VOLUMES, ...(parsed.volumes || {}) },
      transition: typeof parsed.transition === "number" ? Math.max(0.4, Math.min(4, parsed.transition)) : 1.6,
      batterySaver: parsed.batterySaver === true,
      customMeta: {
        music: Array.isArray(parsed.customMeta?.music) ? parsed.customMeta.music : [],
        sfx: parsed.customMeta?.sfx && typeof parsed.customMeta.sfx === "object" ? parsed.customMeta.sfx : {}
      }
    };
  } catch {
    return fallback;
  }
}

function saveAppState(state) {
  try {
    const payload = {
      version: 2,
      scene: state.scene,
      saved: state.saved,
      volumes: state.volumes,
      transition: state.transition,
      batterySaver: state.batterySaver,
      customMeta: state.customMeta
    };
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

function exportSettingsJson(state) {
  const payload = {
    app: "OmniBard",
    version: 2,
    exportedAt: new Date().toISOString(),
    volumes: state.volumes,
    transition: state.transition,
    saved: state.saved
  };
  return JSON.stringify(payload, null, 2);
}

function parseImportedJson(text) {
  const parsed = JSON.parse(text);
  if (!parsed || !Array.isArray(parsed.saved)) {
    throw new Error("Файл не содержит списка сцен OmniBard.");
  }
  const importedScenes = parsed.saved.flatMap((item) => {
    if (!item || typeof item.name !== "string") return [];
    return [{
      ...normalizeScene(item),
      id: typeof item.id === "string" ? item.id : `imp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: item.name.slice(0, 60),
      campaign: typeof item.campaign === "string" && item.campaign.trim() ? item.campaign.trim() : "Импортированные"
    }];
  });
  return {
    saved: importedScenes,
    volumes: parsed.volumes && typeof parsed.volumes === "object" ? { ...DEFAULT_VOLUMES, ...parsed.volumes } : null,
    transition: typeof parsed.transition === "number" ? Math.max(0.4, Math.min(4, parsed.transition)) : null
  };
}

// IndexedDB для хранения загруженных пользователем MP3/WAV/OGG
function openMediaDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB недоступна"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveMediaBlob(key, blob) {
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadMediaBlob(key) {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function deleteMediaBlob(key) {
  try {
    const db = await openMediaDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}


// === src/sfx-synth.js ===
﻿// OmniBard 2.0 - Процедурный синтез разовых SFX (One-Shot) и атмосферных генераторов на Web Audio API

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function createNoiseBuffer(ctx, durationSec, color = "white") {
  const sr = ctx.sampleRate;
  const len = Math.max(1, Math.floor(sr * durationSec));
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (color === "white") {
        out[i] = w;
      } else if (color === "pink") {
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        // brown
        last = (last + 0.02 * w) / 1.02;
        out[i] = last * 3.2;
      }
    }
  }
  return buf;
}

function createHallImpulse(ctx, seconds = 2.1, decay = 2.6) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.pow(1 - t, decay);
      const raw = (Math.random() * 2 - 1) * env;
      lp = lp * 0.72 + raw * 0.28;
      data[i] = lp;
    }
  }
  return buf;
}

class SfxSynth {
  constructor() {
    this.ctx = null;
    this.output = null;
    this.reverb = null;
    this.reverbGain = null;
    this.whiteBuf = null;
    this.pinkBuf = null;
    this.brownBuf = null;
    this.customBuffers = new Map(); // padId -> AudioBuffer
    this.sampleCache = new Map();   // url -> AudioBuffer
    this.lastVariantIdx = new Map(); // padId -> number
  }

  attach(ctx, destination) {
    if (this.ctx === ctx && this.output === destination) return;
    this.ctx = ctx;
    this.output = destination;
    this.whiteBuf = createNoiseBuffer(ctx, 4, "white");
    this.pinkBuf = createNoiseBuffer(ctx, 5, "pink");
    this.brownBuf = createNoiseBuffer(ctx, 5, "brown");

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = createHallImpulse(ctx, 2.2, 2.5);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.34;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(destination);
  }

  async setCustomAudio(padId, blob) {
    if (!this.ctx) return;
    const arr = await blob.arrayBuffer();
    const decoded = await this.ctx.decodeAudioData(arr.slice(0));
    this.customBuffers.set(padId, decoded);
  }

  clearCustomAudio(padId) {
    this.customBuffers.delete(padId);
  }

  connectOut(node, wet = 0.28) {
    node.connect(this.output);
    if (wet > 0 && this.reverb) {
      const send = this.ctx.createGain();
      send.gain.value = wet;
      node.connect(send);
      send.connect(this.reverb);
    }
  }

  async trigger(padId, sampleUrls = null) {
    if (!this.ctx || !this.output) return;
    const now = this.ctx.currentTime;

    // 1. Пользовательский звук на этой кнопке всегда имеет приоритет
    if (this.customBuffers.has(padId)) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.customBuffers.get(padId);
      src.playbackRate.value = rand(0.97, 1.03);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.95;
      src.connect(gain);
      gain.connect(this.output);
      src.start(now);
      return;
    }

    // 2. Реальный CC0-сэмпл (несколько вариаций без повторов подряд)
    if (Array.isArray(sampleUrls) && sampleUrls.length > 0) {
      let idx = Math.floor(Math.random() * sampleUrls.length);
      if (sampleUrls.length > 1 && this.lastVariantIdx.get(padId) === idx) {
        idx = (idx + 1) % sampleUrls.length;
      }
      this.lastVariantIdx.set(padId, idx);
      const url = sampleUrls[idx];

      // В file:// directMode воспроизводим через HTMLAudio напрямую (обход CORS на fetch)
      if (window.location.protocol === "file:") {
        try {
          const el = new Audio(url);
          el.volume = Math.max(0, Math.min(1, this.output.gain?.value ?? 0.85));
          el.play().catch(() => {});
          return;
        } catch {
          // fallback к синтезу
        }
      } else {
        try {
          let buf = this.sampleCache.get(url);
          if (!buf) {
            const resp = await fetch(url);
            if (resp.ok) {
              const raw = await resp.arrayBuffer();
              buf = await this.ctx.decodeAudioData(raw.slice(0));
              this.sampleCache.set(url, buf);
            }
          }
          if (buf) {
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            src.playbackRate.value = rand(0.96, 1.04);
            const g = this.ctx.createGain();
            g.gain.value = 0.95;
            src.connect(g);
            this.connectOut(g, 0.2);
            src.start(this.ctx.currentTime);
            return;
          }
        } catch {
          // fallback к синтезу ниже
        }
      }
    }

    // 3. Встроенный процедурный синтез Web Audio API
    switch (padId) {
      case "sword": return this.playSword(now);
      case "arrow": return this.playArrow(now);
      case "impact": return this.playImpact(now);
      case "horn": return this.playHorn(now);
      case "fireball": return this.playFireball(now);
      case "ice": return this.playIce(now);
      case "darkWhisper": return this.playDarkWhisper(now);
      case "heal": return this.playHeal(now);
      case "teleport": return this.playTeleport(now);
      case "door": return this.playDoor(now);
      case "trap": return this.playTrap(now);
      case "collapse": return this.playCollapse(now);
      case "coins": return this.playCoins(now);
      case "knock": return this.playKnock(now);
      case "thunder": return this.playThunder(now);
      case "bell": return this.playBell(now);
      case "roar": return this.playRoar(now);
      case "wolf": return this.playWolf(now);
      case "crow": return this.playCrow(now);
      case "twig": return this.playTwig(now);
      case "glasses": return this.playGlasses(now);
      case "hush": return this.playHushThump(now);
      default: return;
    }
  }

  playSword(t) {
    const ctx = this.ctx;
    const pitch = rand(0.9, 1.12);
    // Металлический звон из негармонических резонансных мод клинка
    const modes = [1180, 1790, 2610, 3420, 4680, 6120];
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.45, t);
    this.connectOut(bus, 0.32);

    modes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq * pitch * rand(0.98, 1.02), t);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * 0.97, t + 0.55);
      const g = ctx.createGain();
      const amp = 0.24 / (idx + 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.32, 0.72) / (1 + idx * 0.22));
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.8);
    });

    // Скрежет стали и искровая атака
    const noise = ctx.createBufferSource();
    noise.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(4200 * pitch, t);
    bp.frequency.exponentialRampToValueAtTime(1600 * pitch, t + 0.16);
    bp.Q.value = 3.2;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.55, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(bus);
    noise.start(t, rand(0, 2), 0.22);
  }

  playArrow(t) {
    const ctx = this.ctx;
    const pitch = rand(0.92, 1.08);
    const bus = ctx.createGain();
    bus.gain.value = 0.65;
    this.connectOut(bus, 0.18);

    // Щелчок тетивы
    const twang = ctx.createOscillator();
    twang.type = "triangle";
    twang.frequency.setValueAtTime(210 * pitch, t);
    twang.frequency.exponentialRampToValueAtTime(92 * pitch, t + 0.12);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.28, t);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    twang.connect(tg);
    tg.connect(bus);
    twang.start(t);
    twang.stop(t + 0.16);

    // Свист полёта стрелы
    const whoosh = ctx.createBufferSource();
    whoosh.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 5.5;
    bp.frequency.setValueAtTime(2800 * pitch, t + 0.02);
    bp.frequency.exponentialRampToValueAtTime(680 * pitch, t + 0.32);
    const wg = ctx.createGain();
    wg.gain.setValueAtTime(0.0001, t);
    wg.gain.linearRampToValueAtTime(0.45, t + 0.07);
    wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    whoosh.connect(bp);
    bp.connect(wg);
    wg.connect(bus);
    whoosh.start(t + 0.01, rand(0, 2), 0.36);

    // Глухой удар древка в дерево/цель
    const hitT = t + rand(0.26, 0.34);
    const thud = ctx.createOscillator();
    thud.type = "sine";
    thud.frequency.setValueAtTime(165 * pitch, hitT);
    thud.frequency.exponentialRampToValueAtTime(52, hitT + 0.09);
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.42, hitT);
    hg.gain.exponentialRampToValueAtTime(0.0001, hitT + 0.11);
    thud.connect(hg);
    hg.connect(bus);
    thud.start(hitT);
    thud.stop(hitT + 0.13);
  }

  playImpact(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.85;
    this.connectOut(bus, 0.35);

    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(rand(115, 138), t);
    sub.frequency.exponentialRampToValueAtTime(32, t + 0.36);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.85, t);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 0.45);

    const crunch = ctx.createBufferSource();
    crunch.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(950, t);
    lp.frequency.exponentialRampToValueAtTime(140, t + 0.25);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.6, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    crunch.connect(lp);
    lp.connect(cg);
    cg.connect(bus);
    crunch.start(t, rand(0, 2), 0.32);
  }

  playHorn(t) {
    const ctx = this.ctx;
    const base = rand(128, 142); // Глубокий рог около C3/D3
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.linearRampToValueAtTime(0.48, t + 0.38);
    bus.gain.setValueAtTime(0.45, t + 1.5);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.linearRampToValueAtTime(1180, t + 0.55);
    lp.frequency.linearRampToValueAtTime(640, t + 2.4);
    lp.Q.value = 1.6;
    bus.connect(lp);
    this.connectOut(lp, 0.58);

    // 2 расстроенных sawtooth + квинта для мощного медного тембра
    [1, 1.006, 1.498].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 2 ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(base * ratio * 0.96, t);
      osc.frequency.linearRampToValueAtTime(base * ratio, t + 0.35);
      osc.frequency.linearRampToValueAtTime(base * ratio * 0.992, t + 2.5);
      const g = ctx.createGain();
      g.gain.value = idx === 2 ? 0.22 : 0.35;
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 2.7);
    });
  }

  playFireball(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.85;
    this.connectOut(bus, 0.42);

    // Короткий свист запуска
    const pre = ctx.createBufferSource();
    pre.buffer = this.pinkBuf;
    const preF = ctx.createBiquadFilter();
    preF.type = "bandpass";
    preF.frequency.setValueAtTime(420, t);
    preF.frequency.exponentialRampToValueAtTime(1600, t + 0.18);
    preF.Q.value = 2.2;
    const preG = ctx.createGain();
    preG.gain.setValueAtTime(0.001, t);
    preG.gain.linearRampToValueAtTime(0.35, t + 0.16);
    preG.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    pre.connect(preF);
    preF.connect(preG);
    preG.connect(bus);
    pre.start(t, rand(0, 2), 0.28);

    // Взрыв ударной волны
    const boomT = t + 0.16;
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(98, boomT);
    sub.frequency.exponentialRampToValueAtTime(24, boomT + 0.75);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.85, boomT);
    sg.gain.exponentialRampToValueAtTime(0.0001, boomT + 0.9);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(boomT);
    sub.stop(boomT + 0.95);

    // Рёв пламени
    const roar = ctx.createBufferSource();
    roar.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1900, boomT);
    lp.frequency.exponentialRampToValueAtTime(180, boomT + 1.65);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, boomT);
    rg.gain.linearRampToValueAtTime(0.85, boomT + 0.04);
    rg.gain.exponentialRampToValueAtTime(0.0001, boomT + 1.7);
    roar.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    roar.start(boomT, rand(0, 2), 1.8);
  }

  playIce(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.6;
    this.connectOut(bus, 0.45);

    // Серия хрустальных тресков и осколков
    for (let i = 0; i < 8; i++) {
      const dt = i * rand(0.028, 0.075);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      const f = rand(2100, 6200);
      osc.frequency.setValueAtTime(f, t + dt);
      osc.frequency.exponentialRampToValueAtTime(f * rand(0.86, 0.96), t + dt + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.linearRampToValueAtTime(rand(0.12, 0.28), t + dt + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.12, 0.34));
      osc.connect(g);
      g.connect(bus);
      osc.start(t + dt);
      osc.stop(t + dt + 0.4);
    }

    const frost = ctx.createBufferSource();
    frost.buffer = this.whiteBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 3400;
    const fg = ctx.createGain();
    fg.gain.setValueAtTime(0.001, t);
    fg.gain.linearRampToValueAtTime(0.28, t + 0.08);
    fg.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    frost.connect(hp);
    hp.connect(fg);
    fg.connect(bus);
    frost.start(t, rand(0, 2), 0.9);
  }

  playDarkWhisper(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.62;
    this.connectOut(bus, 0.65);

    // 3 формантных шипящих голоса
    [680, 1250, 2150].forEach((center, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 9;
      bp.frequency.setValueAtTime(center * rand(0.85, 1.15), t);
      bp.frequency.linearRampToValueAtTime(center * rand(0.75, 1.3), t + 1.1);
      bp.frequency.linearRampToValueAtTime(center * 0.8, t + 2.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + idx * 0.14);
      g.gain.linearRampToValueAtTime(0.32, t + 0.6 + idx * 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      src.connect(bp);
      bp.connect(g);
      g.connect(bus);
      src.start(t + idx * 0.12, rand(0, 2), 2.3);
    });

    // Тревожный низкий пульс
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(62, t);
    sub.frequency.exponentialRampToValueAtTime(44, t + 2.0);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.linearRampToValueAtTime(0.34, t + 0.4);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 2.2);
  }

  playHeal(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.5;
    this.connectOut(bus, 0.62);

    // Тёплый мажорный перезвон с плавным арпеджио (D5, F#5, A5, D6, E6)
    const notes = [587.33, 739.99, 880.0, 1174.66, 1318.51];
    notes.forEach((f, idx) => {
      const dt = idx * 0.085;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t + dt);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.linearRampToValueAtTime(0.22 / (1 + idx * 0.15), t + dt + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 1.55);
      osc.connect(g);
      g.connect(bus);
      osc.start(t + dt);
      osc.stop(t + dt + 1.65);
    });
  }

  playTeleport(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.65;
    this.connectOut(bus, 0.5);

    // Всасывающий вихрь вверх + пространственный хлопок
    const sweep = ctx.createOscillator();
    sweep.type = "sine";
    sweep.frequency.setValueAtTime(140, t);
    sweep.frequency.exponentialRampToValueAtTime(1600, t + 0.34);
    sweep.frequency.exponentialRampToValueAtTime(70, t + 0.62);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, t);
    sg.gain.linearRampToValueAtTime(0.38, t + 0.32);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.68);
    sweep.connect(sg);
    sg.connect(bus);
    sweep.start(t);
    sweep.stop(t + 0.72);

    const air = ctx.createBufferSource();
    air.buffer = this.pinkBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 4;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(3400, t + 0.34);
    bp.frequency.exponentialRampToValueAtTime(220, t + 0.7);
    const ag = ctx.createGain();
    ag.gain.setValueAtTime(0.001, t);
    ag.gain.linearRampToValueAtTime(0.55, t + 0.34);
    ag.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    air.connect(bp);
    bp.connect(ag);
    ag.connect(bus);
    air.start(t, rand(0, 2), 0.8);
  }

  playDoor(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.58;
    this.connectOut(bus, 0.42);

    // Скрип петель (модулированный резонансный пилообразный импульс)
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    const startF = rand(180, 240);
    osc.frequency.setValueAtTime(startF, t);
    osc.frequency.linearRampToValueAtTime(startF * 1.45, t + 0.45);
    osc.frequency.linearRampToValueAtTime(startF * 1.12, t + 0.95);
    osc.frequency.linearRampToValueAtTime(startF * 1.62, t + 1.35);

    const bp1 = ctx.createBiquadFilter();
    bp1.type = "bandpass";
    bp1.frequency.value = 780;
    bp1.Q.value = 8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.26, t + 0.18);
    g.gain.linearRampToValueAtTime(0.14, t + 0.65);
    g.gain.linearRampToValueAtTime(0.24, t + 1.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);

    osc.connect(bp1);
    bp1.connect(g);
    g.connect(bus);
    osc.start(t);
    osc.stop(t + 1.5);
  }

  playTrap(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.72;
    this.connectOut(bus, 0.25);

    // Чёткий механический щелчок замка/плиты + срыв пружины
    [0, 0.085].forEach((dt, idx) => {
      const click = ctx.createBufferSource();
      click.buffer = this.whiteBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = idx === 0 ? 2800 : 1900;
      bp.Q.value = 4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.55 : 0.72, t + dt);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + (idx === 0 ? 0.035 : 0.09));
      click.connect(bp);
      bp.connect(g);
      g.connect(bus);
      click.start(t + dt, rand(0, 2), 0.1);
    });

    const spring = ctx.createOscillator();
    spring.type = "triangle";
    spring.frequency.setValueAtTime(840, t + 0.085);
    spring.frequency.exponentialRampToValueAtTime(220, t + 0.28);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.26, t + 0.085);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    spring.connect(sg);
    sg.connect(bus);
    spring.start(t + 0.085);
    spring.stop(t + 0.32);
  }

  playCollapse(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.8;
    this.connectOut(bus, 0.5);

    // Серия падающих камней + пыльный грохот
    const rumble = ctx.createBufferSource();
    rumble.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(520, t);
    lp.frequency.exponentialRampToValueAtTime(110, t + 2.2);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(0.75, t + 0.12);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    rumble.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    rumble.start(t, rand(0, 1.5), 2.5);

    for (let i = 0; i < 7; i++) {
      const dt = rand(0.04, 1.35);
      const thud = ctx.createOscillator();
      thud.type = "sine";
      thud.frequency.setValueAtTime(rand(70, 140), t + dt);
      thud.frequency.exponentialRampToValueAtTime(28, t + dt + 0.16);
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(rand(0.18, 0.45), t + dt);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.22);
      thud.connect(tg);
      tg.connect(bus);
      thud.start(t + dt);
      thud.stop(t + dt + 0.24);
    }
  }

  playCoins(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.48;
    this.connectOut(bus, 0.25);

    const count = 7;
    for (let i = 0; i < count; i++) {
      const dt = i * rand(0.025, 0.065);
      const f1 = rand(3600, 5600);
      [f1, f1 * 1.41, f1 * 2.13].forEach((f, j) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t + dt);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + dt);
        g.gain.linearRampToValueAtTime(0.15 / (j + 1), t + dt + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.18, 0.35));
        osc.connect(g);
        g.connect(bus);
        osc.start(t + dt);
        osc.stop(t + dt + 0.4);
      });
    }
  }

  playKnock(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.78;
    this.connectOut(bus, 0.34);

    [0, 0.26, 0.53].forEach((dt) => {
      const k = t + dt + rand(-0.015, 0.015);
      const body = ctx.createOscillator();
      body.type = "sine";
      body.frequency.setValueAtTime(rand(150, 175), k);
      body.frequency.exponentialRampToValueAtTime(68, k + 0.075);
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0.55, k);
      bg.gain.exponentialRampToValueAtTime(0.0001, k + 0.09);
      body.connect(bg);
      bg.connect(bus);
      body.start(k);
      body.stop(k + 0.11);

      const tap = ctx.createBufferSource();
      tap.buffer = this.pinkBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 620;
      bp.Q.value = 2.5;
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(0.45, k);
      tg.gain.exponentialRampToValueAtTime(0.0001, k + 0.045);
      tap.connect(bp);
      bp.connect(tg);
      tg.connect(bus);
      tap.start(k, rand(0, 2), 0.06);
    });
  }

  playThunder(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.92;
    this.connectOut(bus, 0.65);

    // Сухой треск молнии
    const crack = ctx.createBufferSource();
    crack.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1600, t);
    bp.frequency.exponentialRampToValueAtTime(220, t + 0.35);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.85, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    crack.connect(bp);
    bp.connect(cg);
    cg.connect(bus);
    crack.start(t, rand(0, 1.5), 0.45);

    // Долгий низкий раскат
    const roll = ctx.createBufferSource();
    roll.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(260, t + 0.04);
    lp.frequency.exponentialRampToValueAtTime(65, t + 3.4);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(0.95, t + 0.08);
    rg.gain.linearRampToValueAtTime(0.55, t + 0.9);
    rg.gain.linearRampToValueAtTime(0.68, t + 1.35);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
    roll.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    roll.start(t, rand(0, 1), 3.7);
  }

  playBell(t) {
    const ctx = this.ctx;
    const base = rand(188, 206);
    const bus = ctx.createGain();
    bus.gain.value = 0.56;
    this.connectOut(bus, 0.65);

    // Классический колокольный спектр (hum, prime, minor third, fifth, nominal)
    const partials = [
      [0.5, 0.42, 3.6],
      [1.0, 0.55, 3.0],
      [1.19, 0.36, 2.6],
      [1.5, 0.25, 2.2],
      [2.0, 0.32, 1.9],
      [2.76, 0.16, 1.2]
    ];
    partials.forEach(([ratio, amp, dur]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * ratio, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  }

  playRoar(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.78;
    this.connectOut(bus, 0.48);

    // Низкий хриплый рёв (sawtooth + шумовая хрипотца через формантный фильтр)
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(rand(78, 92), t);
    osc.frequency.linearRampToValueAtTime(118, t + 0.32);
    osc.frequency.exponentialRampToValueAtTime(48, t + 1.55);

    const growl = ctx.createOscillator();
    growl.type = "sine";
    growl.frequency.value = 26;
    const growlGain = ctx.createGain();
    growlGain.gain.value = 18;
    growl.connect(growlGain);
    growlGain.connect(osc.frequency);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(340, t);
    bp.frequency.linearRampToValueAtTime(520, t + 0.4);
    bp.frequency.exponentialRampToValueAtTime(160, t + 1.6);
    bp.Q.value = 2.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);

    osc.connect(bp);
    bp.connect(g);
    g.connect(bus);
    osc.start(t);
    growl.start(t);
    osc.stop(t + 1.75);
    growl.stop(t + 1.75);

    // Дыхание/рык
    const breath = ctx.createBufferSource();
    breath.buffer = this.brownBuf;
    const blp = ctx.createBiquadFilter();
    blp.type = "bandpass";
    blp.frequency.value = 460;
    blp.Q.value = 1.6;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.001, t);
    bg.gain.linearRampToValueAtTime(0.6, t + 0.25);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.65);
    breath.connect(blp);
    blp.connect(bg);
    bg.connect(bus);
    breath.start(t, rand(0, 1.5), 1.75);
  }

  playWolf(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.52;
    this.connectOut(bus, 0.72);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    const f0 = rand(290, 340);
    osc.frequency.setValueAtTime(f0 * 0.78, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 1.48, t + 0.55);
    osc.frequency.linearRampToValueAtTime(f0 * 1.42, t + 1.45);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.72, t + 2.45);

    const vib = ctx.createOscillator();
    vib.frequency.value = 5.4;
    const vg = ctx.createGain();
    vg.gain.value = 7;
    vib.connect(vg);
    vg.connect(osc.frequency);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(680, t);
    bp.frequency.linearRampToValueAtTime(1050, t + 0.7);
    bp.frequency.linearRampToValueAtTime(520, t + 2.4);
    bp.Q.value = 2.8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.45);
    g.gain.linearRampToValueAtTime(0.42, t + 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.55);

    osc.connect(bp);
    bp.connect(g);
    g.connect(bus);
    osc.start(t);
    vib.start(t);
    osc.stop(t + 2.6);
    vib.stop(t + 2.6);
  }

  playCrow(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.54;
    this.connectOut(bus, 0.55);

    [0, 0.42].forEach((dt) => {
      const k = t + dt + rand(-0.02, 0.03);
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      const base = rand(430, 510);
      osc.frequency.setValueAtTime(base * 1.1, k);
      osc.frequency.exponentialRampToValueAtTime(base * 0.82, k + 0.28);

      const rasp = ctx.createOscillator();
      rasp.frequency.value = 44;
      const rg = ctx.createGain();
      rg.gain.value = 65;
      rasp.connect(rg);
      rg.connect(osc.frequency);

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1350;
      bp.Q.value = 3.5;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, k);
      g.gain.linearRampToValueAtTime(0.46, k + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, k + 0.31);

      osc.connect(bp);
      bp.connect(g);
      g.connect(bus);
      osc.start(k);
      rasp.start(k);
      osc.stop(k + 0.34);
      rasp.stop(k + 0.34);
    });
  }

  playTwig(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.72;
    this.connectOut(bus, 0.28);

    [0, 0.045, 0.095].forEach((dt, idx) => {
      const snap = ctx.createBufferSource();
      snap.buffer = this.whiteBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = rand(1800, 3800) - idx * 350;
      bp.Q.value = 3.0;
      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 1 ? 0.8 : 0.45, t + dt);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.025, 0.055));
      snap.connect(bp);
      bp.connect(g);
      g.connect(bus);
      snap.start(t + dt, rand(0, 2), 0.07);
    });
  }

  playGlasses(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.46;
    this.connectOut(bus, 0.34);

    [0, 0.055].forEach((dt) => {
      const f = rand(2150, 2650);
      [1, 1.54, 2.38].forEach((ratio, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f * ratio, t + dt);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + dt);
        g.gain.linearRampToValueAtTime(0.24 / (idx + 1), t + dt + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.32, 0.58) / (1 + idx * 0.35));
        osc.connect(g);
        g.connect(bus);
        osc.start(t + dt);
        osc.stop(t + dt + 0.65);
      });
    });
  }

  playHushThump(t) {
    const ctx = this.ctx;
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(92, t);
    sub.frequency.exponentialRampToValueAtTime(38, t + 0.24);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.45, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    sub.connect(g);
    this.connectOut(g, 0.2);
    sub.start(t);
    sub.stop(t + 0.3);
  }
}

// Процедурные бесшовные слои атмосферы (Метель, Камин, Шёпоты тьмы, Гул склепа)
class ProceduralLayer {
  constructor(ctx, kindId, destination) {
    this.ctx = ctx;
    this.kindId = kindId;
    this.output = ctx.createGain();
    this.output.gain.value = 0;
    this.output.connect(destination);
    this.running = false;
    this.nodes = [];
    this.crackleTimer = null;
    this.targetLevel = 0;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const ctx = this.ctx;

    if (this.kindId === "blizzard") {
      const buf = createNoiseBuffer(ctx, 6, "pink");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 540;
      bp.Q.value = 3.2;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 310;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const ice = ctx.createBufferSource();
      ice.buffer = createNoiseBuffer(ctx, 5, "white");
      ice.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 4200;
      const iceG = ctx.createGain();
      iceG.gain.value = 0.08;

      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.55;

      src.connect(bp);
      bp.connect(bodyG);
      bodyG.connect(this.output);

      ice.connect(hp);
      hp.connect(iceG);
      iceG.connect(this.output);

      src.start();
      ice.start();
      lfo.start();
      this.nodes.push(src, ice, lfo, bp, hp, bodyG, iceG, lfoGain);
    } else if (this.kindId === "hearth") {
      // Мягкий глубокий гул камина + случайный негромкий треск поленьев
      const buf = createNoiseBuffer(ctx, 6, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 280;
      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.45;
      src.connect(lp);
      lp.connect(bodyG);
      bodyG.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bodyG);

      const white = createNoiseBuffer(ctx, 2, "white");
      const schedulePop = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const pop = ctx.createBufferSource();
        pop.buffer = white;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = rand(1400, 4200);
        f.Q.value = 3;
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(rand(0.06, 0.2), now);
        pg.gain.exponentialRampToValueAtTime(0.0001, now + rand(0.015, 0.05));
        pop.connect(f);
        f.connect(pg);
        pg.connect(this.output);
        pop.start(now, rand(0, 1.5), 0.06);
        this.crackleTimer = window.setTimeout(schedulePop, rand(180, 1100));
      };
      schedulePop();
    } else if (this.kindId === "whispers") {
      // Два медленно плывущих формантных шёпота
      const buf = createNoiseBuffer(ctx, 6, "pink");
      [820, 1650].forEach((freq, idx) => {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = freq;
        bp.Q.value = 10;

        const lfo = ctx.createOscillator();
        lfo.frequency.value = idx === 0 ? 0.19 : 0.13;
        const lg = ctx.createGain();
        lg.gain.value = idx === 0 ? 220 : 380;
        lfo.connect(lg);
        lg.connect(bp.frequency);

        const ampLfo = ctx.createOscillator();
        ampLfo.frequency.value = idx === 0 ? 0.09 : 0.07;
        const ampG = ctx.createGain();
        ampG.gain.value = 0.22;
        const vca = ctx.createGain();
        vca.gain.value = 0.26;
        ampLfo.connect(ampG);
        ampG.connect(vca.gain);

        src.connect(bp);
        bp.connect(vca);
        vca.connect(this.output);
        src.start(0, idx * 2.1);
        lfo.start();
        ampLfo.start();
        this.nodes.push(src, bp, lfo, lg, ampLfo, ampG, vca);
      });
    } else if (this.kindId === "cryptDrone") {
      // Глубокий давящий резонанс каменных катакомб (55 Гц + 82.4 Гц + модуляция)
      [55, 82.4, 109.6].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 190;
        const g = ctx.createGain();
        g.gain.value = idx === 0 ? 0.24 : 0.1;

        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.06 + idx * 0.03;
        const lg = ctx.createGain();
        lg.gain.value = 0.04;
        lfo.connect(lg);
        lg.connect(g.gain);

        osc.connect(lp);
        lp.connect(g);
        g.connect(this.output);
        osc.start();
        lfo.start();
        this.nodes.push(osc, lp, g, lfo, lg);
      });
    } else if (this.kindId === "torch") {
      // Близкий факел: мягкий шипящий ветер пламени + плотный живой треск смолы
      const buf = createNoiseBuffer(ctx, 5, "pink");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 620;
      bp.Q.value = 1.1;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 3.2;
      const lg = ctx.createGain();
      lg.gain.value = 120;
      lfo.connect(lg);
      lg.connect(bp.frequency);
      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.36;
      src.connect(bp);
      bp.connect(bodyG);
      bodyG.connect(this.output);
      src.start();
      lfo.start();
      this.nodes.push(src, bp, lfo, lg, bodyG);

      const white = createNoiseBuffer(ctx, 2, "white");
      const pop = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const s = ctx.createBufferSource();
        s.buffer = white;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = rand(2200, 5200);
        f.Q.value = 2.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(rand(0.05, 0.16), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + rand(0.012, 0.038));
        s.connect(f);
        f.connect(g);
        g.connect(this.output);
        s.start(now, rand(0, 1.5), 0.05);
        this.crackleTimer = window.setTimeout(pop, rand(90, 520));
      };
      pop();
    } else if (this.kindId === "cauldron") {
      // Кипящий алхимический котёл: густой гул + органические пузыри
      const buf = createNoiseBuffer(ctx, 5, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 360;
      const bg = ctx.createGain();
      bg.gain.value = 0.28;
      src.connect(lp);
      lp.connect(bg);
      bg.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bg);

      const bubble = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const f = rand(210, 520);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * rand(1.6, 2.3), now + rand(0.05, 0.11));
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(rand(0.08, 0.2), now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        osc.connect(g);
        g.connect(this.output);
        osc.start(now);
        osc.stop(now + 0.14);
        this.crackleTimer = window.setTimeout(bubble, rand(110, 420));
      };
      bubble();
    } else if (this.kindId === "creaks") {
      // Редкие скрипы старого деревянного дома / корабельных балок
      const scheduleCreak = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        const f = rand(120, 260);
        const dur = rand(0.35, 0.9);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.linearRampToValueAtTime(f * rand(0.82, 1.28), now + dur);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = rand(520, 950);
        bp.Q.value = 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(rand(0.06, 0.15), now + dur * 0.4);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(bp);
        bp.connect(g);
        g.connect(this.output);
        osc.start(now);
        osc.stop(now + dur + 0.05);
        this.crackleTimer = window.setTimeout(scheduleCreak, rand(2400, 6800));
      };
      scheduleCreak();
    } else if (this.kindId === "clockwork") {
      // Мерный часовой механизм башни мага / подземелья
      const white = createNoiseBuffer(ctx, 1.5, "white");
      let tick = true;
      const step = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const s = ctx.createBufferSource();
        s.buffer = white;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = tick ? 2900 : 2250;
        bp.Q.value = 6.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(tick ? 0.24 : 0.18, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        s.connect(bp);
        bp.connect(g);
        g.connect(this.output);
        s.start(now, rand(0, 1), 0.04);
        tick = !tick;
        this.crackleTimer = window.setTimeout(step, 500);
      };
      step();
    } else if (this.kindId === "battleAmbience") {
      // Далёкий гул осады: тлеющий пожар, глухие удары и редкий лязг вдали
      const buf = createNoiseBuffer(ctx, 6, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 340;
      const bg = ctx.createGain();
      bg.gain.value = 0.42;
      src.connect(lp);
      lp.connect(bg);
      bg.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bg);

      const distantHit = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const isClash = Math.random() > 0.55;
        if (isClash) {
          const osc = ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(rand(950, 1900), now);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 1400;
          const g = ctx.createGain();
          g.gain.setValueAtTime(rand(0.04, 0.11), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          osc.connect(bp);
          bp.connect(g);
          g.connect(this.output);
          osc.start(now);
          osc.stop(now + 0.25);
        } else {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(rand(70, 105), now);
          osc.frequency.exponentialRampToValueAtTime(28, now + 0.35);
          const g = ctx.createGain();
          g.gain.setValueAtTime(rand(0.12, 0.26), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
          osc.connect(g);
          g.connect(this.output);
          osc.start(now);
          osc.stop(now + 0.45);
        }
        this.crackleTimer = window.setTimeout(distantHit, rand(750, 2600));
      };
      distantHit();
    }
  }

  setLevel(level, fadeSec = 1.2) {
    this.targetLevel = Math.max(0, Math.min(1, level));
    if (this.targetLevel > 0.001 && !this.running) {
      this.start();
    }
    const now = this.ctx.currentTime;
    this.output.gain.cancelScheduledValues(now);
    this.output.gain.setValueAtTime(this.output.gain.value, now);
    this.output.gain.linearRampToValueAtTime(this.targetLevel, now + Math.max(0.04, fadeSec));
  }

  stop(fadeSec = 1.0) {
    if (!this.running) return;
    this.setLevel(0, fadeSec);
    if (this.crackleTimer) {
      clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    const oldNodes = this.nodes;
    this.nodes = [];
    this.running = false;
    window.setTimeout(() => {
      oldNodes.forEach((n) => {
        try {
          if (typeof n.stop === "function") n.stop();
          n.disconnect();
        } catch {
          // ignore
        }
      });
    }, Math.max(100, fadeSec * 1000 + 80));
  }
}


// === src/audio-engine.js ===
﻿// OmniBard 2.0 - Двухдековый аудиодвижок с плейлистами, фильтром «В помещении», режимом «В бой!» и SFX


const clamp01 = (v) => Math.max(0, Math.min(1, v));

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

class AudioEngine {
  constructor() {
    this.scene = { ...DEFAULT_SCENE, weather: [], effects: [], trackVolumes: {} };
    this.volumes = { ...DEFAULT_VOLUMES };
    this.transitionSeconds = 1.6;
    this.playing = false;
    this.initialized = false;
    this.directMode = false;
    this.directMaster = 0;
    this.masterFadeFrame = null;
    this.operation = 0;
    this.pauseTimer = null;
    this.hushTimer = null;
    this.hushActive = false;
    this.errorListener = null;

    // Web Audio nodes
    this.context = null;
    this.sfxContext = null; // Отдельный AudioContext для процедурных SFX в file:// directMode
    this.master = null;
    this.musicBus = null;
    this.bardBus = null;
    this.ambienceBus = null;
    this.weatherBus = null;
    this.weatherIndoorFilter = null;
    this.effectsBus = null;
    this.sfxBus = null;
    this.analyser = null;

    // Decks
    this.music = null;
    this.bard = null;
    this.ambience = null;
    this.weather = {};
    this.effects = {};
    this.proceduralLayers = {};

    // Music & Bard queues
    this.musicQueue = [];
    this.musicQueueKey = "";
    this.musicIndex = 0;
    this.bardStyleLoaded = "tavern";
    this.bardOrder = shuffleArray(BARD_TRACKS);
    this.bardIndex = 0;

    // Custom user-uploaded music tracks: { id, title, composer, src (blob url), duration, custom: true }
    this.customMusic = {};
    this.customBard = {};

    // SFX Synthesizer
    this.sfxSynth = new SfxSynth();
  }

  setErrorListener(fn) {
    this.errorListener = fn;
  }

  reportError(msg) {
    if (this.errorListener) this.errorListener(msg);
  }

  isWebAudioFullMode() {
    return window.location.protocol !== "file:";
  }

  registerCustomMusic(meta, blobUrl) {
    this.customMusic[meta.id] = {
      id: meta.id,
      title: meta.title,
      composer: meta.composer || "Свой трек",
      src: blobUrl,
      duration: meta.duration || 180,
      custom: true
    };
  }

  removeCustomMusic(id) {
    const item = this.customMusic[id];
    if (item && item.src && item.src.startsWith("blob:")) {
      URL.revokeObjectURL(item.src);
    }
    delete this.customMusic[id];
  }

  getAllMusicTracks() {
    return { ...MUSIC_TRACKS, ...this.customMusic };
  }

  getTrackById(id) {
    return this.customMusic[id] || MUSIC_TRACKS[id] || null;
  }

  ensureMusicQueue(forceRebuild = false) {
    const slot = this.scene.intensity >= 3 ? "combat" : this.scene.mood;
    const key = `${this.scene.location}:${slot}`;
    if (forceRebuild || this.musicQueueKey !== key || this.musicQueue.length === 0) {
      const ids = getMusicQueueIds(this.scene, Object.keys(this.customMusic));
      // Первые 2-3 локационных трека перемешиваем мягко, чтобы не всегда начинать с одного и того же,
      // но всегда остаёмся строго в рамках выбранного настроения/боя!
      const head = shuffleArray(ids.slice(0, Math.min(3, ids.length)));
      const tail = shuffleArray(ids.slice(Math.min(3, ids.length)));
      this.musicQueue = [...head, ...tail];
      this.musicQueueKey = key;
      this.musicIndex = 0;
    }
  }

  getSelectedMusicTrack() {
    if (this.scene.selectedTrackId) {
      const manual = this.getTrackById(this.scene.selectedTrackId);
      if (manual) return manual;
    }
    this.ensureMusicQueue();
    const id = this.musicQueue[this.musicIndex] || "wilds";
    return this.getTrackById(id) || MUSIC_TRACKS.wilds;
  }

  getBardPool() {
    const base = this.scene.bardStyle === "lute" ? BARD_LUTE_TRACKS : BARD_TRACKS;
    return [...base, ...Object.values(this.customBard)];
  }

  registerCustomBard(meta, blobUrl) {
    this.customBard[meta.id] = {
      id: meta.id,
      title: meta.title,
      composer: meta.composer || "Свой бард",
      src: blobUrl,
      duration: meta.duration || 180,
      custom: true
    };
  }

  getSelectedBardTrack() {
    const style = this.scene.bardStyle || "tavern";
    if (!this.bardOrder || this.bardOrder.length === 0 || this.bardStyleLoaded !== style) {
      this.bardStyleLoaded = style;
      this.bardOrder = shuffleArray(this.getBardPool());
      this.bardIndex = 0;
    }
    return this.bardOrder[this.bardIndex] || BARD_TRACKS[0];
  }

  nextTrack() {
    if (this.scene.bardEnabled) {
      this.advanceBardTrack();
      return;
    }
    if (this.scene.selectedTrackId) {
      this.scene.selectedTrackId = null;
    }
    this.ensureMusicQueue();
    this.musicIndex = (this.musicIndex + 1) % Math.max(1, this.musicQueue.length);
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch((err) => {
        this.reportError(err instanceof Error ? err.message : "Ошибка смены композиции.");
      });
    }
  }

  prevTrack() {
    if (this.scene.bardEnabled) {
      this.bardIndex = (this.bardIndex - 1 + this.bardOrder.length) % this.bardOrder.length;
      if (this.initialized && this.playing) {
        const t = this.getSelectedBardTrack();
        this.transitionDeck(this.bard, t.id, t.src).catch(() => {});
      }
      return;
    }
    if (this.scene.selectedTrackId) {
      this.scene.selectedTrackId = null;
    }
    this.ensureMusicQueue();
    this.musicIndex = (this.musicIndex - 1 + this.musicQueue.length) % Math.max(1, this.musicQueue.length);
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch(() => {});
    }
  }

  selectManualTrack(trackId) {
    this.scene.selectedTrackId = trackId;
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch(() => {});
    }
  }

  seekCurrentTrack(ratio) {
    const pair = this.scene.bardEnabled ? this.bard : this.music;
    if (!pair) return;
    const deck = pair.decks[pair.active];
    if (!deck || !deck.element || !Number.isFinite(deck.element.duration) || deck.element.duration <= 0) return;
    deck.element.currentTime = clamp01(ratio) * deck.element.duration;
  }

  advanceMusicTrack() {
    if (!this.music || !this.playing || !this.scene.musicEnabled) return;
    if (this.scene.loopTrack) {
      const deck = this.music.decks[this.music.active];
      if (deck) {
        deck.element.currentTime = 0;
        deck.element.play().catch(() => {});
      }
      return;
    }
    if (this.scene.selectedTrackId) {
      this.scene.selectedTrackId = null;
    }
    this.ensureMusicQueue();
    this.musicIndex++;
    if (this.musicIndex >= this.musicQueue.length) {
      this.ensureMusicQueue(true);
    }
    const t = this.getSelectedMusicTrack();
    this.transitionDeck(this.music, t.id, t.src).catch((err) => {
      this.reportError(err instanceof Error ? err.message : "Ошибка перехода к следующему треку.");
    });
  }

  advanceBardTrack() {
    if (!this.bard || !this.playing || !this.scene.bardEnabled) return;
    this.bardIndex++;
    if (this.bardIndex >= this.bardOrder.length) {
      this.bardIndex = 0;
      this.bardOrder = shuffleArray(this.getBardPool());
    }
    const t = this.getSelectedBardTrack();
    this.transitionDeck(this.bard, t.id, t.src).catch((err) => {
      this.reportError(err instanceof Error ? err.message : "Ошибка смены песни барда.");
    });
  }

  getPairs() {
    return [
      this.music,
      this.bard,
      this.ambience,
      ...WEATHER_LAYERS.filter((w) => !w.procedural).map((w) => this.weather[w.id]),
      ...ENV_LAYERS.filter((e) => !e.procedural).map((e) => this.effects[e.id])
    ].filter(Boolean);
  }

  getActivePairs() {
    return this.getPairs().filter((p) => {
      if (p.kind === "music") return this.scene.musicEnabled;
      if (p.kind === "bard") return this.scene.bardEnabled;
      if (p.kind === "ambience") return this.scene.ambienceEnabled;
      if (p.kind === "weather") return this.scene.weather.includes(p.id);
      if (p.kind === "effect") return this.scene.effects.includes(p.id);
      return false;
    });
  }

  getPairKey(pair) {
    if (pair.kind === "music") return `music:${this.getSelectedMusicTrack().id}`;
    if (pair.kind === "bard") return `bard:${this.getSelectedBardTrack().id}`;
    if (pair.kind === "ambience") return `location:${this.scene.location}`;
    return `${pair.kind}:${pair.id}`;
  }

  getTrackVolume(key) {
    const v = this.scene.trackVolumes[key];
    return typeof v === "number" ? clamp01(v) : 1;
  }

  getPairTrim(pair) {
    const key = this.getPairKey(pair);
    const userTrim = this.getTrackVolume(key);
    const mult =
      pair.kind === "ambience" || pair.kind === "effect"
        ? getAtmosphereMultiplier(this.scene, pair.kind, pair.kind === "effect" ? pair.id : undefined)
        : 1;
    // В directMode эмулируем "В помещении" лёгким приглушением погоды
    const indoorFallback = this.directMode && this.scene.indoor && pair.kind === "weather" ? 0.42 : 1;
    return clamp01(userTrim * mult * indoorFallback);
  }

  applyPairTrims() {
    for (const p of this.getPairs()) {
      if (p.output && this.context) {
        this.ramp(p.output.gain, this.getPairTrim(p), 0.08);
      }
    }
    this.syncProceduralLayers();
    this.applyDirectVolumes();
  }

  applyIndoorFilter() {
    if (!this.weatherIndoorFilter || !this.context) return;
    const targetFreq = this.scene.indoor ? 580 : 20000;
    const now = this.context.currentTime;
    this.weatherIndoorFilter.frequency.cancelScheduledValues(now);
    this.weatherIndoorFilter.frequency.setValueAtTime(this.weatherIndoorFilter.frequency.value, now);
    this.weatherIndoorFilter.frequency.exponentialRampToValueAtTime(targetFreq, now + 0.55);

    const busTarget = this.volumes.weather * (this.scene.indoor ? 0.72 : 1.0);
    if (this.weatherBus) {
      this.ramp(this.weatherBus.gain, busTarget, 0.35);
    }
  }

  applyDirectVolumes() {
    if (!this.directMode) return;
    const hushScale = this.hushActive ? 0.08 : 1;
    for (const p of this.getPairs()) {
      const busVol =
        p.kind === "music" ? this.volumes.music :
        p.kind === "bard" ? this.volumes.bard :
        p.kind === "ambience" ? this.volumes.ambience :
        p.kind === "weather" ? this.volumes.weather :
        this.volumes.effects;
      const trim = this.getPairTrim(p);
      p.decks.forEach((d) => {
        d.element.volume = clamp01(d.level * busVol * trim * this.directMaster * hushScale);
      });
    }
  }

  createDeck(kind, outputNode) {
    const el = new Audio();
    el.preload = "auto";
    // Музыка и бард не зацикливаются жёстко - автосмена через ended!
    el.loop = kind !== "bard" && kind !== "music";
    if (kind === "bard") {
      el.addEventListener("ended", () => {
        if (this.bard && this.bard.decks[this.bard.active].element === el) {
          this.advanceBardTrack();
        }
      });
    }
    if (kind === "music") {
      el.addEventListener("ended", () => {
        if (this.music && this.music.decks[this.music.active].element === el) {
          this.advanceMusicTrack();
        }
      });
    }

    let source, gain;
    if (!this.directMode && this.context && outputNode) {
      source = this.context.createMediaElementSource(el);
      gain = this.context.createGain();
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(outputNode);
    }

    el.addEventListener("error", () => {
      if (this.playing && el.currentSrc) {
        const label =
          kind === "music" ? "композицию" :
          kind === "bard" ? "песню барда" :
          kind === "ambience" ? "атмосферу" :
          kind === "weather" ? "погоду" : "дополнительный звук";
        this.reportError(`Не удалось загрузить ${label}. Проверьте аудиофайлы.`);
      }
    });

    return { element: el, source, gain, trackId: "", level: 0, fadeFrame: null };
  }

  createPair(kind, id, bus) {
    let output;
    if (!this.directMode && this.context && bus) {
      output = this.context.createGain();
      output.gain.value = 1;
      output.connect(bus);
    }
    return {
      kind,
      id,
      output,
      decks: [this.createDeck(kind, output), this.createDeck(kind, output)],
      active: 0,
      sequence: 0,
      stopTimer: null
    };
  }

  ensureSfxContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.directMode && this.context) {
      this.sfxSynth.attach(this.context, this.sfxBus);
      return this.context;
    }
    if (!this.sfxContext) {
      this.sfxContext = new AudioCtx();
      this.sfxBus = this.sfxContext.createGain();
      this.sfxBus.gain.value = clamp01(this.volumes.sfx * this.volumes.master);
      this.sfxBus.connect(this.sfxContext.destination);
      this.sfxSynth.attach(this.sfxContext, this.sfxBus);
      // Инициализируем процедурные слои в отдельном AudioContext даже для file://!
      this.initProceduralLayers(this.sfxContext, this.sfxContext.destination);
    }
    return this.sfxContext;
  }

  initProceduralLayers(ctx, fallbackDest) {
    const weatherDest = this.weatherIndoorFilter || fallbackDest;
    const effectsDest = this.effectsBus || fallbackDest;
    for (const w of WEATHER_LAYERS.filter((x) => x.procedural)) {
      if (!this.proceduralLayers[w.id]) {
        this.proceduralLayers[w.id] = new ProceduralLayer(ctx, w.id, weatherDest);
      }
    }
    for (const e of ENV_LAYERS.filter((x) => x.procedural)) {
      if (!this.proceduralLayers[e.id]) {
        this.proceduralLayers[e.id] = new ProceduralLayer(ctx, e.id, effectsDest);
      }
    }
    if (!this.proceduralLayers.battleAmbience) {
      this.proceduralLayers.battleAmbience = new ProceduralLayer(ctx, "battleAmbience", this.ambienceBus || fallbackDest);
    }
  }

  syncProceduralLayers() {
    const loc = getLocation(this.scene.location);
    const companion = this.scene.ambienceEnabled ? loc.companionDsp : null;

    for (const w of WEATHER_LAYERS.filter((x) => x.procedural)) {
      const layer = this.proceduralLayers[w.id];
      if (!layer) continue;
      const isDirect = this.scene.weather.includes(w.id);
      const isCompanion = companion === w.id;
      const active = this.playing && (isDirect || isCompanion);
      if (active) {
        const trim = isDirect ? this.getTrackVolume(`weather:${w.id}`) : 0.42 * this.getTrackVolume(`location:${loc.id}`);
        const busScale = this.directMode ? this.volumes.weather * this.volumes.master * (this.scene.indoor ? 0.42 : 1) : 1;
        layer.setLevel(clamp01(trim * busScale), this.transitionSeconds);
      } else {
        layer.stop(this.transitionSeconds);
      }
    }
    for (const e of ENV_LAYERS.filter((x) => x.procedural)) {
      const layer = this.proceduralLayers[e.id];
      if (!layer) continue;
      const isDirect = this.scene.effects.includes(e.id);
      const isCompanion = companion === e.id;
      const active = this.playing && (isDirect || isCompanion);
      if (active) {
        const trim = isDirect ? this.getTrackVolume(`effect:${e.id}`) : 0.45 * this.getTrackVolume(`location:${loc.id}`);
        const mult = getAtmosphereMultiplier(this.scene, "effect", e.id);
        const busScale = this.directMode ? this.volumes.effects * this.volumes.master : 1;
        layer.setLevel(clamp01(trim * mult * busScale), this.transitionSeconds);
      } else {
        layer.stop(this.transitionSeconds);
      }
    }
    const battleLayer = this.proceduralLayers.battleAmbience;
    if (battleLayer) {
      if (this.playing && companion === "battleAmbience") {
        const trim = 0.65 * this.getTrackVolume(`location:${loc.id}`);
        const busScale = this.directMode ? this.volumes.ambience * this.volumes.master : 1;
        battleLayer.setLevel(clamp01(trim * busScale), this.transitionSeconds);
      } else {
        battleLayer.stop(this.transitionSeconds);
      }
    }
  }

  ensureGraph() {
    if (this.initialized) return;
    this.directMode = !this.isWebAudioFullMode();

    if (this.directMode) {
      this.music = this.createPair("music", "music");
      this.bard = this.createPair("bard", "bard");
      this.ambience = this.createPair("ambience", "ambience");
      for (const w of WEATHER_LAYERS.filter((x) => !x.procedural)) {
        this.weather[w.id] = this.createPair("weather", w.id);
      }
      for (const e of ENV_LAYERS.filter((x) => !x.procedural)) {
        this.effects[e.id] = this.createPair("effect", e.id);
      }
      this.ensureSfxContext();
      this.initialized = true;
      this.applyDirectVolumes();
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Web Audio API не поддерживается этим браузером.");

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    const musicBus = ctx.createGain();
    const bardBus = ctx.createGain();
    const ambienceBus = ctx.createGain();
    const weatherBus = ctx.createGain();
    const weatherIndoorFilter = ctx.createBiquadFilter();
    const effectsBus = ctx.createGain();
    const sfxBus = ctx.createGain();
    const analyser = ctx.createAnalyser();

    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.82;

    master.gain.value = 0;
    musicBus.gain.value = this.volumes.music;
    bardBus.gain.value = this.volumes.bard;
    ambienceBus.gain.value = this.volumes.ambience;
    weatherBus.gain.value = this.volumes.weather * (this.scene.indoor ? 0.72 : 1);
    effectsBus.gain.value = this.volumes.effects;
    sfxBus.gain.value = this.volumes.sfx;

    weatherIndoorFilter.type = "lowpass";
    weatherIndoorFilter.frequency.value = this.scene.indoor ? 580 : 20000;
    weatherIndoorFilter.Q.value = 0.7;

    musicBus.connect(master);
    bardBus.connect(master);
    ambienceBus.connect(master);
    weatherIndoorFilter.connect(weatherBus);
    weatherBus.connect(master);
    effectsBus.connect(master);
    sfxBus.connect(analyser); // SFX не заглушается при Hush-эффекте и не зависит от паузы сцены!

    master.connect(analyser);
    analyser.connect(ctx.destination);

    this.context = ctx;
    this.master = master;
    this.musicBus = musicBus;
    this.bardBus = bardBus;
    this.ambienceBus = ambienceBus;
    this.weatherBus = weatherBus;
    this.weatherIndoorFilter = weatherIndoorFilter;
    this.effectsBus = effectsBus;
    this.sfxBus = sfxBus;
    this.analyser = analyser;

    this.music = this.createPair("music", "music", musicBus);
    this.bard = this.createPair("bard", "bard", bardBus);
    this.ambience = this.createPair("ambience", "ambience", ambienceBus);
    for (const w of WEATHER_LAYERS.filter((x) => !x.procedural)) {
      this.weather[w.id] = this.createPair("weather", w.id, weatherIndoorFilter);
    }
    for (const e of ENV_LAYERS.filter((x) => !x.procedural)) {
      this.effects[e.id] = this.createPair("effect", e.id, effectsBus);
    }

    this.sfxSynth.attach(ctx, sfxBus);
    this.initProceduralLayers(ctx, effectsBus);

    this.initialized = true;
    this.applyPairTrims();
  }

  ramp(param, target, seconds) {
    if (!this.context) return;
    const now = this.context.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + Math.max(0.01, seconds));
  }

  setDeckLevel(deck, level) {
    if (deck.fadeFrame) cancelAnimationFrame(deck.fadeFrame);
    deck.fadeFrame = null;
    deck.level = clamp01(level);
    if (deck.gain && this.context) {
      const now = this.context.currentTime;
      deck.gain.gain.cancelScheduledValues(now);
      deck.gain.gain.value = deck.level;
    }
    this.applyDirectVolumes();
  }

  fadeDeck(deck, target, seconds) {
    target = clamp01(target);
    if (!this.directMode && deck.gain) {
      deck.level = target;
      this.ramp(deck.gain.gain, target, seconds);
      return;
    }
    if (deck.fadeFrame) cancelAnimationFrame(deck.fadeFrame);
    const startVal = deck.level;
    const startT = performance.now();
    const dur = Math.max(10, seconds * 1000);
    const step = (now) => {
      const p = Math.min(1, (now - startT) / dur);
      deck.level = startVal + (target - startVal) * p;
      this.applyDirectVolumes();
      if (p < 1) {
        deck.fadeFrame = requestAnimationFrame(step);
      } else {
        deck.fadeFrame = null;
      }
    };
    deck.fadeFrame = requestAnimationFrame(step);
  }

  fadeMaster(target, seconds) {
    if (!this.directMode && this.master) {
      this.ramp(this.master.gain, target, seconds);
      return;
    }
    if (this.masterFadeFrame) cancelAnimationFrame(this.masterFadeFrame);
    const startVal = this.directMaster;
    const startT = performance.now();
    const dur = Math.max(10, seconds * 1000);
    const step = (now) => {
      const p = Math.min(1, (now - startT) / dur);
      this.directMaster = startVal + (target - startVal) * p;
      this.applyDirectVolumes();
      if (p < 1) {
        this.masterFadeFrame = requestAnimationFrame(step);
      } else {
        this.masterFadeFrame = null;
      }
    };
    this.masterFadeFrame = requestAnimationFrame(step);
  }

  setMedia(deck, trackId, src) {
    if (deck.trackId === trackId && deck.element.src) return;
    deck.element.pause();
    deck.trackId = trackId;
    deck.element.src = src;
    deck.element.load();
  }

  async transitionDeck(pair, trackId, src) {
    const current = pair.decks[pair.active];
    if (current.trackId === trackId) {
      const seq = ++pair.sequence;
      if (pair.stopTimer) clearTimeout(pair.stopTimer);
      pair.decks.forEach((d, i) => {
        if (i !== pair.active) {
          d.element.pause();
          this.setDeckLevel(d, 0);
        }
      });
      if (!this.playing) {
        current.element.pause();
        this.setDeckLevel(current, 1);
        return;
      }
      try {
        await current.element.play();
        if (seq !== pair.sequence) return;
        if (!this.playing) {
          current.element.pause();
          return;
        }
        this.fadeDeck(current, 1, this.transitionSeconds);
      } catch (err) {
        if (seq !== pair.sequence) return;
        current.element.pause();
        this.setDeckLevel(current, 0);
        throw err;
      }
      return;
    }

    const seq = ++pair.sequence;
    if (pair.stopTimer) clearTimeout(pair.stopTimer);
    const prevIdx = pair.active;
    const nextIdx = current.trackId ? 1 - pair.active : pair.active;
    const next = pair.decks[nextIdx];

    this.setMedia(next, trackId, src);
    pair.active = nextIdx;
    this.setDeckLevel(next, 0);

    if (!this.playing) {
      pair.decks.forEach((d, i) => {
        if (i !== nextIdx) {
          d.element.pause();
          this.setDeckLevel(d, 0);
        }
      });
      this.setDeckLevel(next, 1);
      return;
    }

    try {
      await next.element.play();
      if (seq !== pair.sequence) return;
      if (!this.playing) {
        next.element.pause();
        return;
      }
      this.fadeDeck(next, 1, this.transitionSeconds);
      if (nextIdx !== prevIdx) {
        this.fadeDeck(current, 0, this.transitionSeconds);
        pair.stopTimer = setTimeout(() => {
          if (seq === pair.sequence) {
            current.element.pause();
            this.setDeckLevel(current, 0);
          }
        }, this.transitionSeconds * 1000 + 120);
      }
    } catch (err) {
      if (seq !== pair.sequence) return;
      next.element.pause();
      this.setDeckLevel(next, 0);
      if (nextIdx !== prevIdx) {
        pair.active = prevIdx;
        this.setDeckLevel(current, 1);
      }
      throw err;
    }
  }

  async stopDeck(pair) {
    const seq = ++pair.sequence;
    if (pair.stopTimer) clearTimeout(pair.stopTimer);
    if (!this.playing) {
      pair.decks.forEach((d) => {
        d.element.pause();
        this.setDeckLevel(d, 0);
      });
      return;
    }
    pair.decks.forEach((d) => this.fadeDeck(d, 0, this.transitionSeconds));
    pair.stopTimer = setTimeout(() => {
      if (seq === pair.sequence) {
        pair.decks.forEach((d) => {
          d.element.pause();
          this.setDeckLevel(d, 0);
        });
      }
    }, this.transitionSeconds * 1000 + 120);
  }

  async syncScene() {
    if (!this.initialized || !this.music || !this.bard || !this.ambience) return;
    const musicTrack = this.getSelectedMusicTrack();
    const bardTrack = this.getSelectedBardTrack();
    const loc = getLocation(this.scene.location);
    const ambSrc = resolveAmbiencePath(loc.ambience, loc.id, this.scene);

    this.applyPairTrims();
    this.applyIndoorFilter();

    const ops = [
      this.scene.musicEnabled
        ? this.transitionDeck(this.music, musicTrack.id, musicTrack.src)
        : this.stopDeck(this.music),
      this.scene.bardEnabled
        ? this.transitionDeck(this.bard, bardTrack.id, bardTrack.src)
        : this.stopDeck(this.bard),
      this.scene.ambienceEnabled
        ? this.transitionDeck(this.ambience, ambSrc, ambSrc)
        : this.stopDeck(this.ambience)
    ];

    for (const w of WEATHER_LAYERS.filter((x) => !x.procedural)) {
      const pair = this.weather[w.id];
      const src = resolveAmbiencePath(w.src, w.id, this.scene);
      ops.push(
        this.scene.weather.includes(w.id)
          ? this.transitionDeck(pair, src, src)
          : this.stopDeck(pair)
      );
    }

    for (const e of ENV_LAYERS.filter((x) => !x.procedural)) {
      const pair = this.effects[e.id];
      const src = resolveAmbiencePath(e.src, e.id, this.scene);
      ops.push(
        this.scene.effects.includes(e.id)
          ? this.transitionDeck(pair, src, src)
          : this.stopDeck(pair)
      );
    }

    this.syncProceduralLayers();
    await Promise.all(ops);
  }

  async start() {
    const op = ++this.operation;
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.playing = true;
    try {
      this.ensureGraph();
      if (this.context && this.context.state === "suspended") {
        await this.context.resume();
      }
      if (this.sfxContext && this.sfxContext.state === "suspended") {
        await this.sfxContext.resume();
      }
      if (op !== this.operation) return;
      await this.syncScene();
      if (op !== this.operation || !this.playing) return;

      const activeEls = this.getActivePairs().map((p) => p.decks[p.active].element);
      await Promise.all(activeEls.map((el) => el.play()));
      this.fadeMaster(this.volumes.master, Math.min(0.8, this.transitionSeconds));
    } catch (err) {
      if (op !== this.operation) return;
      this.playing = false;
      this.getPairs().forEach((p) => p.decks.forEach((d) => d.element.pause()));
      this.syncProceduralLayers();
      this.fadeMaster(0, 0.1);
      const msg =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Браузер заблокировал автозапуск звука. Нажмите «Играть» ещё раз."
          : err instanceof Error
            ? err.message
            : "Не удалось запустить аудио.";
      this.reportError(msg);
      throw err;
    }
  }

  pause(fadeSec = 0.45) {
    this.playing = false;
    const op = ++this.operation;
    if (!this.initialized) return;
    this.fadeMaster(0, fadeSec);
    this.syncProceduralLayers();
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.pauseTimer = setTimeout(() => {
      if (op !== this.operation || this.playing) return;
      this.getPairs().forEach((p) => p.decks.forEach((d) => d.element.pause()));
    }, fadeSec * 1000 + 50);
  }

  setScene(nextScene) {
    const prevSlot = this.scene.intensity >= 3 ? "combat" : this.scene.mood;
    const nextSlot = nextScene.intensity >= 3 ? "combat" : nextScene.mood;
    const locationChanged = this.scene.location !== nextScene.location;
    const slotChanged = prevSlot !== nextSlot;

    if ((nextScene.bardEnabled && !this.scene.bardEnabled) || nextScene.bardStyle !== this.scene.bardStyle) {
      this.bardStyleLoaded = nextScene.bardStyle || "tavern";
      this.bardOrder = shuffleArray(nextScene.bardStyle === "lute" ? [...BARD_LUTE_TRACKS, ...Object.values(this.customBard)] : [...BARD_TRACKS, ...Object.values(this.customBard)]);
      this.bardIndex = 0;
    }

    this.scene = {
      ...nextScene,
      weather: [...nextScene.weather],
      effects: [...nextScene.effects],
      trackVolumes: { ...nextScene.trackVolumes }
    };

    if (locationChanged || slotChanged) {
      if (!nextScene.selectedTrackId) {
        this.ensureMusicQueue(true);
      }
    }

    if (this.initialized) {
      this.syncScene().catch((err) => {
        this.reportError(err instanceof Error ? err.message : "Ошибка смены аудиосцены.");
      });
    }
  }

  setVolumes(vols) {
    this.volumes = {
      music: clamp01(vols.music),
      bard: clamp01(vols.bard),
      ambience: clamp01(vols.ambience),
      weather: clamp01(vols.weather),
      effects: clamp01(vols.effects),
      sfx: clamp01(vols.sfx ?? this.volumes.sfx),
      master: clamp01(vols.master)
    };
    if (!this.initialized) return;
    if (this.directMode) {
      if (this.playing) this.directMaster = this.volumes.master;
      if (this.sfxBus && this.sfxContext) {
        this.sfxBus.gain.value = clamp01(this.volumes.sfx * this.volumes.master);
      }
      this.applyDirectVolumes();
      this.syncProceduralLayers();
      return;
    }
    this.ramp(this.musicBus.gain, this.volumes.music, 0.06);
    this.ramp(this.bardBus.gain, this.volumes.bard, 0.06);
    this.ramp(this.ambienceBus.gain, this.volumes.ambience, 0.06);
    this.ramp(this.weatherBus.gain, this.volumes.weather * (this.scene.indoor ? 0.72 : 1), 0.06);
    this.ramp(this.effectsBus.gain, this.volumes.effects, 0.06);
    this.ramp(this.sfxBus.gain, clamp01(this.volumes.sfx * this.volumes.master), 0.06);
    if (this.playing && !this.hushActive) {
      this.ramp(this.master.gain, this.volumes.master, 0.06);
    }
  }

  setTransition(sec) {
    this.transitionSeconds = Math.max(0.4, Math.min(4, sec));
  }

  async triggerSfx(padId) {
    this.ensureGraph();
    const ctx = this.directMode ? this.ensureSfxContext() : this.context;
    if (!ctx) return;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (this.sfxBus) {
      this.sfxBus.gain.value = clamp01(this.volumes.sfx * Math.max(0.2, this.volumes.master));
    }

    if (padId === "hush") {
      this.triggerHush();
    }
    const pad = SFX_PADS.find((p) => p.id === padId);
    await this.sfxSynth.trigger(padId, pad?.samples || null);
  }

  triggerHush() {
    if (this.hushTimer) {
      clearTimeout(this.hushTimer);
      this.hushTimer = null;
    }
    if (this.hushActive) {
      // Повторное нажатие сразу возвращает громкость
      this.hushActive = false;
      if (this.playing) {
        this.fadeMaster(this.volumes.master, 0.7);
      }
      this.applyDirectVolumes();
      return;
    }
    this.hushActive = true;
    if (this.playing) {
      this.fadeMaster(this.volumes.master * 0.08, 0.14);
    }
    this.applyDirectVolumes();
    this.hushTimer = setTimeout(() => {
      this.hushActive = false;
      this.hushTimer = null;
      if (this.playing) {
        this.fadeMaster(this.volumes.master, 1.4);
      }
      this.applyDirectVolumes();
    }, 3500);
  }

  async loadCustomSfxBlob(padId, blob) {
    this.ensureGraph();
    const ctx = this.directMode ? this.ensureSfxContext() : this.context;
    if (!ctx) return;
    await this.sfxSynth.setCustomAudio(padId, blob);
  }

  clearCustomSfx(padId) {
    this.sfxSynth.clearCustomAudio(padId);
  }

  getSnapshot() {
    const track = this.getSelectedMusicTrack();
    const mDeck = this.music?.decks[this.music.active];
    const mEl = mDeck?.trackId === track.id ? mDeck.element : null;
    const mCur = mEl && Number.isFinite(mEl.currentTime) ? mEl.currentTime : 0;
    const mDur = mEl && Number.isFinite(mEl.duration) && mEl.duration > 0 ? mEl.duration : track.duration;

    const bardTrack = this.getSelectedBardTrack();
    const bDeck = this.bard?.decks[this.bard.active];
    const bEl = bDeck?.trackId === bardTrack.id ? bDeck.element : null;
    const bCur = bEl && Number.isFinite(bEl.currentTime) ? bEl.currentTime : 0;
    const bDur = bEl && Number.isFinite(bEl.duration) && bEl.duration > 0 ? bEl.duration : bardTrack.duration;

    return {
      track,
      currentTime: mCur,
      duration: mDur,
      playing: this.playing,
      hushActive: this.hushActive,
      directMode: this.directMode,
      buffering: this.playing && this.scene.musicEnabled && !!mEl && mEl.readyState < 3,
      bardTrack,
      bardCurrentTime: bCur,
      bardDuration: bDur,
      bardBuffering: this.playing && this.scene.bardEnabled && !!bEl && bEl.readyState < 3
    };
  }

  getFrequencyData(targetArray) {
    if (!this.analyser || !this.playing) {
      targetArray.fill(0);
      return false;
    }
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }

  destroy() {
    this.playing = false;
    ++this.operation;
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    if (this.hushTimer) clearTimeout(this.hushTimer);
    if (this.masterFadeFrame) cancelAnimationFrame(this.masterFadeFrame);
    for (const p of this.getPairs()) {
      ++p.sequence;
      if (p.stopTimer) clearTimeout(p.stopTimer);
      p.decks.forEach((d) => {
        d.element.pause();
        if (d.fadeFrame) cancelAnimationFrame(d.fadeFrame);
        d.source?.disconnect();
        d.gain?.disconnect();
      });
      p.output?.disconnect();
    }
    for (const layer of Object.values(this.proceduralLayers)) {
      layer.stop(0.05);
    }
    if (this.context) this.context.close();
    if (this.sfxContext) this.sfxContext.close();
    this.initialized = false;
  }
}


// === src/visualizer.js ===
﻿// OmniBard 2.0 - Живой Canvas-визуализатор сцены с реакцией на звук и режим боя

class StageVisualizer {
  constructor(canvas, engine) {
    this.canvas = canvas;
    this.engine = engine;
    this.ctx = canvas.getContext("2d");
    this.freq = new Uint8Array(256);
    this.raf = null;
    this.width = 1;
    this.height = 1;
    this.energy = 0;
    this.lastFrame = 0;
    this.playing = false;
    this.intensity = 1;
    this.combat = false;
    this.batterySaver = false;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.draw(performance.now());
  }

  updateState({ playing, intensity, combat, batterySaver }) {
    this.playing = playing;
    this.intensity = intensity;
    this.combat = combat;
    this.batterySaver = batterySaver;

    if (this.playing && !this.batterySaver && !this.reducedMotion) {
      if (!this.raf) {
        const tick = (now) => {
          if (now - this.lastFrame > 32) {
            this.draw(now);
            this.lastFrame = now;
          }
          this.raf = requestAnimationFrame(tick);
        };
        this.raf = requestAnimationFrame(tick);
      }
    } else {
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = null;
      }
      this.draw(0);
    }
  }

  drawGlow(x, y, r, colorTemplate, alpha) {
    const ctx = this.ctx;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, colorTemplate.replace("ALPHA", alpha.toFixed(3)));
    grad.addColorStop(1, colorTemplate.replace("ALPHA", "0"));
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  draw(now = 0) {
    const ctx = this.ctx;
    if (!ctx) return;
    const W = this.width;
    const H = this.height;
    ctx.clearRect(0, 0, W, H);

    const hasAudio = this.engine.getFrequencyData(this.freq);
    let low = 0;
    let mid = 0;
    for (let i = 2; i < 18; i++) low += this.freq[i];
    for (let i = 18; i < 72; i++) mid += this.freq[i];
    low /= 4080;
    mid /= 13770;
    const targetEnergy = hasAudio ? Math.min(1, low * 0.72 + mid * 0.65) : this.playing ? 0.16 : 0;
    this.energy += (targetEnergy - this.energy) * 0.1;

    const scale = 0.45 + this.intensity * 0.17;
    const t = this.reducedMotion || this.batterySaver ? 0 : now * 0.00003;

    ctx.globalCompositeOperation = "screen";
    if (this.combat) {
      this.drawGlow(
        W * (0.24 + Math.sin(t * 2.1) * 0.07),
        H * 0.45,
        Math.max(W, H) * 0.52,
        "rgba(220, 68, 48, ALPHA)",
        (0.065 + this.energy * 0.12) * scale
      );
      this.drawGlow(
        W * (0.76 + Math.cos(t * 1.4) * 0.06),
        H * 0.35,
        Math.max(W, H) * 0.44,
        "rgba(235, 145, 58, ALPHA)",
        (0.04 + this.energy * 0.08) * scale
      );
    } else {
      this.drawGlow(
        W * (0.22 + Math.sin(t * 1.7) * 0.06),
        H * 0.44,
        Math.max(W, H) * 0.48,
        "rgba(53, 151, 158, ALPHA)",
        (0.04 + this.energy * 0.085) * scale
      );
      this.drawGlow(
        W * (0.77 + Math.cos(t) * 0.05),
        H * 0.34,
        Math.max(W, H) * 0.4,
        "rgba(119, 151, 99, ALPHA)",
        (0.03 + this.energy * 0.065) * scale
      );
    }
    ctx.globalCompositeOperation = "source-over";

    // Мягкие полосы атмосферной дымки
    for (let i = 0; i < 4; i++) {
      const y = H * (0.68 + i * 0.075);
      const drift = Math.sin(t * (2.2 + i * 0.25) + i) * W * 0.08;
      const g = ctx.createLinearGradient(0, y, W, y);
      const rgb = this.combat ? "238, 172, 152" : "184, 208, 207";
      g.addColorStop(0, `rgba(${rgb}, 0)`);
      g.addColorStop(0.45, `rgba(${rgb}, ${(0.018 + this.energy * 0.028).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(W * 0.5 + drift, y, W * 0.72, H * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.resizeObserver.disconnect();
  }
}


// === src/app.js ===
﻿// OmniBard 2.0 - Главный UI-контроллер пульта мастера НРИ





function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTime(sec) {
  const s = Number.isFinite(sec) ? Math.max(0, Math.floor(sec)) : 0;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

class OmniBardApp {
  constructor(root) {
    this.root = root;
    this.engine = new AudioEngine();
    this.state = loadAppState();
    this.playing = false;
    this.combatActive = false;
    this.preCombatScene = null;
    this.lastMaster = this.state.volumes.master || 0.82;
    this.activeCampaign = "Все";
    this.mobileTab = "center"; // left | center | right
    this.modal = null; // null | { type: "save" | "edit" | "tracks" | "hotkeys" | "sfxCustom", data? }
    this.toastText = "";
    this.toastTimer = null;
    this.visualizer = null;
    this.tickTimer = null;

    this.engine.setErrorListener((msg) => this.showToast(msg));
    this.engine.setScene(this.state.scene);
    this.engine.setVolumes(this.state.volumes);
    this.engine.setTransition(this.state.transition);
  }

  async init() {
    this.renderShell();
    this.bindGlobalEvents();
    await this.restoreCustomMedia();
    this.syncDynamicUI();
    this.tickTimer = setInterval(() => this.updatePlaybackTick(), 350);
  }

  async restoreCustomMedia() {
    // Восстанавливаем загруженные пользовательские треки и SFX из IndexedDB
    for (const meta of this.state.customMeta.music || []) {
      const blob = await loadMediaBlob(`music:${meta.id}`);
      if (blob) {
        this.engine.registerCustomMusic(meta, URL.createObjectURL(blob));
      }
    }
    const sfxMeta = this.state.customMeta.sfx || {};
    for (const padId of Object.keys(sfxMeta)) {
      const blob = await loadMediaBlob(`sfx:${padId}`);
      if (blob) {
        this._pendingCustomSfx = this._pendingCustomSfx || {};
        this._pendingCustomSfx[padId] = blob;
      }
    }
  }

  async hydratePendingSfx() {
    if (!this._pendingCustomSfx) return;
    const entries = Object.entries(this._pendingCustomSfx);
    this._pendingCustomSfx = null;
    for (const [padId, blob] of entries) {
      try {
        await this.engine.loadCustomSfxBlob(padId, blob);
      } catch {
        // ignore decode error
      }
    }
  }

  persist() {
    saveAppState(this.state);
  }

  showToast(text) {
    this.toastText = text;
    const el = this.root.querySelector("#toast-el");
    if (el) {
      el.textContent = text;
      el.classList.add("is-visible");
    }
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastText = "";
      if (el) el.classList.remove("is-visible");
    }, 2800);
  }

  updateScene(patch, { exitCombat = false } = {}) {
    if (exitCombat && this.combatActive) {
      this.combatActive = false;
      this.preCombatScene = null;
    }
    this.state.scene = normalizeScene({ ...this.state.scene, ...patch });
    this.engine.setScene(this.state.scene);
    this.persist();
    this.syncDynamicUI();
  }

  updateVolumes(patch) {
    this.state.volumes = { ...this.state.volumes, ...patch };
    this.engine.setVolumes(this.state.volumes);
    this.persist();
    this.updateMixerValues();
  }

  async togglePlay() {
    if (this.playing) {
      this.engine.pause(0.45);
      this.playing = false;
      this.syncDynamicUI();
      return;
    }
    try {
      await this.engine.start();
      await this.hydratePendingSfx();
      this.playing = true;
      this.syncDynamicUI();
    } catch {
      this.playing = false;
      this.syncDynamicUI();
    }
  }

  fadeStop() {
    if (!this.playing) return;
    this.engine.pause(this.state.transition);
    this.playing = false;
    this.showToast(`Плавная остановка (${this.state.transition.toFixed(1)} с)`);
    this.syncDynamicUI();
  }

  toggleMute() {
    if (this.state.volumes.master > 0) {
      this.lastMaster = this.state.volumes.master;
      this.updateVolumes({ master: 0 });
      this.showToast("Звук выключен");
    } else {
      this.updateVolumes({ master: this.lastMaster || 0.82 });
      this.showToast("Звук включён");
    }
    this.syncHeaderAndTransport();
  }

  toggleCombat() {
    if (!this.combatActive) {
      this.preCombatScene = JSON.parse(JSON.stringify(this.state.scene));
      this.combatActive = true;
      this.state.scene = normalizeScene({
        ...this.state.scene,
        mood: "tense",
        intensity: 3,
        bardEnabled: false,
        musicEnabled: true,
        selectedTrackId: null
      });
      this.engine.setScene(this.state.scene);
      this.showToast("Режим боя! Тревожная локация и боевая музыка");
    } else {
      this.combatActive = false;
      if (this.preCombatScene) {
        this.state.scene = normalizeScene(this.preCombatScene);
        this.preCombatScene = null;
      } else {
        this.state.scene = normalizeScene({ ...this.state.scene, mood: "calm", intensity: 1 });
      }
      this.engine.setScene(this.state.scene);
      this.showToast("Бой окончен - возврат к предыдущей сцене");
    }
    this.persist();
    this.syncDynamicUI();
  }

  setLocation(locId) {
    const loc = getLocation(locId);
    const next = {
      ...this.state.scene,
      location: locId,
      indoor: !loc.outdoor,
      selectedTrackId: null
    };
    // Если ночь и переходим в закрытую локацию с включённым nightAuto - убираем уличных сверчков и сов
    if (this.state.scene.nightAuto && !loc.natureNight) {
      next.effects = this.state.scene.effects.filter((e) => e !== "crickets" && e !== "birds");
      next.nightAuto = false;
    }
    this.updateScene(next);
  }

  setTimeOfDay(tod) {
    if (this.state.scene.timeOfDay === tod) return;
    const loc = getLocation(this.state.scene.location);
    let effects = [...this.state.scene.effects];
    let nightAuto = false;
    const nightPair = ["crickets", "birds"];

    if (tod === "night") {
      if (loc.natureNight) {
        const toAdd = nightPair.filter((x) => !effects.includes(x));
        effects.push(...toAdd);
        nightAuto = toAdd.length > 0 || this.state.scene.nightAuto;
      }
    } else if (this.state.scene.nightAuto) {
      effects = effects.filter((x) => !nightPair.includes(x));
    }

    this.updateScene({ timeOfDay: tod, effects, nightAuto });
  }

  toggleIndoor() {
    const nextIndoor = !this.state.scene.indoor;
    this.updateScene({ indoor: nextIndoor });
    if (this.engine.directMode && nextIndoor) {
      this.showToast("В помещении: погода приглушена (для EQ-фильтра запустите .bat)");
    } else {
      this.showToast(nextIndoor ? "Акустика: в помещении (погода за стенами)" : "Акустика: на открытом воздухе");
    }
  }

  async fireSfx(padId, btnEl = null) {
    try {
      await this.hydratePendingSfx();
      await this.engine.triggerSfx(padId);
      const target = btnEl || this.root.querySelector(`[data-sfx="${padId}"]`);
      if (target) {
        target.classList.remove("is-fired");
        void target.offsetWidth;
        target.classList.add("is-fired");
        setTimeout(() => target.classList.remove("is-fired"), 260);
      }
      if (padId === "hush") {
        this.showToast(this.engine.hushActive ? "Тишина в зале! (повторный клик вернёт звук)" : "Звук сцены восстановлен");
        this.renderSfxPanel();
      }
    } catch {
      this.showToast("Не удалось воспроизвести эффект");
    }
  }

  // Сохранение / обновление / загрузка сцен
  openSaveModal(existingScene = null) {
    this.modal = existingScene
      ? { type: "edit", data: existingScene }
      : { type: "save", data: null };
    this.renderModal();
  }

  saveSceneFromModal(name, campaign, overwriteId = null) {
    const cleanName = name.trim() || formatSceneSubtitle(this.state.scene);
    const cleanCamp = campaign.trim() || "Общие сцены";
    if (overwriteId) {
      this.state.saved = this.state.saved.map((item) =>
        item.id === overwriteId
          ? { ...this.state.scene, id: overwriteId, name: cleanName, campaign: cleanCamp }
          : item
      );
      this.showToast(`Сцена «${cleanName}» обновлена`);
    } else {
      const entry = {
        ...this.state.scene,
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name: cleanName,
        campaign: cleanCamp
      };
      this.state.saved = [entry, ...this.state.saved];
      this.showToast(`Сцена «${cleanName}» сохранена`);
    }
    this.persist();
    this.closeModal();
    this.renderScenesPanel();
  }

  overwriteSceneQuick(id) {
    const item = this.state.saved.find((s) => s.id === id);
    if (!item) return;
    this.state.saved = this.state.saved.map((s) =>
      s.id === id ? { ...this.state.scene, id: s.id, name: s.name, campaign: s.campaign } : s
    );
    this.persist();
    this.showToast(`Текущий микс записан в «${item.name}»`);
    this.renderScenesPanel();
  }

  loadPreset(preset) {
    this.combatActive = preset.intensity >= 3 && preset.mood === "tense";
    this.preCombatScene = null;
    this.updateScene(preset);
    this.showToast(`Загружена сцена «${preset.name}»`);
  }

  deleteSavedScene(id) {
    this.state.saved = this.state.saved.filter((s) => s.id !== id);
    this.persist();
    this.showToast("Сцена удалена");
    this.renderScenesPanel();
  }

  exportPresets() {
    const json = exportSettingsJson(this.state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `omnibard-scenes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast("Сцены и настройки экспортированы в JSON");
  }

  async importPresetsFile(file) {
    try {
      const text = await file.text();
      const parsed = parseImportedJson(text);
      const existingIds = new Set(this.state.saved.map((s) => s.id));
      const merged = [
        ...parsed.saved.filter((s) => !existingIds.has(s.id)),
        ...this.state.saved
      ];
      this.state.saved = merged;
      if (parsed.volumes) this.updateVolumes(parsed.volumes);
      if (parsed.transition) {
        this.state.transition = parsed.transition;
        this.engine.setTransition(parsed.transition);
      }
      this.persist();
      this.renderScenesPanel();
      this.renderMixerPanel();
      this.showToast(`Импортировано сцен: ${parsed.saved.length}`);
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : "Ошибка импорта JSON");
    }
  }

  async handleCustomMusicUpload(files) {
    let added = 0;
    for (const file of files) {
      if (!file.type.startsWith("audio/") && !/\.(mp3|wav|ogg|m4a|flac)$/i.test(file.name)) continue;
      const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const title = file.name.replace(/\.[^.]+$/, "");
      const meta = { id, title, composer: "Свой трек", duration: 180 };
      try {
        await saveMediaBlob(`music:${id}`, file);
      } catch {
        // даже если IDB недоступен, трек отработает в текущей сессии
      }
      this.engine.registerCustomMusic(meta, URL.createObjectURL(file));
      this.state.customMeta.music = [...(this.state.customMeta.music || []), meta];
      added++;
    }
    if (added > 0) {
      this.persist();
      this.showToast(`Добавлено своих треков: ${added}`);
      if (this.modal?.type === "tracks") this.renderModal();
    }
  }

  async removeCustomMusicTrack(id) {
    this.engine.removeCustomMusic(id);
    this.state.customMeta.music = (this.state.customMeta.music || []).filter((m) => m.id !== id);
    await deleteMediaBlob(`music:${id}`);
    if (this.state.scene.selectedTrackId === id) {
      this.updateScene({ selectedTrackId: null });
    }
    this.persist();
    if (this.modal?.type === "tracks") this.renderModal();
    this.showToast("Пользовательский трек удалён");
  }

  async handleCustomSfxUpload(padId, file) {
    try {
      await saveMediaBlob(`sfx:${padId}`, file);
    } catch {
      // session fallback
    }
    try {
      await this.engine.loadCustomSfxBlob(padId, file);
      this.state.customMeta.sfx = {
        ...(this.state.customMeta.sfx || {}),
        [padId]: { name: file.name }
      };
      this.persist();
      this.renderSfxPanel();
      this.showToast(`Свой звук назначен на кнопку (${file.name})`);
    } catch {
      this.showToast("Не удалось декодировать аудиофайл SFX");
    }
  }

  async resetCustomSfx(padId) {
    this.engine.clearCustomSfx(padId);
    const next = { ...(this.state.customMeta.sfx || {}) };
    delete next[padId];
    this.state.customMeta.sfx = next;
    await deleteMediaBlob(`sfx:${padId}`);
    this.persist();
    this.renderSfxPanel();
    this.showToast("Возвращён встроенный звук эффекта");
  }

  closeModal() {
    this.modal = null;
    const host = this.root.querySelector("#modal-host");
    if (host) host.innerHTML = "";
  }

  // Первичный рендер каркаса
  renderShell() {
    const isFull = this.engine.isWebAudioFullMode();
    this.root.innerHTML = `
      <div class="app-shell" id="app-shell">
        <header class="app-header">
          <div class="brand-block">
            <div class="brand-title-wrap">
              <div class="brand-name"><span class="brand-dot"></span>OMNIBARD 2.0</div>
              <span class="brand-sub">Пульт мастера НРИ · музыка, атмосферы и саундборд</span>
            </div>
            <span class="mode-pill ${isFull ? "is-full" : "is-direct"}" title="${isFull ? "Полноценный Web Audio API: EQ-фильтр помещения, анализатор, процедурные слои" : "Локальный режим file://. Для EQ-фильтра и анализатора запускайте через Запустить OmniBard.bat"}">
              ${isFull ? "Web Audio Pro" : "Автономный file://"}
            </span>
          </div>

          <div class="header-actions">
            <button type="button" class="combat-btn" id="hdr-combat-btn" title="Переключить режим боя (горячая клавиша B)">
              ${iconSvg("swords", 16)}
              <span id="hdr-combat-label">В бой!</span>
              <span class="kbd">B</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-indoor-btn" title="Акустика помещения: приглушает дождь и ветер за стенами (I)">
              ${iconSvg("house", 16)}
              <span id="hdr-indoor-label">Снаружи</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-save-btn" title="Сохранить текущую сцену">
              ${iconSvg("save", 16)}
              <span>Сохранить</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-mute-btn" title="Включить/выключить звук (M)">
              ${iconSvg("volume", 17)}
            </button>
            <button type="button" class="icon-btn" id="hdr-hotkeys-btn" title="Горячие клавиши (?)">
              ${iconSvg("keyboard", 17)}
            </button>
          </div>
        </header>

        <nav class="mobile-tabs" id="mobile-tabs">
          <button type="button" class="mobile-tab" data-mtab="left">${iconSvg("bookmark", 15)} Сцены</button>
          <button type="button" class="mobile-tab is-active" data-mtab="center">${iconSvg("sliders", 15)} Микшер</button>
          <button type="button" class="mobile-tab" data-mtab="right">${iconSvg("swords", 15)} SFX и Звук</button>
        </nav>

        <div class="dm-grid">
          <div class="dm-col dm-col-left" data-col="left">
            <section class="scene-stage" id="scene-stage">
              <div class="scene-artwork" id="scene-artwork">
                ${LOCATIONS.map((l) => `<img data-art="${l.id}" src="${l.artwork}" alt="" draggable="false">`).join("")}
              </div>
              <canvas class="atmosphere-canvas" id="stage-canvas"></canvas>
              <div class="night-stage-wash"></div>
              <div class="scene-vignette"></div>

              <div class="stage-top">
                <div class="stage-status">
                  <span class="status-dot" id="stage-dot"></span>
                  <span id="stage-status-text">Сцена готова</span>
                </div>
                <div class="stage-badges" id="stage-badges"></div>
              </div>

              <div class="stage-copy">
                <p class="meta" id="stage-meta"></p>
                <h1 id="stage-title"></h1>
                <p class="desc" id="stage-desc"></p>
              </div>

              <div class="stage-track">
                <div class="stage-track-row">
                  <div class="stage-track-info">
                    <span class="eyebrow" id="track-eyebrow">Текущая композиция</span>
                    <strong id="track-title">...</strong>
                    <small id="track-sub">...</small>
                  </div>
                  <div class="track-mini-actions">
                    <button type="button" class="mini-icon-btn" id="btn-prev-track" title="Предыдущий трек">${iconSvg("prev", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-next-track" title="Следующий трек (N)">${iconSvg("next", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-loop-track" title="Зациклить текущий трек">${iconSvg("repeat", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-open-tracks" title="Выбрать композицию / загрузить свой MP3">${iconSvg("list", 15)}</button>
                  </div>
                </div>
                <div class="progress-row">
                  <div class="track-progress" id="track-progress" title="Кликните для перемотки">
                    <div class="track-progress-fill" id="track-progress-fill" style="width: 0%"></div>
                  </div>
                  <time class="progress-time" id="track-time">0:00 / 0:00</time>
                </div>
              </div>
            </section>

            <section class="panel" id="scenes-panel"></section>
          </div>

          <div class="dm-col dm-col-center is-mobile-active" data-col="center">
            <section class="panel" id="locations-panel"></section>
            <section class="panel" id="music-panel"></section>
            <section class="panel" id="weather-panel"></section>
            <section class="panel" id="env-panel"></section>
          </div>

          <div class="dm-col dm-col-right" data-col="right">
            <section class="panel" id="sfx-panel"></section>
            <section class="panel" id="mixer-panel"></section>
          </div>
        </div>

        <footer class="transport-bar">
          <div class="transport-inner">
            <div class="transport-left">
              <button type="button" class="play-btn" id="tr-play-btn" title="Играть / Пауза (Space)">
                ${iconSvg("play", 20, 2, "currentColor")}
              </button>
              <div class="transport-meta">
                <span id="tr-scene-label">...</span>
                <strong id="tr-track-label">...</strong>
              </div>
            </div>
            <div class="transport-controls">
              <button type="button" class="icon-btn" id="tr-next-btn" title="Следующий трек (N)">
                ${iconSvg("next", 16)}
              </button>
              <button type="button" class="icon-btn" id="tr-fade-btn" title="Плавно остановить (F)">
                ${iconSvg("stop", 15, 2, "currentColor")}
                <span>Фейд-стоп</span>
              </button>
              <div class="master-quick">
                <button type="button" class="mini-icon-btn" id="tr-mute-btn" title="Выключить звук (M)">${iconSvg("volume", 16)}</button>
                <input type="range" class="range" id="tr-master-slider" min="0" max="100" value="${Math.round(this.state.volumes.master * 100)}">
              </div>
            </div>
          </div>
        </footer>

        <div id="modal-host"></div>
        <div class="toast" id="toast-el" role="status" aria-live="polite"></div>
        <input type="file" id="import-json-input" accept=".json,application/json" style="display:none">
        <input type="file" id="custom-sfx-input" accept="audio/*" style="display:none">
        <input type="file" id="custom-music-input" accept="audio/*" multiple style="display:none">
      </div>
    `;

    const canvas = this.root.querySelector("#stage-canvas");
    this.visualizer = new StageVisualizer(canvas, this.engine);

    this.renderLocationsPanel();
    this.renderMusicPanel();
    this.renderWeatherPanel();
    this.renderEnvPanel();
    this.renderScenesPanel();
    this.renderSfxPanel();
    this.renderMixerPanel();
  }

  syncDynamicUI() {
    const shell = this.root.querySelector("#app-shell");
    if (shell) shell.classList.toggle("is-combat", this.combatActive);

    this.syncStageCard();
    this.syncHeaderAndTransport();
    this.renderLocationsPanel();
    this.renderMusicPanel();
    this.renderWeatherPanel();
    this.renderEnvPanel();
    this.updatePlaybackTick();

    if (this.visualizer) {
      this.visualizer.updateState({
        playing: this.playing,
        intensity: this.state.scene.intensity,
        combat: this.combatActive,
        batterySaver: this.state.batterySaver
      });
    }
  }

  syncHeaderAndTransport() {
    const sc = this.state.scene;
    const combatBtn = this.root.querySelector("#hdr-combat-btn");
    const combatLbl = this.root.querySelector("#hdr-combat-label");
    if (combatBtn && combatLbl) {
      combatBtn.classList.toggle("is-active", this.combatActive);
      combatLbl.textContent = this.combatActive ? "Выйти из боя" : "В бой!";
    }

    const indoorBtn = this.root.querySelector("#hdr-indoor-btn");
    const indoorLbl = this.root.querySelector("#hdr-indoor-label");
    if (indoorBtn && indoorLbl) {
      indoorBtn.classList.toggle("is-active", sc.indoor);
      indoorLbl.textContent = sc.indoor ? "В помещении" : "Снаружи";
    }

    const muted = this.state.volumes.master === 0;
    const hdrMute = this.root.querySelector("#hdr-mute-btn");
    const trMute = this.root.querySelector("#tr-mute-btn");
    if (hdrMute) {
      hdrMute.innerHTML = iconSvg(muted ? "mute" : "volume", 17);
      hdrMute.classList.toggle("is-active", muted);
    }
    if (trMute) {
      trMute.innerHTML = iconSvg(muted ? "mute" : "volume", 16);
    }

    const playBtn = this.root.querySelector("#tr-play-btn");
    if (playBtn) {
      playBtn.innerHTML = this.playing
        ? iconSvg("pause", 19, 2, "currentColor")
        : iconSvg("play", 20, 2, "currentColor");
    }

    const fadeBtn = this.root.querySelector("#tr-fade-btn");
    if (fadeBtn) fadeBtn.disabled = !this.playing;

    const trMaster = this.root.querySelector("#tr-master-slider");
    if (trMaster) trMaster.value = String(Math.round(this.state.volumes.master * 100));
  }

  syncStageCard() {
    const sc = this.state.scene;
    const loc = getLocation(sc.location);
    const mood = getMood(sc.mood);
    const stage = this.root.querySelector("#scene-stage");
    if (!stage) return;

    stage.classList.toggle("is-playing", this.playing);
    stage.classList.toggle("is-night", sc.timeOfDay === "night");

    stage.querySelectorAll("[data-art]").forEach((img) => {
      img.classList.toggle("is-active", img.dataset.art === sc.location);
    });

    const activeLayers =
      Number(sc.musicEnabled) +
      Number(sc.bardEnabled) +
      Number(sc.ambienceEnabled) +
      sc.weather.length +
      sc.effects.length;

    const statusText = this.root.querySelector("#stage-status-text");
    if (statusText) {
      statusText.textContent = this.playing
        ? activeLayers > 0
          ? "Звучит сейчас"
          : "Тишина · слои выкл."
        : "Сцена готова";
    }

    const badges = this.root.querySelector("#stage-badges");
    if (badges) {
      const list = [];
      if (this.combatActive) list.push(`<span class="stage-badge is-combat">БОЙ</span>`);
      if (sc.indoor) list.push(`<span class="stage-badge">В помещении</span>`);
      if (sc.timeOfDay === "night") list.push(`<span class="stage-badge">Ночь</span>`);
      badges.innerHTML = list.join("");
    }

    const meta = this.root.querySelector("#stage-meta");
    const title = this.root.querySelector("#stage-title");
    const desc = this.root.querySelector("#stage-desc");
    if (meta) meta.textContent = `${mood.title} · ${INTENSITIES[sc.intensity].title} · ${sc.timeOfDay === "night" ? "Ночь" : "День"}`;
    if (title) title.textContent = loc.title;
    if (desc) desc.textContent = loc.description;

    const loopBtn = this.root.querySelector("#btn-loop-track");
    if (loopBtn) loopBtn.classList.toggle("is-active", sc.loopTrack);
  }

  updatePlaybackTick() {
    const snap = this.engine.getSnapshot();
    const sc = this.state.scene;
    const track = sc.bardEnabled ? snap.bardTrack : snap.track;
    const cur = sc.bardEnabled ? snap.bardCurrentTime : snap.currentTime;
    const dur = sc.bardEnabled ? snap.bardDuration : snap.duration;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    const eyebrow = this.root.querySelector("#track-eyebrow");
    const title = this.root.querySelector("#track-title");
    const sub = this.root.querySelector("#track-sub");
    const fill = this.root.querySelector("#track-progress-fill");
    const time = this.root.querySelector("#track-time");

    if (eyebrow) {
      eyebrow.textContent = sc.bardEnabled
        ? snap.bardBuffering ? "Загружаем песню..." : "Сейчас поёт бард"
        : sc.musicEnabled
          ? snap.buffering ? "Загружаем запись..." : sc.selectedTrackId ? "Выбрано вручную" : "Автоплейлист сцены"
          : "Музыкальная дорожка";
    }
    if (title) title.textContent = sc.musicEnabled || sc.bardEnabled ? track.title : "Музыка выключена";
    if (sub) {
      sub.textContent = sc.bardEnabled
        ? `${track.composer} · песня со словами`
        : sc.musicEnabled
          ? `${track.composer} · ${INTENSITIES[sc.intensity].title}${sc.loopTrack ? " · повтор" : " · автосмена"}`
          : "Остальные слои работают отдельно";
    }
    if (fill) fill.style.width = `${sc.musicEnabled || sc.bardEnabled ? pct : 0}%`;
    if (time) time.textContent = sc.musicEnabled || sc.bardEnabled ? `${formatTime(cur)} / ${formatTime(dur)}` : "--:--";

    const trScene = this.root.querySelector("#tr-scene-label");
    const trTrack = this.root.querySelector("#tr-track-label");
    if (trScene) {
      trScene.textContent = this.combatActive
        ? `БОЙ · ${getLocation(sc.location).shortTitle}`
        : this.playing
          ? `Живое звучание · ${formatSceneSubtitle(sc)}`
          : formatSceneSubtitle(sc);
    }
    if (trTrack) {
      trTrack.textContent = sc.bardEnabled
        ? `${snap.bardTrack.title} - ${snap.bardTrack.composer}`
        : sc.musicEnabled
          ? `${snap.track.title} - ${snap.track.composer}`
          : sc.ambienceEnabled || sc.weather.length > 0 || sc.effects.length > 0
            ? "Атмосферные слои без музыки"
            : "Все дорожки выключены";
    }
  }

  renderLocationsPanel() {
    const el = this.root.querySelector("#locations-panel");
    if (!el) return;
    const sc = this.state.scene;
    const loc = getLocation(sc.location);
    const locVol = Math.round((sc.trackVolumes[`location:${sc.location}`] ?? 1) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("compass", 16)} Локация и среда</h2>
        <span class="sub">${LOCATIONS.length} сцен · тревожный вариант отмечен точкой</span>
      </div>

      <div class="location-grid">
        ${LOCATIONS.map((item) => `
          <button type="button" class="loc-btn ${sc.location === item.id ? "is-selected" : ""}" data-loc="${item.id}" title="${escapeHtml(item.description)}">
            ${item.hasTense ? `<span class="loc-dot" title="Есть отдельный тревожный эмбиент без разговоров"></span>` : ""}
            ${iconSvg(item.icon, 18)}
            <span>${escapeHtml(item.shortTitle)}</span>
          </button>
        `).join("")}
      </div>

      <div class="main-layer-row ${sc.ambienceEnabled ? "is-active" : ""}" style="margin-top: 12px;">
        <button type="button" class="main-layer-toggle" data-toggle="ambience">
          ${iconSvg(loc.icon, 18)}
          <div class="main-layer-copy">
            <strong>Фон локации: ${escapeHtml(loc.shortTitle)}</strong>
            <small>${escapeHtml(loc.ambienceTitle)}</small>
          </div>
        </button>
        <div class="inline-vol" title="Индивидуальная громкость локации">
          <input type="range" class="range mini" data-track-vol="location:${sc.location}" min="0" max="100" value="${locVol}">
          <span>${locVol}%</span>
        </div>
      </div>

      <div class="env-toggles-row">
        <div class="seg-group">
          <span class="seg-label"><span>Время суток</span><span>${loc.natureNight ? "авто: сверчки/совы" : "закрытая сцена"}</span></span>
          <div class="seg-control">
            <button type="button" class="seg-btn ${sc.timeOfDay === "day" ? "is-selected" : ""}" data-tod="day">${iconSvg("sun", 15)} День</button>
            <button type="button" class="seg-btn ${sc.timeOfDay === "night" ? "is-selected" : ""}" data-tod="night">${iconSvg("moon", 15)} Ночь</button>
          </div>
        </div>
        <div class="seg-group">
          <span class="seg-label"><span>Акустика погоды</span><span>${sc.indoor ? "EQ-фильтр 580 Гц" : "открыто"}</span></span>
          <div class="seg-control">
            <button type="button" class="seg-btn ${!sc.indoor ? "is-selected" : ""}" data-indoor="false">${iconSvg("trees", 15)} Снаружи</button>
            <button type="button" class="seg-btn ${sc.indoor ? "is-selected" : ""}" data-indoor="true">${iconSvg("house", 15)} В помещении</button>
          </div>
        </div>
      </div>
    `;
  }

  renderMusicPanel() {
    const el = this.root.querySelector("#music-panel");
    if (!el) return;
    const sc = this.state.scene;
    const snap = this.engine.getSnapshot();
    const mKey = `music:${snap.track.id}`;
    const bKey = `bard:${snap.bardTrack.id}`;
    const mVol = Math.round((sc.trackVolumes[mKey] ?? 1) * 100);
    const bVol = Math.round((sc.trackVolumes[bKey] ?? 1) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("music", 16)} Музыка, бард и накал</h2>
        <button type="button" class="sfx-upload-btn" data-action="open-tracks">${iconSvg("list", 13)} Каталог / свой MP3</button>
      </div>

      <div class="main-layer-row ${sc.musicEnabled ? "is-active" : ""}">
        <button type="button" class="main-layer-toggle" data-toggle="music">
          ${iconSvg("music", 18)}
          <div class="main-layer-copy">
            <strong>Музыка · ${sc.musicEnabled ? "Вкл." : "Выкл."}</strong>
            <small>${escapeHtml(snap.track.title)} · ${escapeHtml(snap.track.composer)}</small>
          </div>
        </button>
        <div class="inline-vol" title="Громкость текущей композиции">
          <input type="range" class="range mini" data-track-vol="${mKey}" min="0" max="100" value="${mVol}">
          <span>${mVol}%</span>
        </div>
      </div>

      <div class="main-layer-row ${sc.bardEnabled ? "is-active" : ""}">
        <button type="button" class="main-layer-toggle" data-toggle="bard">
          ${iconSvg("guitar", 18)}
          <div class="main-layer-copy">
            <strong>Бард · ${sc.bardEnabled ? "Поёт" : "Выкл."}</strong>
            <small>${escapeHtml(snap.bardTrack.title)} · ${sc.bardStyle === "lute" ? "спокойная лютня и баллады" : "5 весёлых кабацких песен"}</small>
          </div>
        </button>
        <div class="bard-style-pills" title="Стиль барда">
          <button type="button" class="mini-pill ${sc.bardStyle !== "lute" ? "is-selected" : ""}" data-bard-style="tavern">Кабак</button>
          <button type="button" class="mini-pill ${sc.bardStyle === "lute" ? "is-selected" : ""}" data-bard-style="lute">Лютня</button>
        </div>
        <div class="inline-vol" title="Громкость песни барда">
          <input type="range" class="range mini" data-track-vol="${bKey}" min="0" max="100" value="${bVol}">
          <span>${bVol}%</span>
        </div>
      </div>

      <div class="seg-label" style="margin: 10px 0 6px;"><span>Настроение музыки</span><span>${escapeHtml(getMood(sc.mood).description)}</span></div>
      <div class="pill-grid-5">
        ${MOODS.map((m) => `
          <button type="button" class="pill-btn ${sc.mood === m.id ? "is-selected" : ""}" data-mood="${m.id}">
            ${escapeHtml(m.shortTitle)}
          </button>
        `).join("")}
      </div>

      <div class="seg-label" style="margin: 10px 0 6px;"><span>Уровень напряжения</span><span>${escapeHtml(INTENSITIES[sc.intensity].detail)}</span></div>
      <div class="pill-grid-4">
        ${INTENSITIES.map((it) => `
          <button type="button" class="pill-btn ${it.level === 3 ? "is-combat-slot" : ""} ${sc.intensity === it.level ? "is-selected" : ""}" data-intensity="${it.level}">
            <span>${escapeHtml(it.title)}</span>
            <small>${it.level + 1}</small>
          </button>
        `).join("")}
      </div>

      ${sc.mood === "tense" ? `<div class="note-box">Тревога: в деревне, городе, таверне и лавке убраны смех и разговоры; на рынке звучит сборка прилавков.</div>` : ""}
    `;
  }

  renderWeatherPanel() {
    const el = this.root.querySelector("#weather-panel");
    if (!el) return;
    const sc = this.state.scene;

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("rain", 16)} Погода</h2>
        <span class="sub">Сочетайте слои · ползунок прямо на активной плитке</span>
      </div>
      <div class="tiles-grid">
        <div class="sound-tile ${sc.weather.length === 0 ? "is-active" : ""}">
          <button type="button" class="sound-tile-btn" data-weather-clear="1">
            ${iconSvg("mute", 16)}
            <span class="title">Без погоды</span>
          </button>
        </div>
        ${WEATHER_LAYERS.map((w) => {
          const active = sc.weather.includes(w.id);
          const vol = Math.round((sc.trackVolumes[`weather:${w.id}`] ?? 1) * 100);
          return `
            <div class="sound-tile ${active ? "is-active" : ""}" title="${escapeHtml(w.description)}">
              <button type="button" class="sound-tile-btn" data-weather="${w.id}">
                ${iconSvg(w.icon, 16)}
                <span class="title">${escapeHtml(w.title)}</span>
                ${w.procedural ? `<span class="tile-badge-proc">DSP</span>` : ""}
              </button>
              ${active ? `
                <div class="tile-slider-wrap">
                  <input type="range" class="range mini" data-track-vol="weather:${w.id}" min="0" max="100" value="${vol}">
                  <span>${vol}</span>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderEnvPanel() {
    const el = this.root.querySelector("#env-panel");
    if (!el) return;
    const sc = this.state.scene;

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("flame", 16)} Окружение</h2>
        <span class="sub">${ENV_LAYERS.length} независимых слоёв</span>
      </div>
      <div class="tiles-grid">
        <div class="sound-tile ${sc.effects.length === 0 ? "is-active" : ""}">
          <button type="button" class="sound-tile-btn" data-env-clear="1">
            ${iconSvg("mute", 16)}
            <span class="title">Всё выкл.</span>
          </button>
        </div>
        ${ENV_LAYERS.map((e) => {
          const active = sc.effects.includes(e.id);
          const vol = Math.round((sc.trackVolumes[`effect:${e.id}`] ?? 1) * 100);
          return `
            <div class="sound-tile ${active ? "is-active" : ""}" title="${escapeHtml(e.description)}">
              <button type="button" class="sound-tile-btn" data-env="${e.id}">
                ${iconSvg(e.icon, 16)}
                <span class="title">${escapeHtml(e.title)}</span>
                ${e.procedural ? `<span class="tile-badge-proc">DSP</span>` : ""}
              </button>
              ${active ? `
                <div class="tile-slider-wrap">
                  <input type="range" class="range mini" data-track-vol="effect:${e.id}" min="0" max="100" value="${vol}">
                  <span>${vol}</span>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderSfxPanel() {
    const el = this.root.querySelector("#sfx-panel");
    if (!el) return;
    const customSfx = this.state.customMeta.sfx || {};
    const sfxVol = Math.round((this.state.volumes.sfx ?? 0.78) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("swords", 16)} Саундборд (One-Shot SFX)</h2>
        <span class="sub">Клавиши 1-9 · ПКМ = свой MP3</span>
      </div>

      <div class="mixer-row" style="margin-bottom: 12px;">
        <label for="sfx-bus-vol">${iconSvg("volume", 14)} Эффекты</label>
        <input type="range" id="sfx-bus-vol" class="range" data-bus-vol="sfx" min="0" max="100" value="${sfxVol}">
        <output data-bus-out="sfx">${sfxVol}</output>
      </div>

      ${SFX_CATEGORIES.map((cat) => {
        const pads = SFX_PADS.filter((p) => p.category === cat.id);
        return `
          <div class="sfx-category">
            <div class="sfx-cat-title">${escapeHtml(cat.title)}</div>
            <div class="sfx-grid">
              ${pads.map((p) => {
                const isCustom = !!customSfx[p.id];
                const isHushOn = p.id === "hush" && this.engine.hushActive;
                return `
                  <button
                    type="button"
                    class="sfx-pad ${p.id === "hush" ? "is-hush" : ""} ${isHushOn ? "is-active" : ""}"
                    data-sfx="${p.id}"
                    title="${escapeHtml(p.desc)}${isCustom ? ` (свой файл: ${customSfx[p.id].name})` : ""} - ПКМ: назначить свой файл"
                  >
                    <span class="sfx-icon">${iconSvg(p.icon, 16)}</span>
                    <span class="sfx-name">${escapeHtml(p.title)}</span>
                    ${isCustom ? `<span class="sfx-custom-dot" title="Назначен свой аудиофайл"></span>` : ""}
                    ${p.hotkey ? `<span class="kbd">${p.hotkey}</span>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  renderScenesPanel() {
    const el = this.root.querySelector("#scenes-panel");
    if (!el) return;

    const allSaved = this.state.saved;
    const campaigns = ["Все", ...new Set(allSaved.map((s) => s.campaign || "Общие сцены")), "Заготовки"];
    if (!campaigns.includes(this.activeCampaign)) this.activeCampaign = "Все";

    const visibleSaved =
      this.activeCampaign === "Заготовки"
        ? []
        : this.activeCampaign === "Все"
          ? allSaved
          : allSaved.filter((s) => (s.campaign || "Общие сцены") === this.activeCampaign);

    const showBuiltins = this.activeCampaign === "Все" || this.activeCampaign === "Заготовки";

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("bookmark", 16)} Сцены и кампании</h2>
        <div style="display:flex; gap:4px;">
          <button type="button" class="mini-icon-btn" data-action="save-scene" title="Сохранить текущую сцену">${iconSvg("plus", 15)}</button>
          <button type="button" class="mini-icon-btn" data-action="export-json" title="Экспорт сцен в JSON">${iconSvg("download", 15)}</button>
          <button type="button" class="mini-icon-btn" data-action="import-json" title="Импорт сцен из JSON">${iconSvg("upload", 15)}</button>
        </div>
      </div>

      <div class="campaign-tabs">
        ${campaigns.map((c) => `
          <button type="button" class="campaign-chip ${this.activeCampaign === c ? "is-active" : ""}" data-campaign="${escapeHtml(c)}">
            ${escapeHtml(c)}
          </button>
        `).join("")}
      </div>

      <div class="scenes-list">
        ${visibleSaved.map((p, idx) => {
          const loc = getLocation(p.location);
          const shiftKey = idx < 9 ? `⇧${idx + 1}` : "";
          return `
            <div class="scene-card">
              <button type="button" class="scene-card-main" data-load-saved="${escapeHtml(p.id)}">
                ${iconSvg(loc.icon, 17)}
                <div class="scene-card-copy">
                  <strong>${escapeHtml(p.name)}</strong>
                  <small>${escapeHtml(p.campaign || "Общие")} · ${escapeHtml(loc.shortTitle)} · ${escapeHtml(getMood(p.mood).shortTitle)} · ${p.timeOfDay === "night" ? "Ночь" : "День"}</small>
                </div>
                ${shiftKey ? `<span class="kbd" title="Shift+${idx + 1}">${shiftKey}</span>` : ""}
              </button>
              <div class="scene-card-actions">
                <button type="button" class="mini-icon-btn" data-overwrite-saved="${escapeHtml(p.id)}" title="Перезаписать текущим миксом">${iconSvg("save", 14)}</button>
                <button type="button" class="mini-icon-btn" data-edit-saved="${escapeHtml(p.id)}" title="Переименовать / кампания">${iconSvg("edit", 14)}</button>
                <button type="button" class="mini-icon-btn" data-delete-saved="${escapeHtml(p.id)}" title="Удалить сцену">${iconSvg("trash", 14)}</button>
              </div>
            </div>
          `;
        }).join("")}

        ${showBuiltins ? BUILTIN_PRESETS.map((p) => {
          const loc = getLocation(p.location);
          return `
            <div class="scene-card">
              <button type="button" class="scene-card-main" data-load-builtin="${p.id}">
                ${iconSvg(loc.icon, 17)}
                <div class="scene-card-copy">
                  <strong>${escapeHtml(p.name)}</strong>
                  <small>Заготовка · ${escapeHtml(loc.shortTitle)} · ${escapeHtml(getMood(p.mood).shortTitle)}${p.indoor ? " · В помещении" : ""}</small>
                </div>
              </button>
            </div>
          `;
        }).join("") : ""}
      </div>
    `;
  }

  renderMixerPanel() {
    const el = this.root.querySelector("#mixer-panel");
    if (!el) return;
    const v = this.state.volumes;
    const buses = [
      { id: "master", label: "Мастер", icon: "volume" },
      { id: "music", label: "Музыка", icon: "music" },
      { id: "bard", label: "Бард", icon: "guitar" },
      { id: "ambience", label: "Локация", icon: "compass" },
      { id: "weather", label: "Погода", icon: "rain" },
      { id: "effects", label: "Окружение", icon: "flame" }
    ];

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("sliders", 16)} Общий микшер</h2>
        <button type="button" class="mini-icon-btn" data-action="reset-volumes" title="Сбросить громкости по умолчанию">${iconSvg("reset", 15)}</button>
      </div>

      ${buses.map((b) => {
        const val = Math.round((v[b.id] ?? 0.5) * 100);
        return `
          <div class="mixer-row">
            <label for="bus-${b.id}">${iconSvg(b.icon, 14)} ${b.label}</label>
            <input type="range" id="bus-${b.id}" class="range" data-bus-vol="${b.id}" min="0" max="100" value="${val}">
            <output data-bus-out="${b.id}">${val}</output>
          </div>
        `;
      }).join("")}

      <div class="mixer-row" style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line-soft);">
        <label for="transition-slider">${iconSvg("sliders", 14)} Кроссфейд</label>
        <input type="range" id="transition-slider" class="range" min="0.4" max="4" step="0.2" value="${this.state.transition}">
        <output id="transition-out">${this.state.transition.toFixed(1)}с</output>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; margin-top: 10px;">
        <span style="font-size:12px; color:var(--paper-300);">Экономия заряда (без анимации)</span>
        <button type="button" class="icon-btn ${this.state.batterySaver ? "is-active" : ""}" style="height:28px; padding:0 10px; font-size:11.5px;" data-action="toggle-battery">
          ${this.state.batterySaver ? "Вкл." : "Выкл."}
        </button>
      </div>

      <div class="license-links">
        <a href="licenses/music.txt" target="_blank" rel="noreferrer">Музыка (CC BY 4.0)</a>
        <a href="licenses/bard.txt" target="_blank" rel="noreferrer">Бард (CC BY-NC-SA 2.5)</a>
        <a href="licenses/ambience.txt" target="_blank" rel="noreferrer">Атмосферы (CC0 / CC BY)</a>
        <a href="licenses/sfx.txt" target="_blank" rel="noreferrer">Саундборд (CC0)</a>
      </div>
    `;
  }

  updateMixerValues() {
    for (const [k, val] of Object.entries(this.state.volumes)) {
      const pct = Math.round(val * 100);
      const inp = this.root.querySelector(`[data-bus-vol="${k}"]`);
      const out = this.root.querySelector(`[data-bus-out="${k}"]`);
      if (inp && document.activeElement !== inp) inp.value = String(pct);
      if (out) out.textContent = String(pct);
    }
    const trMaster = this.root.querySelector("#tr-master-slider");
    if (trMaster && document.activeElement !== trMaster) {
      trMaster.value = String(Math.round(this.state.volumes.master * 100));
    }
  }

  renderModal() {
    const host = this.root.querySelector("#modal-host");
    if (!host || !this.modal) return;

    if (this.modal.type === "save" || this.modal.type === "edit") {
      const existing = this.modal.data;
      const defaultName = existing ? existing.name : formatSceneSubtitle(this.state.scene);
      const defaultCamp = existing ? existing.campaign || "Общие сцены" : this.activeCampaign !== "Все" && this.activeCampaign !== "Заготовки" ? this.activeCampaign : "Моя кампания";
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>${existing ? "Редактировать сцену" : "Сохранить текущую сцену"}</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <form id="save-scene-form">
              <label class="field-label" for="m-scene-name">Название сцены</label>
              <input id="m-scene-name" class="text-input" maxlength="60" value="${escapeHtml(defaultName)}" required autofocus>
              <label class="field-label" for="m-scene-camp">Кампания / группа</label>
              <input id="m-scene-camp" class="text-input" maxlength="40" value="${escapeHtml(defaultCamp)}" placeholder="Например: Тень Странного Волшебника">
              <div class="modal-actions">
                <button type="button" class="btn-secondary" data-close-modal="1">Отмена</button>
                <button type="submit" class="btn-primary">${iconSvg("save", 15)} ${existing ? "Обновить" : "Сохранить"}</button>
              </div>
            </form>
          </div>
        </div>
      `;
      const form = host.querySelector("#save-scene-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = host.querySelector("#m-scene-name").value;
        const camp = host.querySelector("#m-scene-camp").value;
        this.saveSceneFromModal(name, camp, existing ? existing.id : null);
      });
      return;
    }

    if (this.modal.type === "tracks") {
      const tracks = Object.values(this.engine.getAllMusicTracks());
      const current = this.engine.getSelectedMusicTrack();
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Выбор композиции и свои треки</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="btn-primary" data-action="upload-music">${iconSvg("upload", 15)} Загрузить свой MP3 / WAV</button>
              <button type="button" class="btn-secondary" data-action="auto-track">Автоподбор локации</button>
            </div>
            <div class="track-picker-list">
              ${tracks.map((t) => `
                <div class="track-picker-item ${current.id === t.id ? "is-selected" : ""}">
                  <button type="button" style="flex:1; text-align:left;" data-pick-track="${escapeHtml(t.id)}">
                    <strong style="display:block; font-size:13px;">${escapeHtml(t.title)}</strong>
                    <small style="color:var(--paper-500); font-size:11px;">${escapeHtml(t.composer)} · ${formatTime(t.duration)}${t.combat ? " · бой" : ""}</small>
                  </button>
                  ${t.custom ? `<button type="button" class="mini-icon-btn" data-del-custom-music="${escapeHtml(t.id)}" title="Удалить">${iconSvg("trash", 14)}</button>` : ""}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === "sfxCustom") {
      const pad = SFX_PADS.find((p) => p.id === this.modal.data);
      const custom = (this.state.customMeta.sfx || {})[pad.id];
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Звук кнопки «${escapeHtml(pad.title)}»</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <p style="font-size:13px; color:var(--paper-300); margin-top:0;">
              ${custom ? `Сейчас назначен пользовательский файл: <strong>${escapeHtml(custom.name)}</strong>` : "Сейчас используется встроенный процедурный звук Web Audio."}
            </p>
            <div class="modal-actions" style="justify-content:space-between;">
              ${custom ? `<button type="button" class="btn-secondary" data-reset-sfx="${pad.id}">${iconSvg("reset", 14)} Вернуть встроенный</button>` : `<span></span>`}
              <button type="button" class="btn-primary" data-pick-sfx-file="${pad.id}">${iconSvg("upload", 15)} Выбрать MP3 / WAV</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === "hotkeys") {
      const keys = [
        ["Space", "Играть / Пауза"],
        ["B", "В бой! / Выйти из боя"],
        ["M", "Выключить / вернуть звук"],
        ["F", "Плавный стоп (фейд-аут)"],
        ["N", "Следующий трек"],
        ["I", "В помещении / Снаружи"],
        ["D", "День / Ночь"],
        ["1 - 9", "Разовые SFX-эффекты"],
        ["Shift + 1..9", "Сохранённые сцены"],
        ["?", "Эта справка"]
      ];
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Горячие клавиши пульта</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <div class="hotkey-list">
              ${keys.map(([k, desc]) => `
                <div class="hotkey-item">
                  <span>${escapeHtml(desc)}</span>
                  <span class="kbd">${escapeHtml(k)}</span>
                </div>
              `).join("")}
            </div>
            <div class="modal-actions">
              <button type="button" class="btn-primary" data-close-modal="1">Понятно</button>
            </div>
          </div>
        </div>
      `;
    }
  }

  bindGlobalEvents() {
    // Клики (делегирование)
    this.root.addEventListener("click", (e) => {
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        this.closeModal();
        return;
      }
      const target = e.target.closest("button, [data-close-modal], #track-progress");
      if (!target) return;

      if (target.id === "track-progress") {
        const rect = target.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
        this.engine.seekCurrentTrack(ratio);
        this.updatePlaybackTick();
        return;
      }

      if (target.dataset.closeModal) {
        this.closeModal();
        return;
      }

      if (target.id === "tr-play-btn") return this.togglePlay();
      if (target.id === "tr-fade-btn") return this.fadeStop();
      if (target.id === "tr-next-btn" || target.id === "btn-next-track") {
        this.engine.nextTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (target.id === "btn-prev-track") {
        this.engine.prevTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (target.id === "btn-loop-track") {
        this.updateScene({ loopTrack: !this.state.scene.loopTrack });
        this.showToast(this.state.scene.loopTrack ? "Повтор одного трека включён" : "Включена автосмена треков");
        return;
      }
      if (target.id === "btn-open-tracks" || target.dataset.action === "open-tracks") {
        this.modal = { type: "tracks" };
        this.renderModal();
        return;
      }
      if (target.id === "hdr-combat-btn") return this.toggleCombat();
      if (target.id === "hdr-indoor-btn") return this.toggleIndoor();
      if (target.id === "hdr-mute-btn" || target.id === "tr-mute-btn") return this.toggleMute();
      if (target.id === "hdr-save-btn" || target.dataset.action === "save-scene") return this.openSaveModal(null);
      if (target.id === "hdr-hotkeys-btn") {
        this.modal = { type: "hotkeys" };
        this.renderModal();
        return;
      }

      if (target.dataset.mtab) {
        this.mobileTab = target.dataset.mtab;
        this.root.querySelectorAll(".mobile-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.mtab === this.mobileTab));
        this.root.querySelectorAll(".dm-col").forEach((c) => c.classList.toggle("is-mobile-active", c.dataset.col === this.mobileTab));
        return;
      }

      if (target.dataset.loc) return this.setLocation(target.dataset.loc);
      if (target.dataset.tod) return this.setTimeOfDay(target.dataset.tod);
      if (target.dataset.indoor) {
        const val = target.dataset.indoor === "true";
        if (this.state.scene.indoor !== val) this.toggleIndoor();
        return;
      }
      if (target.dataset.mood) {
        this.updateScene({ mood: target.dataset.mood, selectedTrackId: null }, { exitCombat: target.dataset.mood !== "tense" });
        return;
      }
      if (target.dataset.intensity !== undefined) {
        const lvl = Number(target.dataset.intensity);
        this.updateScene({ intensity: lvl, selectedTrackId: null }, { exitCombat: lvl < 3 });
        return;
      }

      if (target.dataset.toggle === "music") {
        this.updateScene({ musicEnabled: !this.state.scene.musicEnabled, bardEnabled: false });
        return;
      }
      if (target.dataset.toggle === "bard") {
        const next = !this.state.scene.bardEnabled;
        this.updateScene({ bardEnabled: next, musicEnabled: !next });
        return;
      }
      if (target.dataset.bardStyle) {
        this.updateScene({ bardStyle: target.dataset.bardStyle, bardEnabled: true, musicEnabled: false });
        this.showToast(target.dataset.bardStyle === "lute" ? "Бард: спокойная лютня и флейта" : "Бард: весёлые песни таверны");
        return;
      }
      if (target.dataset.toggle === "ambience") {
        this.updateScene({ ambienceEnabled: !this.state.scene.ambienceEnabled });
        return;
      }

      if (target.dataset.weatherClear) {
        this.updateScene({ weather: [] });
        return;
      }
      if (target.dataset.weather) {
        const id = target.dataset.weather;
        const has = this.state.scene.weather.includes(id);
        this.updateScene({ weather: has ? this.state.scene.weather.filter((x) => x !== id) : [...this.state.scene.weather, id] });
        return;
      }

      if (target.dataset.envClear) {
        this.updateScene({ effects: [], nightAuto: false });
        return;
      }
      if (target.dataset.env) {
        const id = target.dataset.env;
        const has = this.state.scene.effects.includes(id);
        this.updateScene({
          nightAuto: id === "crickets" || id === "birds" ? false : this.state.scene.nightAuto,
          effects: has ? this.state.scene.effects.filter((x) => x !== id) : [...this.state.scene.effects, id]
        });
        return;
      }

      if (target.dataset.sfx) {
        this.fireSfx(target.dataset.sfx, target);
        return;
      }

      if (target.dataset.campaign) {
        this.activeCampaign = target.dataset.campaign;
        this.renderScenesPanel();
        return;
      }

      if (target.dataset.loadSaved) {
        const found = this.state.saved.find((s) => s.id === target.dataset.loadSaved);
        if (found) this.loadPreset(found);
        return;
      }
      if (target.dataset.loadBuiltin) {
        const found = BUILTIN_PRESETS.find((s) => s.id === target.dataset.loadBuiltin);
        if (found) this.loadPreset(found);
        return;
      }
      if (target.dataset.overwriteSaved) {
        this.overwriteSceneQuick(target.dataset.overwriteSaved);
        return;
      }
      if (target.dataset.editSaved) {
        const found = this.state.saved.find((s) => s.id === target.dataset.editSaved);
        if (found) this.openSaveModal(found);
        return;
      }
      if (target.dataset.deleteSaved) {
        this.deleteSavedScene(target.dataset.deleteSaved);
        return;
      }

      if (target.dataset.action === "export-json") return this.exportPresets();
      if (target.dataset.action === "import-json") {
        this.root.querySelector("#import-json-input").click();
        return;
      }
      if (target.dataset.action === "reset-volumes") {
        this.updateVolumes({ ...DEFAULT_VOLUMES });
        this.state.transition = 1.6;
        this.engine.setTransition(1.6);
        this.persist();
        this.renderMixerPanel();
        this.showToast("Громкости сброшены");
        return;
      }
      if (target.dataset.action === "toggle-battery") {
        this.state.batterySaver = !this.state.batterySaver;
        this.persist();
        this.renderMixerPanel();
        this.syncDynamicUI();
        return;
      }
      if (target.dataset.action === "upload-music") {
        this.root.querySelector("#custom-music-input").click();
        return;
      }
      if (target.dataset.action === "auto-track") {
        this.updateScene({ selectedTrackId: null, musicEnabled: true, bardEnabled: false });
        this.closeModal();
        this.showToast("Включён автоподбор композиций локации");
        return;
      }
      if (target.dataset.pickTrack) {
        this.updateScene({ selectedTrackId: target.dataset.pickTrack, musicEnabled: true, bardEnabled: false });
        this.engine.selectManualTrack(target.dataset.pickTrack);
        this.closeModal();
        this.showToast("Композиция выбрана");
        return;
      }
      if (target.dataset.delCustomMusic) {
        this.removeCustomMusicTrack(target.dataset.delCustomMusic);
        return;
      }
      if (target.dataset.pickSfxFile) {
        this._pendingSfxTargetPad = target.dataset.pickSfxFile;
        this.root.querySelector("#custom-sfx-input").click();
        return;
      }
      if (target.dataset.resetSfx) {
        this.resetCustomSfx(target.dataset.resetSfx);
        this.closeModal();
        return;
      }
    });

    // ПКМ по кнопке SFX открывает назначение своего MP3/WAV
    this.root.addEventListener("contextmenu", (e) => {
      const padBtn = e.target.closest("[data-sfx]");
      if (!padBtn) return;
      e.preventDefault();
      this.modal = { type: "sfxCustom", data: padBtn.dataset.sfx };
      this.renderModal();
    });

    // Ползунки громкости (live input)
    this.root.addEventListener("input", (e) => {
      const inp = e.target;
      if (inp.dataset.busVol) {
        const key = inp.dataset.busVol;
        const val = Number(inp.value) / 100;
        this.updateVolumes({ [key]: val });
        if (key === "master") this.syncHeaderAndTransport();
        return;
      }
      if (inp.id === "tr-master-slider") {
        this.updateVolumes({ master: Number(inp.value) / 100 });
        this.syncHeaderAndTransport();
        return;
      }
      if (inp.id === "transition-slider") {
        const sec = Number(inp.value);
        this.state.transition = sec;
        this.engine.setTransition(sec);
        this.persist();
        const out = this.root.querySelector("#transition-out");
        if (out) out.textContent = `${sec.toFixed(1)}с`;
        return;
      }
      if (inp.dataset.trackVol) {
        const key = inp.dataset.trackVol;
        const val = Number(inp.value) / 100;
        const nextVols = { ...this.state.scene.trackVolumes, [key]: val };
        this.state.scene.trackVolumes = nextVols;
        this.engine.scene.trackVolumes = { ...nextVols };
        this.engine.applyPairTrims();
        this.persist();
        const label = inp.nextElementSibling;
        if (label) label.textContent = inp.classList.contains("mini") && label.textContent.endsWith("%") ? `${inp.value}%` : `${inp.value}`;
      }
    });

    // Файловые загрузчики + Drag-and-Drop аудиофайлов прямо в окно
    this.root.querySelector("#import-json-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) this.importPresetsFile(file);
      e.target.value = "";
    });

    const shell = this.root.querySelector("#app-shell");
    window.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (shell) shell.classList.add("is-dragover");
    });
    window.addEventListener("dragleave", (e) => {
      if (e.relatedTarget === null && shell) shell.classList.remove("is-dragover");
    });
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      if (shell) shell.classList.remove("is-dragover");
      const files = Array.from(e.dataTransfer?.files || []);
      if (!files.length) return;
      const sfxPad = e.target.closest?.("[data-sfx]");
      if (sfxPad && files[0]) {
        this.handleCustomSfxUpload(sfxPad.dataset.sfx, files[0]);
      } else {
        this.handleCustomMusicUpload(files);
      }
    });

    this.root.querySelector("#custom-music-input").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length) this.handleCustomMusicUpload(files);
      e.target.value = "";
    });

    this.root.querySelector("#custom-sfx-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file && this._pendingSfxTargetPad) {
        this.handleCustomSfxUpload(this._pendingSfxTargetPad, file);
        this.closeModal();
      }
      e.target.value = "";
    });

    // Горячие клавиши мастера
    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape" && this.modal) {
        this.closeModal();
        return;
      }
      if (this.modal) return;

      if (e.code === "Space") {
        e.preventDefault();
        this.togglePlay();
        return;
      }
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        this.modal = { type: "hotkeys" };
        this.renderModal();
        return;
      }
      const code = e.code;
      if (code === "KeyB") return this.toggleCombat();
      if (code === "KeyM") return this.toggleMute();
      if (code === "KeyF") return this.fadeStop();
      if (code === "KeyN") {
        this.engine.nextTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (code === "KeyI") return this.toggleIndoor();
      if (code === "KeyD") return this.setTimeOfDay(this.state.scene.timeOfDay === "day" ? "night" : "day");

      // Цифры 1..9 - SFX, Shift+1..9 - сохранённые сцены
      if (/^Digit[1-9]$/.test(code)) {
        const num = Number(code.slice(5));
        if (e.shiftKey) {
          const preset = this.state.saved[num - 1];
          if (preset) this.loadPreset(preset);
        } else {
          const pad = SFX_PADS.find((p) => p.hotkey === String(num));
          if (pad) this.fireSfx(pad.id);
        }
      }
    });
  }
}

const app = new OmniBardApp(document.getElementById("root"));
app.init();

})();

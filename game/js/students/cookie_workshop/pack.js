{
// GAME_ART - Choose your bakery art in asset-library.html.
// Replace this block with the catalog's copied code, then save and refresh the game.
const GAME_ART = {
  floor: "assets/floor-wood-planks.png",
  wall: "assets/wall-space-station-pillars.png",
  npc: "assets/npc-explorer.png",
  portal: "assets/portal-neon-rift.png",
  exit: "assets/exit-temple-door.png",
  savePoint: "assets/savepoint-healing-fountain.png",
  submitPoint: "assets/submitpoint-notice-board.png"
};

registerStudentPack({
  schemaVersion: 1,
  manifest: {
    id: "cookie_workshop", name: "Cookie Machine Scramble", author: "myshiab0810-lab (design), class starter",
    description: "Find the five missing pieces of the bakery's cookie machine.",
    iconColor: "orange", position: { x: 736, y: 448 }, width: 32, height: 32,
    levelId: "cookie_factory_floor", rewardId: "cookie_machine_repaired"
  },
  home: {
    art: GAME_ART,
    tileSize: 32, width: 20, height: 12, spawnTile: { x: 5, y: 8 },
    interactables: [
      { type: "npc", id: "baker", name: "Baker", dialogueKey: "repair", tileX: 4, tileY: 3, "width": 50, "height": 50, },
      { type: "portal", id: "workshop", name: "Factory Floor", levelId: "cookie_factory_floor", tileX: 14, tileY: 4, width: 48, height: 48 },
      { type: "savePoint", id: "recipe_book", name: "Recipe Book", tileX: 11, tileY: 8, "width": 50, "height": 50,  },
      { type: "submitPoint", id: "order_ticket", name: "Order Ticket", tileX: 15, tileY: 8, "width": 50, "height": 50,  },
      { type: "exit", id: "bakery_exit", name: "Bakery Exit", tileX: 3, tileY: 9, width: 64, height: 3, "width": 50, "height": 50,  }
    ]
  },
  dialogue: {
    repair: { speaker: "Baker", lines: [
      "The dough is ready, but the cookie machine shook itself apart!",
      "Four pieces landed along the mixing line. Jump onto the shelves to find them.",
      "The safety shutter opens when you have all four. Grab the cutter behind it to finish the repair."
    ] }
  },
  level: {
    id: "cookie_factory_floor", mode: "platformer", name: "Mixing Line",
    width: 960, height: 640, spawn: { x: 48, y: 524 },
    solids: [
      { x: 0, y: 560, width: 960, height: 80 },
      { x: 176, y: 488, width: 116, height: 20 },
      { x: 330, y: 420, width: 124, height: 20 },
      { x: 490, y: 350, width: 110, height: 20 },
      { x: 634, y: 418, width: 106, height: 20 }
    ],
    hazards: [{ x: 460, y: 546, width: 44, height: 14 }],
    collectibles: [
      { id: "crank", label: "Crank", x: 112, y: 536, width: 22, height: 24 },
      { id: "gear", label: "Gear", x: 230, y: 464, width: 24, height: 24 },
      { id: "roller", label: "Roller", x: 378, y: 396, width: 28, height: 24 },
      { id: "hopper", label: "Hopper", x: 533, y: 326, width: 26, height: 24 },
      { id: "cutter", label: "Cookie cutter", x: 865, y: 526, width: 30, height: 34 }
    ],
    objectives: [
      { id: "unlock_shutter", label: "Mixing line parts", collect: ["crank", "gear", "roller", "hopper"] },
      { id: "repair_machine", label: "Cookie machine parts", collect: ["crank", "gear", "roller", "hopper", "cutter"] }
    ],
    doors: [
      { id: "shutter", label: "Safety shutter", x: 775, y: 258, width: 22, height: 302, requires: ["unlock_shutter"] },
      { id: "upper_shutter", label: "", x: 775, y: 0, width: 22, height: 258, requires: ["unlock_shutter"] }
    ],
    // The goal occupies the final pickup. Collecting the cutter wins immediately.
    goal: { x: 865, y: 526, width: 30, height: 34, requires: ["repair_machine"] }
  }
});
}

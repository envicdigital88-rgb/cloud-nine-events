export const manifest = {
  screens: {
    scr_u8hqyw: { name: "Home", route: "/#home", position: { "x": 160, "y": 220 } },
    scr_pndm9j: { name: "About", route: "/#about", position: { "x": 1560, "y": 220 } },
    scr_6u1dvq: { name: "Services", route: "/#services", position: { "x": 2960, "y": 220 } },
    scr_9a0ivq: { name: "Gallery", route: "/#gallery", position: { "x": 4360, "y": 220 } },
    scr_8jml5t: { name: "Reviews", route: "/#reviews", position: { "x": 5760, "y": 220 } },
    scr_pju16u: { name: "Service Areas", route: "/#areas", position: { "x": 7160, "y": 220 } },
    scr_v83om8: { name: "Contact", route: "/#contact", position: { "x": 8560, "y": 220 } }
  },
  sections: {
    sec_ccadyw: { name: "Main Navigation", x: 0, y: 0, width: 9920, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_ccadyw", children: [
    { kind: "screen", id: "scr_u8hqyw" },
    { kind: "screen", id: "scr_pndm9j" },
    { kind: "screen", id: "scr_6u1dvq" },
    { kind: "screen", id: "scr_9a0ivq" },
    { kind: "screen", id: "scr_8jml5t" },
    { kind: "screen", id: "scr_pju16u" },
    { kind: "screen", id: "scr_v83om8" }]
  }]

};
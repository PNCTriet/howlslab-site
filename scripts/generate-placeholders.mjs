/**
 * Draws light product screens for each project.
 * Flat UI, original 1600×1000 frame, no gradients, no blur, no cropped photos.
 * Run: node scripts/generate-placeholders.mjs
 * Overwrites cover.svg and 01–03.svg only. Leaves icon.svg in place.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public", "projects");
const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const ink = "#1d1d1f";
const sub = "#6e6e73";
const hair = "#e8e8ed";
const line = "#d2d2d7";
const blue = "#007aff";
const card = "#ffffff";
const bg = "#f5f5f7";
const green = "#248a3d";

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function T(x, y, value, size = 15, weight = 400, fill = ink, anchor = "start") {
  return `<text x="${x}" y="${y}" fill="${fill}" font-family="${font}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="central">${esc(value)}</text>`;
}

function R(x, y, w, h, fill = card, rx = 12, stroke = hair) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
}

function H(x1, y, x2) {
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${hair}"/>`;
}

function screen(body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
  <rect width="1600" height="1000" fill="${bg}"/>
  ${body}
</svg>
`;
}

function bar(title, links) {
  const total = links.reduce((sum, link) => sum + link.label.length * 8.4 + 36, 0);
  let x = 1552 - total;
  let nav = "";
  for (const link of links) {
    nav += T(x, 36, link.label, 15, link.current ? 600 : 500, link.current ? ink : sub);
    x += link.label.length * 8.4 + 36;
  }
  return `<rect width="1600" height="72" fill="${card}"/>${H(0, 72, 1600)}${T(48, 36, title, 20, 600)}${nav}`;
}

function btn(x, y, w, h, label, solid = true) {
  const fill = solid ? blue : card;
  const stroke = solid ? blue : line;
  const color = solid ? "#ffffff" : blue;
  return `${R(x, y, w, h, fill, h / 2, stroke)}${T(x + w / 2, y + h / 2, label, 14, 600, color, "middle")}`;
}

function pill(x, y, label, tone = "gray") {
  const tones = {
    gray: ["#f2f2f7", sub],
    blue: ["#e8f2ff", blue],
    green: ["#e7f8ec", green],
  };
  const [fill, color] = tones[tone];
  const w = Math.max(72, label.length * 7.2 + 24);
  return `${R(x, y, w, 26, fill, 13, fill)}${T(x + w / 2, y + 13, label, 12, 600, color, "middle")}`;
}

function sidebar(x, y, w, h, title, items, active) {
  let out = R(x, y, w, h, card, 16);
  out += T(x + 24, y + 40, title, 16, 600);
  items.forEach((item, index) => {
    const iy = y + 84 + index * 48;
    if (index === active) out += R(x + 12, iy - 18, w - 24, 36, bg, 10, bg);
    out += T(x + 28, iy, item, 15, index === active ? 600 : 400, index === active ? ink : sub);
  });
  return out;
}

function table(x, y, w, cols, rows) {
  const head = 48;
  const rowH = 56;
  const h = head + rows.length * rowH;
  let out = R(x, y, w, h, card, 16);
  let cx = x + 28;
  cols.forEach((col) => {
    out += T(cx, y + 26, col.label, 12, 600, sub);
    cx += col.w;
  });
  out += H(x + 16, y + head, x + w - 16);
  rows.forEach((row, index) => {
    const ry = y + head + index * rowH;
    if (index) out += H(x + 20, ry, x + w - 20);
    let cellX = x + 28;
    row.forEach((cell, cellIndex) => {
      if (cell.pill) out += pill(cellX, ry + 15, cell.pill, cell.tone ?? "gray");
      else out += T(cellX, ry + 28, cell.text, 15, cell.strong ? 600 : 400, cell.muted ? sub : ink);
      cellX += cols[cellIndex].w;
    });
  });
  return out;
}

function field(x, y, w, label, value) {
  return `${T(x, y, label, 13, 500, sub)}${R(x, y + 16, w, 48, card, 12, line)}${T(x + 16, y + 40, value, 16, 400, ink)}`;
}

function sweater(x, y, s = 1) {
  return `<g>
    <rect x="${x}" y="${y + 22 * s}" width="${40 * s}" height="${22 * s}" rx="${8 * s}" fill="${ink}"/>
    <rect x="${x + 78 * s}" y="${y + 22 * s}" width="${40 * s}" height="${22 * s}" rx="${8 * s}" fill="${ink}"/>
    <rect x="${x + 32 * s}" y="${y + 10 * s}" width="${54 * s}" height="${108 * s}" rx="${18 * s}" fill="${ink}"/>
    <rect x="${x + 46 * s}" y="${y}" width="${26 * s}" height="${18 * s}" rx="${8 * s}" fill="${bg}"/>
  </g>`;
}

function stat(x, y, w, label, value) {
  return `${R(x, y, w, 120, card, 16)}${T(x + 24, y + 36, label, 13, 500, sub)}${T(x + 24, y + 78, value, 32, 600)}`;
}

const scenes = {
  "virtual-visit": [
    () => {
      const rooms = [
        [80, 112, 680, 520, "Lounge"],
        [784, 112, 440, 248, "Cinema"],
        [1248, 112, 272, 248, "Café"],
        [784, 384, 736, 248, "Arcade"],
      ];
      let map = bar("Virtual Visit", [
        { label: "Rooms", current: true },
        { label: "People", current: false },
        { label: "Invite", current: false },
      ]);
      for (const [x, y, w, h, label] of rooms) {
        map += R(x, y, w, h, card, 20);
        map += T(x + 28, y + 36, label, 18, 600);
      }
      const people = [
        [180, 280, "A"],
        [320, 360, "M"],
        [900, 200, "K"],
        [980, 470, "L"],
      ];
      for (const [x, y, initial] of people) {
        map += `<circle cx="${x}" cy="${y}" r="18" fill="${blue}"/>`;
        map += T(x, y, initial, 14, 600, "#fff", "middle");
      }
      map += T(108, 168, "3 in this room", 14, 400, sub);
      return map;
    },
    () =>
      bar("Virtual Visit", [
        { label: "Rooms", current: false },
        { label: "People", current: true },
      ]) +
      R(80, 112, 1440, 800, card, 20) +
      ["A", "B", "C", "D", "E"].map((name, index) => {
        const y = 160 + index * 120;
        return `<circle cx="140" cy="${y}" r="22" fill="${index === 0 ? blue : bg}"/>${T(140, y, name.slice(0, 1), 16, 600, index === 0 ? "#fff" : ink, "middle")}${T(188, y - 8, name, 18, 600)}${T(188, y + 18, index === 0 ? "Lounge · speaking" : "In the room", 14, 400, sub)}${H(120, y + 56, 1440)}`;
      }).join(""),
    () => {
      const rooms = ["Lounge", "Cinema", "Café", "Arcade"];
      return (
        bar("Virtual Visit", [{ label: "Map", current: true }]) +
        rooms
          .map((name, index) => {
            const x = 80 + (index % 2) * 740;
            const y = 120 + Math.floor(index / 2) * 400;
            return `${R(x, y, 700, 360, card, 20)}${T(x + 36, y + 56, name, 28, 600)}${T(x + 36, y + 100, index === 1 ? "Video in sync" : "Open", 16, 400, sub)}${btn(x + 36, y + 250, 160, 44, "Enter")}`;
          })
          .join("")
      );
    },
    () =>
      bar("Virtual Visit", [{ label: "Arcade", current: true }]) +
      R(80, 140, 900, 760, card, 20) +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((n) => {
          const x = 140 + (n % 3) * 250;
          const y = 220 + Math.floor(n / 3) * 200;
          const on = n === 0 || n === 4 || n === 8;
          return R(x, y, 200, 150, on ? blue : bg, 16, on ? blue : hair);
        })
        .join("") +
      R(1020, 140, 500, 760, card, 20) +
      T(1060, 220, "Pattern", 28, 600) +
      T(1060, 270, "Round 3", 16, 400, sub) +
      T(1060, 360, "Score", 14, 500, sub) +
      T(1060, 410, "240", 40, 600),
  ],
  "virtual-visit-lite": [
    () =>
      bar("Virtual Visit Lite", [{ label: "Enter", current: true }]) +
      R(460, 180, 680, 620, card, 24) +
      T(500, 260, "Your name", 32, 600) +
      T(500, 310, "Then we open the room.", 16, 400, sub) +
      field(500, 380, 600, "Name", "Guest") +
      btn(500, 520, 600, 52, "Continue") +
      T(500, 620, "No account. The room opens in this browser.", 14, 400, sub),
    () =>
      bar("Virtual Visit Lite", [{ label: "Enter", current: true }]) +
      R(80, 120, 1440, 780, card, 20) +
      T(140, 200, "A short visit", 36, 600) +
      T(140, 260, "Type a name. Walk the room. Leave when you are done.", 18, 400, sub) +
      ["Name", "Room", "Leave"]
        .map((label, index) => {
          const x = 140 + index * 460;
          return `${R(x, 360, 420, 280, bg, 18, bg)}${T(x + 32, 430, `0${index + 1}`, 14, 600, blue)}${T(x + 32, 480, label, 28, 600)}`;
        })
        .join(""),
    () =>
      bar("Virtual Visit Lite", [{ label: "Room", current: true }]) +
      R(420, 220, 760, 520, card, 24) +
      T(468, 320, "Room is ready", 32, 600) +
      T(468, 372, "The name will show on the map.", 16, 400, sub) +
      btn(468, 460, 280, 52, "Open room") +
      btn(768, 460, 200, 52, "Back", false),
    () =>
      bar("Virtual Visit Lite", [{ label: "Enter", current: true }]) +
      R(80, 160, 1440, 680, card, 20) +
      T(140, 250, "No install", 36, 600) +
      T(140, 310, "One name. One link. The room is on the next screen.", 18, 400, sub) +
      btn(140, 400, 220, 52, "Continue"),
  ],
  howlsos: [
    () =>
      bar("HowlsOS", [
        { label: "Pipeline", current: true },
        { label: "Proposals", current: false },
        { label: "Contracts", current: false },
      ]) +
      sidebar(40, 104, 280, 856, "Studio", ["Overview", "Deals", "Proposals", "Contracts", "Projects"], 0) +
      stat(352, 112, 370, "Open deals", "12") +
      stat(742, 112, 370, "Due this week", "4") +
      stat(1132, 112, 420, "Proposals", "3") +
      table(
        352,
        268,
        1200,
        [
          { label: "Deal", w: 420 },
          { label: "Stage", w: 280 },
          { label: "Next", w: 500 },
        ],
        [
          [{ text: "Showroom fit-out", strong: true }, { pill: "Proposal", tone: "blue" }, { text: "Send scope", muted: true }],
          [{ text: "Season lookbook", strong: true }, { pill: "Talking", tone: "green" }, { text: "Call Thursday", muted: true }],
          [{ text: "Counter refresh", strong: true }, { pill: "Lead", tone: "gray" }, { text: "Ask for sizes", muted: true }],
          [{ text: "Window campaign", strong: true }, { pill: "Proposal", tone: "blue" }, { text: "Revise fee", muted: true }],
        ],
      ),
    () => {
      const cols = ["Lead", "Talking", "Proposal", "Won"];
      return (
        bar("HowlsOS", [{ label: "Pipeline", current: true }]) +
        cols
          .map((name, index) => {
            const x = 48 + index * 384;
            return `${T(x, 112, name, 14, 600, sub)}${R(x, 140, 360, 220, card, 16)}${T(x + 24, 190, index === 0 ? "Counter refresh" : "Showroom fit-out", 16, 600)}${T(x + 24, 224, "Next step set", 14, 400, sub)}`;
          })
          .join("")
      );
    },
    () =>
      bar("HowlsOS", [{ label: "Proposal", current: true }]) +
      R(80, 112, 980, 800, card, 20) +
      T(120, 180, "Season lookbook", 32, 600) +
      T(120, 230, "Scope, schedule, fee", 16, 400, sub) +
      ["Rooms and fixtures", "Two week build", "One public link"].map((line, index) => T(120, 320 + index * 64, line, 20, 500)).join("") +
      R(1100, 112, 440, 800, card, 20) +
      T(1140, 180, "Fee", 14, 500, sub) +
      T(1140, 230, "Draft", 28, 600) +
      btn(1140, 300, 200, 44, "Share link"),
    () =>
      bar("HowlsOS", [{ label: "Deals", current: true }]) +
      table(
        80,
        120,
        1440,
        [
          { label: "Deal", w: 480 },
          { label: "Owner", w: 280 },
          { label: "Stage", w: 280 },
          { label: "Updated", w: 400 },
        ],
        [
          [{ text: "Showroom fit-out", strong: true }, { text: "Studio" }, { pill: "Proposal", tone: "blue" }, { text: "Today", muted: true }],
          [{ text: "Season lookbook", strong: true }, { text: "Studio" }, { pill: "Talking", tone: "green" }, { text: "Yesterday", muted: true }],
          [{ text: "Window campaign", strong: true }, { text: "Studio" }, { pill: "Lead", tone: "gray" }, { text: "Monday", muted: true }],
          [{ text: "Counter refresh", strong: true }, { text: "Studio" }, { pill: "Lead", tone: "gray" }, { text: "Monday", muted: true }],
        ],
      ),
  ],
  "fitting-lab": [
    () => {
      const products = [
        ["Room sweater", "1,280,000"],
        ["Day jacket", "2,450,000"],
        ["Wide trouser", "980,000"],
      ];
      return (
        bar("Fitting Lab", [
          { label: "Shop", current: true },
          { label: "Room", current: false },
          { label: "Leads", current: false },
        ]) +
        products
          .map(([name, price], index) => {
            const x = 64 + index * 360;
            return `${R(x, 120, 332, 760, card, 20)}${R(x + 28, 152, 276, 360, bg, 16, bg)}${sweater(x + 92, 230, 1.35)}${T(x + 28, 560, name, 20, 600)}${T(x + 28, 598, `${price} đ`, 16, 400, sub)}${btn(x + 28, 660, 180, 44, "Try on")}`;
          })
          .join("") +
        R(1144, 120, 392, 760, card, 20) +
        T(1180, 180, "Room", 22, 600) +
        T(1180, 220, "Link ready to send", 15, 400, sub) +
        R(1180, 270, 320, 280, bg, 16, bg) +
        T(1340, 410, "Camera off", 15, 500, sub, "middle") +
        btn(1180, 590, 320, 48, "Start try-on") +
        T(1180, 680, "Shopper stays in the browser.", 14, 400, sub)
      );
    },
    () =>
      bar("Fitting Lab", [{ label: "Room", current: true }]) +
      R(64, 112, 860, 800, card, 20) +
      R(104, 160, 780, 700, bg, 16, bg) +
      sweater(400, 320, 2.2) +
      T(494, 250, "Room sweater", 16, 500, sub, "middle") +
      R(960, 112, 576, 800, card, 20) +
      T(1000, 180, "In this room", 22, 600) +
      T(1000, 230, "Size M · in stock", 16, 400, sub) +
      btn(1000, 290, 220, 48, "Ask the assistant") +
      T(1000, 400, "Lead", 13, 600, sub) +
      T(1000, 436, "Saved on this session", 18, 600),
    () => {
      const items = ["Room sweater", "Day jacket", "Wide trouser", "Knit cap", "Shirt dress", "Coat"];
      return (
        bar("Fitting Lab", [{ label: "Catalog", current: true }]) +
        items
          .map((name, index) => {
            const x = 64 + (index % 3) * 500;
            const y = 120 + Math.floor(index / 3) * 400;
            return `${R(x, y, 468, 360, card, 18)}${sweater(x + 36, y + 48, 1)}${T(x + 200, y + 120, name, 20, 600)}${T(x + 200, y + 160, "In the demo room", 15, 400, sub)}`;
          })
          .join("")
      );
    },
    () =>
      bar("Fitting Lab", [{ label: "Leads", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Session", w: 360 },
          { label: "Room", w: 360 },
          { label: "Status", w: 320 },
          { label: "Follow-up", w: 400 },
        ],
        [
          [{ text: "Morning visit", strong: true }, { text: "Demo room A" }, { pill: "Qualified", tone: "green" }, { text: "Call booked", muted: true }],
          [{ text: "Lookbook link", strong: true }, { text: "Demo room A" }, { pill: "Watching", tone: "blue" }, { text: "Still in room", muted: true }],
          [{ text: "Size question", strong: true }, { text: "Demo room B" }, { pill: "New", tone: "gray" }, { text: "Not yet", muted: true }],
        ],
      ),
  ],
  "personal-os": [
    () =>
      bar("Personal OS", [
        { label: "Today", current: true },
        { label: "Tasks", current: false },
        { label: "Notes", current: false },
      ]) +
      sidebar(40, 104, 280, 856, "Today", ["Inbox", "Today", "Upcoming", "Notes", "Calendar"], 1) +
      R(352, 112, 1180, 840, card, 20) +
      T(400, 180, "Today", 32, 600) +
      ["Write the room notes", "Review the open deals", "Send the demo link", "Walk the calendar"].map((item, index) => {
        const y = 250 + index * 110;
        return `<circle cx="424" cy="${y}" r="10" fill="none" stroke="${line}" stroke-width="2"/>${T(460, y, item, 20, 500)}${H(400, y + 48, 1450)}`;
      }).join(""),
    () =>
      bar("Personal OS", [{ label: "Tasks", current: true }]) +
      ["Today", "Doing", "Done"].map((name, index) => {
        const x = 64 + index * 500;
        return `${T(x, 120, name, 14, 600, sub)}${R(x, 148, 468, 280, card, 16)}${T(x + 28, 210, index === 2 ? "Demo link sent" : "Write the room notes", 18, 600)}${T(x + 28, 250, "Studio", 14, 400, sub)}`;
      }).join(""),
    () =>
      bar("Personal OS", [{ label: "Notes", current: true }]) +
      R(80, 120, 1440, 780, card, 20) +
      T(140, 200, "Room notes", 32, 600) +
      T(140, 270, "What the visit needs before the next call.", 18, 400, sub) +
      T(140, 380, "Keep the map light. Name the rooms. Leave a door back to the list.", 18, 400, ink),
    () => {
      let grid = bar("Personal OS", [{ label: "Calendar", current: true }]) + R(80, 120, 1440, 780, card, 20);
      for (let i = 0; i < 28; i += 1) {
        const x = 120 + (i % 7) * 196;
        const y = 200 + Math.floor(i / 7) * 160;
        const on = i === 10 || i === 16;
        grid += R(x, y, 176, 140, on ? "#e8f2ff" : bg, 14, on ? "#e8f2ff" : bg);
        grid += T(x + 20, y + 36, String(i + 1), 16, 600, on ? blue : ink);
      }
      return grid;
    },
  ],
  "crm-van-phong-luat": [
    () =>
      bar("Law office", [
        { label: "Matters", current: true },
        { label: "Contracts", current: false },
        { label: "Billing", current: false },
      ]) +
      sidebar(40, 104, 280, 856, "Office", ["Dashboard", "Clients", "Matters", "Contracts", "Invoices"], 2) +
      table(
        352,
        120,
        1200,
        [
          { label: "Matter", w: 420 },
          { label: "Status", w: 260 },
          { label: "Updated", w: 260 },
          { label: "Owner", w: 260 },
        ],
        [
          [{ text: "Contract review", strong: true }, { pill: "Open", tone: "green" }, { text: "Today", muted: true }, { text: "Desk" }],
          [{ text: "Filing packet", strong: true }, { pill: "Waiting", tone: "blue" }, { text: "Yesterday", muted: true }, { text: "Desk" }],
          [{ text: "Invoice 014", strong: true }, { pill: "Sent", tone: "gray" }, { text: "Monday", muted: true }, { text: "Desk" }],
          [{ text: "New intake", strong: true }, { pill: "Open", tone: "green" }, { text: "Monday", muted: true }, { text: "Desk" }],
        ],
      ),
    () =>
      bar("Law office", [{ label: "Clients", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Client", w: 480 },
          { label: "Matters", w: 280 },
          { label: "Status", w: 320 },
          { label: "Last note", w: 360 },
        ],
        [
          [{ text: "Client file A", strong: true }, { text: "2" }, { pill: "Active", tone: "green" }, { text: "Call logged", muted: true }],
          [{ text: "Client file B", strong: true }, { text: "1" }, { pill: "Active", tone: "green" }, { text: "Draft sent", muted: true }],
          [{ text: "Client file C", strong: true }, { text: "1" }, { pill: "Quiet", tone: "gray" }, { text: "No open task", muted: true }],
        ],
      ),
    () =>
      bar("Law office", [{ label: "Contracts", current: true }]) +
      R(80, 140, 1440, 720, card, 20) +
      T(120, 210, "Service agreement", 28, 600) +
      T(120, 260, "Draft · not sent", 16, 400, sub) +
      ["Scope", "Fee", "Term"].map((label, index) => `${R(120 + index * 440, 340, 400, 160, bg, 16, bg)}${T(148, 400, label, 14, 600, sub)}${T(148, 444, index === 1 ? "Monthly" : "Set", 22, 600)}`).join("") +
      btn(120, 620, 200, 48, "Open draft"),
    () =>
      bar("Law office", [{ label: "Billing", current: true }]) +
      stat(80, 140, 460, "Open invoices", "6") +
      stat(570, 140, 460, "Sent", "4") +
      stat(1060, 140, 460, "Waiting", "2") +
      T(80, 340, "Amounts stay off this page.", 16, 400, sub),
  ],
  "ban-ve-live-show": [
    () =>
      bar("Live show", [
        { label: "Tickets", current: true },
        { label: "Seats", current: false },
        { label: "Orders", current: false },
      ]) +
      R(80, 120, 1440, 220, card, 20) +
      T(120, 190, "One night", 32, 600) +
      T(120, 240, "Choose a ticket. Pay. The QR arrives by email.", 16, 400, sub) +
      ["Standing", "Seated", "Balcony"].map((name, index) => {
        const y = 380 + index * 180;
        return `${R(80, y, 1440, 156, card, 18)}${T(120, y + 58, name, 24, 600)}${T(120, y + 98, index === 0 ? "General entry" : "Reserved seat", 15, 400, sub)}${btn(1180, y + 52, 180, 48, "Select")}`;
      }).join(""),
    () =>
      bar("Live show", [{ label: "Pay", current: true }]) +
      R(360, 160, 880, 680, card, 24) +
      T(420, 240, "Transfer", 28, 600) +
      T(420, 290, "We mark the order paid when the bank confirms.", 16, 400, sub) +
      R(420, 350, 240, 240, bg, 16, bg) +
      T(540, 470, "QR", 16, 600, sub, "middle") +
      T(700, 420, "Order 1042", 20, 600) +
      T(700, 460, "Held for 10:00", 16, 400, sub) +
      btn(700, 520, 220, 48, "I have paid"),
    () =>
      bar("Live show", [{ label: "Orders", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Order", w: 280 },
          { label: "Ticket", w: 360 },
          { label: "Status", w: 320 },
          { label: "Check-in", w: 480 },
        ],
        [
          [{ text: "1042", strong: true }, { text: "Standing" }, { pill: "Paid", tone: "green" }, { text: "Not scanned", muted: true }],
          [{ text: "1043", strong: true }, { text: "Seated" }, { pill: "Paid", tone: "green" }, { text: "Scanned", muted: true }],
          [{ text: "1044", strong: true }, { text: "Balcony" }, { pill: "Holding", tone: "blue" }, { text: "Waiting", muted: true }],
        ],
      ),
    () =>
      bar("Live show", [{ label: "Check-in", current: true }]) +
      R(360, 200, 880, 560, card, 24) +
      T(800, 360, "Scan", 40, 600, ink, "middle") +
      T(800, 420, "Point the camera at the ticket QR.", 16, 400, sub, "middle") +
      btn(640, 500, 320, 52, "Open scanner"),
  ],
  howlsticket: [
    () =>
      bar("Howlsticket", [
        { label: "Event", current: true },
        { label: "Orders", current: false },
        { label: "Invoices", current: false },
      ]) +
      stat(64, 112, 460, "Paid orders", "128") +
      stat(548, 112, 460, "Checked in", "86") +
      stat(1032, 112, 504, "Still out", "42") +
      table(
        64,
        268,
        1472,
        [
          { label: "Order", w: 280 },
          { label: "Ticket", w: 360 },
          { label: "Invoice", w: 320 },
          { label: "When", w: 512 },
        ],
        [
          [{ text: "2041", strong: true }, { text: "Seated" }, { pill: "Issued", tone: "green" }, { text: "This hour", muted: true }],
          [{ text: "2040", strong: true }, { text: "Standing" }, { pill: "Queued", tone: "blue" }, { text: "This hour", muted: true }],
          [{ text: "2038", strong: true }, { text: "Seated" }, { pill: "Issued", tone: "green" }, { text: "Earlier", muted: true }],
        ],
      ),
    () =>
      bar("Howlsticket", [{ label: "Sign in", current: true }]) +
      R(500, 200, 600, 560, card, 24) +
      T(548, 280, "Organiser", 28, 600) +
      field(548, 340, 504, "Email", "you@studio.test") +
      field(548, 440, 504, "Password", "••••••••") +
      btn(548, 580, 504, 52, "Continue"),
    () =>
      bar("Howlsticket", [{ label: "Invoices", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Invoice", w: 320 },
          { label: "Order", w: 280 },
          { label: "State", w: 320 },
          { label: "File", w: 520 },
        ],
        [
          [{ text: "INV-19", strong: true }, { text: "2041" }, { pill: "Ready", tone: "green" }, { text: "PDF", muted: true }],
          [{ text: "INV-18", strong: true }, { text: "2038" }, { pill: "Ready", tone: "green" }, { text: "PDF", muted: true }],
          [{ text: "INV-17", strong: true }, { text: "2033" }, { pill: "Retry", tone: "blue" }, { text: "Waiting", muted: true }],
        ],
      ),
    () =>
      bar("Howlsticket", [{ label: "Event", current: true }]) +
      R(80, 160, 1440, 640, card, 20) +
      T(120, 250, "Tonight", 36, 600) +
      T(120, 310, "Doors, tickets, and the check-in count live on this screen.", 18, 400, sub) +
      btn(120, 400, 220, 52, "Open doors"),
  ],
  "man-led-su-kien": [
    () =>
      bar("Stage screen", [
        { label: "Live", current: true },
        { label: "Names", current: false },
      ]) +
      R(64, 120, 980, 780, card, 24) +
      T(520, 360, "Guest", 72, 600, ink, "middle") +
      T(520, 450, "Welcome to the room", 24, 400, sub, "middle") +
      R(1080, 120, 456, 780, card, 24) +
      T(1120, 190, "Tablet", 20, 600) +
      T(1120, 230, "Pick a name", 15, 400, sub) +
      ["Guest", "Guest 2", "Guest 3"].map((name, index) => `${R(1120, 280 + index * 120, 376, 96, index === 0 ? "#e8f2ff" : bg, 16, index === 0 ? "#e8f2ff" : bg)}${T(1152, 328 + index * 120, name, 20, 600, index === 0 ? blue : ink)}`).join(""),
    () =>
      bar("Stage screen", [{ label: "Names", current: true }]) +
      R(420, 180, 760, 640, card, 24) +
      T(468, 270, "Find your name", 32, 600) +
      field(468, 340, 664, "Search", "Gue") +
      btn(468, 500, 280, 52, "Show on screen"),
    () =>
      bar("Stage screen", [{ label: "Admin", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Name", w: 480 },
          { label: "Days", w: 280 },
          { label: "Line", w: 400 },
          { label: "State", w: 280 },
        ],
        [
          [{ text: "Guest", strong: true }, { text: "1,200" }, { text: "Welcome", muted: true }, { pill: "On screen", tone: "green" }],
          [{ text: "Guest 2", strong: true }, { text: "840" }, { text: "Hello", muted: true }, { pill: "Ready", tone: "gray" }],
          [{ text: "Guest 3", strong: true }, { text: "300" }, { text: "Hello", muted: true }, { pill: "Ready", tone: "gray" }],
        ],
      ),
    () =>
      bar("Stage screen", [{ label: "Live", current: true }]) +
      R(160, 160, 1280, 680, card, 24) +
      T(800, 420, "Guest", 80, 600, ink, "middle") +
      T(800, 520, "The line for this name", 22, 400, sub, "middle"),
  ],
  "howls-studio": [
    () =>
      bar("Studio", [
        { label: "Games", current: true },
        { label: "Work", current: false },
      ]) +
      T(80, 160, "Games you play with your hands.", 40, 600) +
      T(80, 214, "No controller. A camera, a room, a score.", 18, 400, sub) +
      ["Jump", "Hockey", "Puzzle", "Draw"].map((name, index) => {
        const x = 80 + (index % 4) * 370;
        return `${R(x, 280, 340, 420, card, 20)}${R(x + 24, 308, 292, 220, bg, 16, bg)}${T(x + 24, 580, name, 22, 600)}${T(x + 24, 618, "Camera", 15, 400, sub)}`;
      }).join(""),
    () =>
      bar("Studio", [{ label: "Work", current: true }]) +
      R(80, 140, 900, 720, card, 20) +
      T(120, 220, "Two versions of the site.", 32, 600) +
      T(120, 280, "First, the studio. Then, a shelf of games.", 18, 400, sub) +
      R(1020, 140, 500, 720, bg, 20, bg) +
      T(1060, 220, "Now showing", 14, 600, sub) +
      T(1060, 270, "Puzzle", 28, 600),
    () =>
      bar("Studio", [{ label: "Index", current: true }]) +
      ["Jump", "Hockey", "Naked eye", "Puzzle", "Draw", "Visit"].map((name, index) => {
        const y = 120 + index * 130;
        return `${R(80, y, 1440, 112, card, 16)}${T(120, y + 56, name, 22, 600)}${T(1280, y + 56, "Open", 16, 600, blue)}`;
      }).join(""),
    () =>
      bar("Studio", [{ label: "Games", current: true }]) +
      R(80, 160, 1440, 680, card, 20) +
      T(140, 260, "One game, full screen.", 36, 600) +
      T(140, 320, "Hands in frame. Score in the corner.", 18, 400, sub) +
      btn(140, 400, 200, 52, "Play"),
  ],
  "brand-package-crm": [
    () =>
      bar("Packages", [
        { label: "Brands", current: true },
        { label: "Releases", current: false },
        { label: "API", current: false },
      ]) +
      sidebar(40, 104, 360, 856, "Brands", ["North", "South", "Archive"], 0) +
      R(432, 112, 1100, 840, card, 20) +
      T(480, 180, "North", 28, 600) +
      T(480, 224, "Published package", 16, 400, sub) +
      ["Identity", "Layout", "Products", "Notices"].map((name, index) => `${R(480, 280 + index * 140, 1000, 116, bg, 14, bg)}${T(512, 338 + index * 140, name, 20, 600)}${pill(1180, 312 + index * 140, index === 3 ? "Draft" : "Live", index === 3 ? "gray" : "green")}`).join(""),
    () =>
      bar("Packages", [{ label: "Releases", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Version", w: 320 },
          { label: "Brand", w: 320 },
          { label: "Channel", w: 320 },
          { label: "State", w: 480 },
        ],
        [
          [{ text: "1.4", strong: true }, { text: "North" }, { text: "Public" }, { pill: "Published", tone: "green" }],
          [{ text: "1.5", strong: true }, { text: "North" }, { text: "Preview" }, { pill: "Draft", tone: "gray" }],
          [{ text: "2.0", strong: true }, { text: "South" }, { text: "Public" }, { pill: "Published", tone: "green" }],
        ],
      ),
    () =>
      bar("Packages", [{ label: "API", current: true }]) +
      R(80, 140, 1440, 720, card, 20) +
      T(120, 210, "GET /packages/north", 28, 600) +
      T(120, 260, "Returns the published manifest.", 16, 400, sub) +
      R(120, 320, 1360, 280, bg, 16, bg) +
      T(156, 390, "{ brand, version, layout }", 20, 500) +
      btn(120, 660, 180, 48, "Send test"),
    () =>
      bar("Packages", [{ label: "Brands", current: true }]) +
      R(80, 160, 680, 680, card, 20) +
      T(120, 240, "North", 32, 600) +
      T(120, 290, "Public package", 16, 400, sub) +
      R(840, 160, 680, 680, card, 20) +
      T(880, 240, "South", 32, 600) +
      T(880, 290, "Public package", 16, 400, sub),
  ],
  "cua-hang-in-3d": [
    () => {
      const items = ["Lamp", "Tray", "Hook", "Vase", "Clip", "Stand"];
      return (
        bar("Print shop", [
          { label: "Shop", current: true },
          { label: "Orders", current: false },
        ]) +
        items
          .map((name, index) => {
            const x = 64 + (index % 3) * 500;
            const y = 120 + Math.floor(index / 3) * 400;
            return `${R(x, y, 468, 360, card, 18)}${R(x + 28, y + 28, 160, 160, bg, 16, bg)}${T(x + 212, y + 100, name, 24, 600)}${T(x + 212, y + 142, "In stock", 15, 400, sub)}${btn(x + 212, y + 200, 140, 40, "Add")}`;
          })
          .join("")
      );
    },
    () =>
      bar("Print shop", [{ label: "Order", current: true }]) +
      R(80, 140, 1440, 280, card, 20) +
      T(120, 220, "Order 318", 32, 600) +
      T(120, 270, "Paid · printing", 16, 400, sub) +
      ["Waiting", "Paid", "Printing", "Sent"].map((step, index) => `${R(120 + index * 340, 480, 300, 120, index === 2 ? "#e8f2ff" : card, 16, index === 2 ? blue : hair)}${T(270 + index * 340, 540, step, 18, 600, index === 2 ? blue : ink, "middle")}`).join(""),
    () =>
      bar("Print shop", [{ label: "Desk", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Order", w: 280 },
          { label: "Piece", w: 360 },
          { label: "State", w: 320 },
          { label: "Note", w: 480 },
        ],
        [
          [{ text: "318", strong: true }, { text: "Lamp" }, { pill: "Printing", tone: "blue" }, { text: "Desk copy", muted: true }],
          [{ text: "317", strong: true }, { text: "Tray" }, { pill: "Sent", tone: "green" }, { text: "Done", muted: true }],
          [{ text: "316", strong: true }, { text: "Hook" }, { pill: "Paid", tone: "gray" }, { text: "Queued", muted: true }],
        ],
      ),
    () =>
      bar("Print shop", [{ label: "Piece", current: true }]) +
      R(360, 160, 880, 680, card, 24) +
      T(800, 360, "Lamp", 48, 600, ink, "middle") +
      T(800, 430, "Ready to print", 18, 400, sub, "middle") +
      btn(640, 500, 320, 52, "Add to order"),
  ],
  "landing-giai-chay": [
    () =>
      bar("Race day", [{ label: "Distances", current: true }]) +
      T(80, 160, "Four distances.", 44, 600) +
      T(80, 214, "5K, 10K, 21K, 42K.", 18, 400, sub) +
      ["5K", "10K", "21K", "42K"].map((name, index) => `${R(80 + index * 370, 300, 340, 420, card, 20)}${T(250 + index * 370, 460, name, 48, 600, ink, "middle")}${T(250 + index * 370, 530, "Open", 16, 500, sub, "middle")}`).join(""),
    () =>
      bar("Race day", [{ label: "Page", current: true }]) +
      ["Start", "Course", "Register"].map((name, index) => `${R(80, 120 + index * 270, 1440, 240, card, 20)}${T(120, 220 + index * 270, name, 32, 600)}${T(120, 270 + index * 270, "A section of the race page.", 16, 400, sub)}`).join(""),
    () =>
      bar("Race day", [{ label: "Register", current: true }]) +
      R(420, 180, 760, 640, card, 24) +
      T(468, 270, "Pick a distance", 32, 600) +
      ["5K", "10K", "21K", "42K"].map((name, index) => `${R(468 + (index % 2) * 320, 340 + Math.floor(index / 2) * 140, 292, 112, index === 1 ? "#e8f2ff" : bg, 16, index === 1 ? "#e8f2ff" : bg)}${T(614 + (index % 2) * 320, 396 + Math.floor(index / 2) * 140, name, 28, 600, index === 1 ? blue : ink, "middle")}`).join(""),
    () =>
      bar("Race day", [{ label: "Course", current: true }]) +
      R(80, 160, 1440, 680, card, 20) +
      T(140, 260, "The course, in one line.", 36, 600) +
      T(140, 320, "Start, water, finish. Nothing else on this screen.", 18, 400, sub),
  ],
  "ban-ve-su-kien": [
    () => {
      let seats = bar("Event tickets", [
        { label: "Seats", current: true },
        { label: "Orders", current: false },
      ]);
      seats += R(80, 120, 1440, 780, card, 20);
      seats += T(120, 180, "Choose a seat", 28, 600);
      for (let i = 0; i < 48; i += 1) {
        const taken = i % 7 === 0;
        const mine = i === 20;
        const x = 120 + (i % 12) * 112;
        const y = 240 + Math.floor(i / 12) * 140;
        const fill = mine ? blue : taken ? "#d2d2d7" : card;
        seats += R(x, y, 88, 72, fill, 12, mine || taken ? fill : line);
      }
      seats += T(120, 840, "Blue is your hold. Gray is taken.", 15, 400, sub);
      return seats;
    },
    () =>
      bar("Event tickets", [{ label: "Tickets", current: true }]) +
      ["Day pass", "Evening", "Full"].map((name, index) => `${R(80, 140 + index * 240, 1440, 210, card, 18)}${T(120, 220 + index * 240, name, 28, 600)}${btn(1200, 200 + index * 240, 180, 48, "Select")}`).join(""),
    () =>
      bar("Event tickets", [{ label: "Orders", current: true }]) +
      table(
        80,
        140,
        1440,
        [
          { label: "Order", w: 300 },
          { label: "Seat", w: 300 },
          { label: "Status", w: 340 },
          { label: "Check-in", w: 500 },
        ],
        [
          [{ text: "881", strong: true }, { text: "C4" }, { pill: "Paid", tone: "green" }, { text: "Waiting", muted: true }],
          [{ text: "882", strong: true }, { text: "C5" }, { pill: "Paid", tone: "green" }, { text: "Scanned", muted: true }],
          [{ text: "883", strong: true }, { text: "A2" }, { pill: "Hold", tone: "blue" }, { text: "Not yet", muted: true }],
        ],
      ),
    () =>
      bar("Event tickets", [{ label: "Pay", current: true }]) +
      R(420, 180, 760, 620, card, 24) +
      T(468, 270, "Seat C4", 32, 600) +
      T(468, 320, "Held. Finish the transfer to keep it.", 16, 400, sub) +
      btn(468, 420, 240, 52, "Pay"),
  ],
  "cuon-album": [
    () => {
      let grid = bar("Album", [
        { label: "Photos", current: true },
        { label: "Tags", current: false },
      ]);
      for (let i = 0; i < 8; i += 1) {
        const x = 64 + (i % 4) * 376;
        const y = 120 + Math.floor(i / 4) * 400;
        grid += R(x, y, 352, 360, card, 16);
        grid += R(x + 16, y + 16, 320, 230, bg, 12, bg);
        grid += pill(x + 16, y + 270, i % 2 === 0 ? "01" : "02", "blue");
      }
      return grid;
    },
    () =>
      bar("Album", [{ label: "Tag", current: true }]) +
      R(80, 120, 900, 780, card, 20) +
      R(120, 160, 820, 700, bg, 16, bg) +
      T(530, 500, "Photo 12", 18, 500, sub, "middle") +
      R(1020, 120, 500, 780, card, 20) +
      T(1060, 190, "Who is here", 22, 600) +
      ["01", "02", "03"].map((tag, index) => `${R(1060, 250 + index * 120, 420, 96, index === 0 ? "#e8f2ff" : bg, 16, index === 0 ? "#e8f2ff" : bg)}${T(1100, 298 + index * 120, tag, 22, 600, index === 0 ? blue : ink)}`).join(""),
    () =>
      bar("Album", [{ label: "Filter", current: true }]) +
      pill(80, 120, "All", "gray") +
      pill(180, 120, "01", "blue") +
      pill(280, 120, "02", "gray") +
      [0, 1, 2, 3, 4, 5].map((n) => {
        const x = 80 + (n % 3) * 490;
        const y = 200 + Math.floor(n / 3) * 360;
        return `${R(x, y, 460, 320, card, 16)}${R(x + 24, y + 24, 412, 200, bg, 12, bg)}${T(x + 24, y + 260, n % 2 === 0 ? "01" : "02", 16, 500, sub)}`;
      }).join(""),
    () =>
      bar("Album", [{ label: "Download", current: true }]) +
      R(420, 200, 760, 560, card, 24) +
      T(468, 300, "12 photos", 36, 600) +
      T(468, 360, "Tagged 01. One zip.", 18, 400, sub) +
      btn(468, 440, 240, 52, "Download"),
  ],
  "game-kiosk": [
    () =>
      bar("Kiosk", [
        { label: "Play", current: true },
        { label: "Download", current: false },
      ]) +
      R(80, 140, 1440, 760, card, 24) +
      T(800, 360, "Ready", 64, 600, ink, "middle") +
      T(800, 440, "Camera on · one player in frame", 20, 400, sub, "middle") +
      btn(660, 520, 280, 56, "Start"),
    () =>
      bar("Kiosk", [{ label: "Play", current: true }]) +
      R(80, 120, 1000, 780, card, 20) +
      R(140, 180, 880, 640, bg, 16, bg) +
      `<circle cx="580" cy="500" r="28" fill="${blue}"/>` +
      T(580, 280, "Score 120", 20, 600, ink, "middle") +
      R(1120, 120, 400, 780, card, 20) +
      T(1160, 200, "Stage 2", 22, 600) +
      T(1160, 250, "Offline", 16, 400, sub) +
      T(1160, 340, "Camera", 14, 600, sub) +
      T(1160, 376, "Locked on", 20, 600),
    () =>
      bar("Kiosk", [{ label: "Download", current: true }]) +
      R(80, 180, 680, 560, card, 24) +
      T(120, 270, "Windows", 32, 600) +
      T(120, 320, "Three stages, offline.", 16, 400, sub) +
      btn(120, 420, 220, 52, "Download") +
      R(840, 180, 680, 560, card, 24) +
      T(880, 270, "Mac", 32, 600) +
      T(880, 320, "Same three stages.", 16, 400, sub) +
      btn(880, 420, 220, 52, "Download"),
    () =>
      bar("Kiosk", [{ label: "Booth", current: true }]) +
      R(80, 140, 1440, 760, card, 20) +
      T(140, 220, "Booth", 28, 600) +
      R(140, 280, 520, 480, bg, 16, bg) +
      T(400, 520, "Screen", 16, 600, sub, "middle") +
      R(760, 280, 640, 200, bg, 16, bg) +
      T(1080, 380, "Player stands here", 16, 600, sub, "middle") +
      T(760, 540, "Camera above the screen. One person in frame.", 16, 400, sub),
  ],
};

const order = [
  "virtual-visit",
  "virtual-visit-lite",
  "howlsos",
  "fitting-lab",
  "personal-os",
  "crm-van-phong-luat",
  "ban-ve-live-show",
  "howlsticket",
  "man-led-su-kien",
  "howls-studio",
  "brand-package-crm",
  "cua-hang-in-3d",
  "landing-giai-chay",
  "ban-ve-su-kien",
  "cuon-album",
  "game-kiosk",
];

const short = order.filter((slug) => scenes[slug]?.length !== 4);
if (short.length) {
  throw new Error(short.map((slug) => `${slug}:${scenes[slug]?.length ?? 0}`).join(", "));
}

for (const slug of order) {
  const draws = scenes[slug];
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  const names = ["cover.svg", "01.svg", "02.svg", "03.svg"];
  draws.forEach((draw, index) => {
    fs.writeFileSync(path.join(dir, names[index]), screen(draw()));
  });
}

console.log(`Wrote light product screens for ${order.length} projects.`);

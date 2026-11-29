export type ProjectEnglish = {
  summary: string;
  tags: string[];
  features: string[];
  body: string;
  gallery: { alt: string; caption: string; altVi: string; captionVi: string }[];
};

const shot = (
  alt: string,
  caption: string,
  altVi: string,
  captionVi: string,
): ProjectEnglish["gallery"][number] => ({ alt, caption, altVi, captionVi });

export const projectEn: Record<string, ProjectEnglish> = {
  "virtual-visit": {
    summary:
      "A self-hosted virtual space. Guests enter a name, walk a 2D studio map together, and see avatars, names, and who is online. It does not depend on ZEP. Without Supabase, the app falls back to a local demo.",
    tags: ["Virtual space", "Realtime"],
    features: [
      "A room per URL, an invite link, and a list of who is here",
      "An office map with Lounge, Cinema, Café, and Arcade; move with keys or a joystick, and jump",
      "Distance chat, Vietnamese typing, and emoji",
      "A Cinema area with YouTube in sync for everyone there",
      "A Pattern Memory mini-game with a leaderboard",
      "Realtime through Supabase Broadcast and Presence, plus a local demo mode",
    ],
    body: "Virtual Visit is the studio’s self-hosted virtual space. A guest types a name and enters a room on a 2D map, with avatars and the people who are online.\n\nThe app does not depend on ZEP. Without Supabase configured, it runs a demo on the machine.\n\nCamera and voice are not built. Where it has been used in real life, and a capture from that day: not on this page yet.",
    gallery: [
      shot("People currently in the room", "People in the room", "Người đang trong phòng", "Người trong phòng"),
      shot("Lounge, Cinema, Café, and Arcade", "Rooms on the map", "Các khu Lounge, Cinema, Café và Arcade", "Các khu trên bản đồ"),
      shot("Pattern memory round", "Mini-game", "Ván Pattern memory", "Mini-game"),
    ],
  },
  "virtual-visit-lite": {
    summary:
      "The first MVP of Virtual Visit: a short Apple-style landing. A guest types a name and is sent to a 2D space on ZEP. The app has no backend, database, or account.",
    tags: ["Landing", "Virtual space"],
    features: [
      "A name field with validation, a waiting state, and a message for screen readers",
      "Handoff to a configured ZEP space, with a clear failure if the address is invalid",
      "A CSS preview of the space that updates as the name is typed",
      "A light interface that respects reduced motion",
    ],
    body: "Virtual Visit Lite is the door before the self-hosted version: a landing, a name field, then a 2D space that ZEP runs. The space itself is not inside this app.\n\nWhether it should share a page with Virtual Visit or stay separate: not on this page yet.",
    gallery: [
      shot("Name, room, and leave", "Three steps", "Tên, phòng, rồi rời đi", "Ba bước"),
      shot("The room is ready to open", "Open the room", "Phòng đã sẵn sàng", "Mở phòng"),
      shot("No install, one name", "No install", "Không cần cài, một cái tên", "Không cần cài"),
    ],
  },
  howlsos: {
    summary:
      "A sales and proposal system for the studio. The public version is a clickable prototype with sample data and no backend. The spec aims at many tenants and permissions per project.",
    tags: ["Sales", "Proposals"],
    features: [
      "A revenue dashboard: pipeline, collected and expected, win rate, charts, and work coming due",
      "A drag-and-drop pipeline from lead to won or lost; each deal has a next step and a date",
      "Proposals with scope, schedule, and a fee table, plus a public proposal page",
      "Clients, contracts, and payment milestones",
      "Projects, members, roles, and an email log",
    ],
    body: "HowlsOS puts the studio’s pipeline, proposals, and contracts in one place. The live version is a prototype: sample data, no backend.\n\nThe list above follows the spec. Which screens actually run on the open version: not on this page yet.",
    gallery: [
      shot("Pipeline columns", "Pipeline", "Các cột pipeline", "Pipeline"),
      shot("A proposal being written", "Proposal", "Một bản đề xuất đang soạn", "Đề xuất"),
      shot("List of deals", "Deals", "Danh sách deal", "Deal"),
    ],
  },
  "fitting-lab": {
    summary:
      "An AI virtual try-on storefront. Two ways to attach it: a third-party widget, and realtime try-on through the camera. A sales demo platform creates a room per brand, sends a link, and shows leads.",
    tags: ["AI", "Try-on"],
    features: [
      "Realtime try-on through the camera, changing garments without reconnecting",
      "A temporary token issued by the server; the root key never reaches the browser",
      "A demo mode when there is no key, labeled on screen",
      "Admin creates a brand and a demo room, publishes products, issues a tracked link, and reads stats and leads",
      "The shopper’s photo stays in the browser and is not stored on the server",
    ],
    body: "Fitting Lab is for trying clothes on, and for sending a prospect a demo room built around their brand.\n\nThere is no single named client in the repo. Which mode is on in the live build, and which brands have seen it: not on this page yet.",
    gallery: [
      shot("Try-on room", "Try-on room", "Phòng thử đồ", "Phòng thử đồ"),
      shot("Catalog in the demo room", "Catalog", "Catalog trong phòng demo", "Catalog"),
      shot("Lead list for a room", "Leads", "Danh sách lead của phòng", "Lead"),
    ],
  },
  "personal-os": {
    summary:
      "A personal operating system for someone running the studio. Tasks, time, money, relationships, and notes sit on one Postgres and open through a versioned REST API. The live build is in demo mode with sample data.",
    tags: ["Personal tools"],
    features: [
      "Tasks: filter, sort, change status, a drag-and-drop board, today, and projects",
      "A REST API for projects and tasks, with validation, pagination, and a health route",
      "A dashboard of counts, the day calendar, progress, and an activity line",
      "A desktop-style app frame, a command palette, and light and dark themes",
      "Two modes: an in-memory demo, or Supabase with a sign-in for the owner and an append-only log",
      "Calendar, finance, relationships, inbox, and notes are read-only previews",
    ],
    body: "Personal OS is a personal data layer for someone running the studio, starting with tasks. The open version uses sample data.\n\nA layer for an AI assistant to read and write, and the API keys: not on this page yet.",
    gallery: [
      shot("Task columns", "Tasks", "Các cột việc", "Việc"),
      shot("A note", "Notes", "Một ghi chú", "Ghi chú"),
      shot("Month calendar", "Calendar", "Lịch tháng", "Lịch"),
    ],
  },
  "crm-van-phong-luat": {
    summary:
      "A CRM for a law firm. Clients and leads, contracts, services, money from contract to payment and invoice, notices, and a dashboard. The client’s name is not on this page.",
    tags: ["CRM"],
    features: [
      "Screens for the dashboard, clients, services, orders, payments, and invoices",
      "Email, expense approval, payroll, notices, users, and permissions",
      "A modular backend: identity, clients, legal, services, finance, messages, and system",
      "Sign-in before permissions and a policy per resource",
      "A few metrics exported to a phone widget",
      "File upload and email",
    ],
    body: "This is a system for a law office, not a public product of the studio. This page does not name the client.\n\nThe interface README calls the frontend a mockup. The backend has a vertical slice for clients. Whether the live build is still the mock or is wired up, and the internal project name: not on this page yet.",
    gallery: [
      shot("Client files", "Clients", "Hồ sơ khách", "Khách hàng"),
      shot("A service agreement", "Contract", "Một hợp đồng dịch vụ", "Hợp đồng"),
      shot("Invoice counts", "Billing", "Số hóa đơn", "Thanh toán"),
    ],
  },
  "ban-ve-live-show": {
    summary:
      "A full ticketing stack for one live show: an event site and checkout, an organiser CRM, and a backend for orders, payment, QR tickets, check-in, and invoices. The show’s name is not on this page.",
    tags: ["Tickets", "CRM"],
    features: [
      "A bilingual event landing, a dark interface, lineup, FAQ, and sponsor marks",
      "Seat picking on a map by tier, a hold countdown, and sign-in",
      "QR bank transfer, reconciliation by webhook, and an emailed ticket with a QR",
      "QR check-in and check-in stats",
      "Organiser CRM: events, tickets, orders, payments, coupons, bulk email, organisation, and users",
      "A multi-tenant backend, a queue, PDF and QR files, and an invoice module",
    ],
    body: "Three parts run together: the page for the audience, the door for the organiser, and the order backend.\n\nBank reconciliation in the code goes through a SePay webhook. Other gateways without an SDK in the dependencies are not listed here.\n\nTicket counts, number of nights, and event photos: not on this page yet.",
    gallery: [
      shot("Bank transfer for an order", "Payment", "Chuyển khoản cho một đơn", "Thanh toán"),
      shot("Order list", "Orders", "Danh sách đơn", "Đơn hàng"),
      shot("QR check-in", "Check-in", "Check-in bằng QR", "Check-in"),
    ],
  },
  howlsticket: {
    summary:
      "An organiser console under the Howlsticket name. The frontend calls an external API. A shared Google sign-in sits in front of several ticket sites.",
    tags: ["Tickets", "Admin"],
    features: [
      "An event dashboard: revenue, tickets by type, check-in, charts, and recent orders",
      "E-invoices: one or a batch, retry, a timeline, PDF and XML download, and a log",
      "Email and password sign-in, token refresh, permissions, two languages, and a dark theme",
      "A central Google sign-in, one redirect for many domains, and a block on unexpected redirects",
    ],
    body: "Howlsticket is a studio product for event organisers. Orders and buyers belong to each event’s client, so this page names no client and shows no live operations photo.\n\nSome screens in the docs are still empty: orders, marketing, check-in reports. Channel revenue in the docs is sample data. How far the real build goes: not on this page yet.",
    gallery: [
      shot("Organiser sign-in", "Sign in", "Đăng nhập ban tổ chức", "Đăng nhập"),
      shot("Invoice list", "Invoices", "Danh sách hóa đơn", "Hóa đơn"),
      shot("Tonight’s event", "Event", "Sự kiện tối nay", "Sự kiện"),
    ],
  },
  "man-led-su-kien": {
    summary:
      "A realtime app for an internal event. A guest picks a name on a tablet in front of the stage. The LED shows that name, a count of days, and a short line.",
    tags: ["Events", "Realtime"],
    features: [
      "A tablet page, name suggestions, full screen, and a send to the main display",
      "A full-screen show page with a 3D and video background and a connection dot",
      "Realtime sync of one shared state",
      "An admin list, a spreadsheet import, and a place to write the line",
    ],
    body: "Someone in front of the stage picks a name. The large screen changes to that person.\n\nThis page does not name the organiser or the guests. The date, the size of the room, and a photo from the night: not on this page yet.",
    gallery: [
      shot("Search for a name", "Find a name", "Tìm một cái tên", "Tìm tên"),
      shot("Admin list of names", "Admin", "Danh sách tên trong quản trị", "Quản trị"),
      shot("A name on the stage screen", "On screen", "Một cái tên trên màn sân khấu", "Trên màn"),
    ],
  },
  "howls-studio": {
    summary:
      "A studio website in two phases. The first talked about the studio and the products in progress. The later one became a shelf of interactive games played with hands and body, with no controller.",
    tags: ["Website"],
    features: [
      "A bilingual landing, a 3D background, and a projects page",
      "An internal tool to scan a QR and compare two documents, then export a report",
      "A project grid filtered by kind of interaction, with video cells",
      "Five games listed: Jump Jump, Hand Hockey, 3D Naked Eye, Live Puzzle, Lucky Draw",
    ],
    body: "Two versions, one after the other. The first introduced the studio and the ticket product. The later one is a shelf of games played with movement.\n\nMarks and photos that belong to a client are not on this page. Whether each game has its own page: not on this page yet.",
    gallery: [
      shot("Two versions of the site", "Two versions", "Hai bản của trang", "Hai bản"),
      shot("Index of games", "Index", "Mục lục game", "Mục lục"),
      shot("One game, full screen", "One game", "Một game, toàn màn hình", "Một game"),
    ],
  },
  "brand-package-crm": {
    summary:
      "An internal console, one source for a brand. Many brands, each with packages, branches, and published versions. Sites below pull a package through a public API with a token.",
    tags: ["Brand", "API"],
    features: [
      "Brand, package, and branch: identity, site layout, products, notices, and the diff between versions",
      "Publish by version, a JSON package that does not change after publish, and a release channel",
      "A consuming site, scoped API keys, webhooks, and a test send",
      "A public API for the manifest, docs, and a try-it panel inside the app",
      "Permissions, an audit log, and a request log",
    ],
    body: "This tool keeps a brand in one place, then other sites pull the published version.\n\nThe external name, and which brands have actually called the API: not on this page yet.",
    gallery: [
      shot("Published versions", "Releases", "Các phiên bản đã phát hành", "Phiên bản"),
      shot("Package API", "API", "API gói", "API"),
      shot("Two brands side by side", "Brands", "Hai brand cạnh nhau", "Brand"),
    ],
  },
  "cua-hang-in-3d": {
    summary:
      "A site for 3D-printed goods, storefront and admin in one repo. An order moves from waiting on payment, to paid, in progress, printing, and delivered. There is an order lookup, an email center, and a report.",
    tags: ["Shop"],
    features: [
      "Search, a product page with variants, a synced cart, sign-in, order history, and order lookup",
      "QR bank transfer, a countdown, and a status refresh; custom orders can collect on delivery or pay later",
      "Admin: counts, orders as a list and a board, customers, and custom orders",
      "An email center: templates, campaigns, and a log",
      "Counter sales, profit and loss, cost campaigns, and order labels",
      "A thank-you page through a tap card, with a signed link",
    ],
    body: "The shop and the admin live in one codebase. An order has a clear path from waiting on payment to delivered.\n\nWhich brand this shop belongs to, and how many real orders it has had: not on this page yet.",
    gallery: [
      shot("Order moving through print", "Order", "Đơn đang đi qua khâu in", "Đơn hàng"),
      shot("Orders at the desk", "Desk", "Đơn trên bàn quản trị", "Bàn quản trị"),
      shot("One piece, ready to print", "Piece", "Một món, sẵn sàng in", "Sản phẩm"),
    ],
  },
  "landing-giai-chay": {
    summary:
      "A landing page for a running race, built on an existing ticket codebase. A 3D background, motion on scroll, and four distances. The repo still carries checkout, check-in, and the dashboard from the original platform.",
    tags: ["Tickets", "Landing"],
    features: [
      "A race page: a 3D opener, an intro, four distance cards, a gallery, and a register call",
      "Smooth scroll and motion when a block enters view",
      "Inherited from the ticket platform: checkout, a payment webhook, ticket email, QR check-in, and a dashboard",
    ],
    body: "This page is an introduction laid on top of a ticket system that already existed. The four distances in the repo are 5K, 10K, 21K, and 42K.\n\nThe README lists a real registration form and a real countdown as not done. Whether the race happened, and whether the ticket flow was used: not on this page yet.",
    gallery: [
      shot("Start, course, and register", "Sections", "Mở đầu, đường chạy, đăng ký", "Các phần"),
      shot("Pick a distance", "Register", "Chọn cự ly", "Đăng ký"),
      shot("The course in one line", "Course", "Đường chạy trên một dòng", "Đường chạy"),
    ],
  },
  "ban-ve-su-kien": {
    summary:
      "One deployment of the ticket platform for a single event. The docs in the repo were copied from the original platform, so what the event was is not recorded here.",
    tags: ["Tickets"],
    features: [
      "A landing, ticket choice, and a seat map",
      "Sign-in through a central door",
      "Payment by webhook, ticket email, and QR check-in",
      "A dashboard for orders, users, and settings",
      "A gate page that opens the event",
    ],
    body: "The same family as the studio’s ticket platform, deployed for one event. This page does not name the event.\n\nWhether it was a show, an artist, or a brand, and the date and ticket count: not on this page yet.",
    gallery: [
      shot("Ticket types", "Tickets", "Các loại vé", "Vé"),
      shot("Order list", "Orders", "Danh sách đơn", "Đơn hàng"),
      shot("Pay for a held seat", "Payment", "Thanh toán một ghế đang giữ", "Thanh toán"),
    ],
  },
  "cuon-album": {
    summary:
      "A tool for tagging people in photos. Step through each photo, pick an avatar, and get suggestions from earlier tags. The gallery filters by person, selects many photos, and downloads them at once.",
    tags: ["Photos"],
    features: [
      "A tagging page: move with the keyboard, suggested avatars, and a progress bar",
      "Gallery: search, filter by avatar, multi-select, and a bulk download with a note",
      "Saved in the browser and as JSON through an API, plus a JSON export",
      "A dark interface that works on a small screen",
    ],
    body: "Cuốn Album marks who appears in each photo, then filters and downloads by person.\n\nWhich occasion the album was for, and whether it was client work: not on this page yet. This page does not use photos of real people.",
    gallery: [
      shot("Tag the person in a photo", "Tag", "Gắn tag cho một ảnh", "Gắn tag"),
      shot("Photos filtered by tag", "Filter", "Ảnh lọc theo tag", "Bộ lọc"),
      shot("Download a tagged set", "Download", "Tải một nhóm đã gắn tag", "Tải về"),
    ],
  },
  "game-kiosk": {
    summary:
      "An offline game kiosk for one event booth. The player is controlled by a webcam and does not need a network while playing. Windows and macOS builds, three stages each. The booth client’s name is not on this page.",
    tags: ["Game", "Offline"],
    features: [
      "Runs offline after the package is copied, opened with one press",
      "Camera control, one person in frame",
      "A waiting screen, booth layout notes, and error handling",
      "A download page for Windows and macOS",
    ],
    body: "A kiosk for an event booth. The public repo only has the download page and the notes. The game source is not in that repo.\n\nThe technology inside the game, the date, the number of plays, and gameplay video: not on this page yet.",
    gallery: [
      shot("A stage in play", "Play", "Một màn đang chơi", "Màn chơi"),
      shot("Windows and Mac downloads", "Download", "Tải bản Windows và Mac", "Tải về"),
      shot("Booth layout", "Booth", "Bố trí booth", "Booth"),
    ],
  },
};

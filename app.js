const SOURCES = {
  guide: {
    label: "Guide to the Imperium PDF",
    url: "guide_to_the_imperium_10_web.pdf",
  },
  history: {
    label: "History of the Galaxy",
    url: "https://twilight-imperium.fandom.com/wiki/History_of_the_Galaxy_(Lore)",
  },
  lore: {
    label: "Lore index",
    url: "https://twilight-imperium.fandom.com/wiki/Lore",
  },
  action: {
    label: "Action Cards",
    url: "https://twilight-imperium.fandom.com/wiki/Action_Cards",
  },
};

const eras = [
  { id: "ancient", label: "Ancient", color: "#9d8ee6" },
  { id: "imperium", label: "Imperium", color: "#e4b45f" },
  { id: "fall", label: "Fall", color: "#d66b5f" },
  { id: "twilight", label: "Twilight", color: "#62b4d9" },
  { id: "awakening", label: "Awakening", color: "#75b66b" },
];

const events = [
  {
    id: "mahact-rule",
    date: "Ancient",
    era: "ancient",
    title: "Mahact dynasties divide the galaxy",
    summary:
      "Before the Lazax, Mahact gene-sorcerer houses rule through cloning, feudal holdings, and technologies later remembered as nearly magical.",
    detail:
      "The oldest record layer is deliberately mythic: a decadent Mahact order, fractured among royal families, leaves a galaxy primed for revolt and terrified of genetic power.",
    factions: ["Mahact"],
    sourceIds: ["guide", "history"],
    map: ["Ixth", "Mecatol Rex"],
  },
  {
    id: "lazax-war",
    date: "Rise",
    era: "ancient",
    title: "The Lazax overthrow the Mahact",
    summary:
      "The Lazax enter history as liberators, defeat the remaining Mahact kings, and convert victory into legitimacy.",
    detail:
      "This is the foundation myth of the Imperium: anti-Mahact liberation becomes the moral claim the Lazax use when they later demand obedience from other civilizations.",
    factions: ["Lazax", "Mahact"],
    sourceIds: ["guide", "history"],
    map: ["Mecatol Rex", "Ixth"],
  },
  {
    id: "mecatol-seat",
    date: "0 I.R.",
    era: "imperium",
    title: "Mecatol Rex becomes the imperial capital",
    summary:
      "The Lazax abandon their lost ancestral world and seat the new empire at Mecatol Rex.",
    detail:
      "Mecatol Rex becomes more than an administrative center. It is the symbol every later contender wants, fears, and interprets differently.",
    factions: ["Lazax", "Winnu"],
    sourceIds: ["guide", "history"],
    map: ["Mecatol Rex"],
  },
  {
    id: "lazax-peace",
    date: "Millennia",
    era: "imperium",
    title: "The long Lazax peace reshapes the Great Races",
    summary:
      "Lazax rule lasts for tens of thousands of years, spreading technology, commerce, medicine, and imperial law.",
    detail:
      "The peace is real, but so are the hierarchies underneath it. Many faction origins are responses to Lazax patronage, restriction, exploitation, or neglect.",
    factions: ["Lazax", "Hacan", "Jol-Nar", "Sol", "Letnev"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Mecatol Rex", "Jord", "Jol", "Arc Prime"],
  },
  {
    id: "forbidden-sciences",
    date: "Age of Dusk",
    era: "imperium",
    title: "Forbidden sciences and imperial margins harden",
    summary:
      "The Lazax ban cloning after the Mahact trauma, while distant peoples and experiments survive at the edges of imperial control.",
    detail:
      "The Yin origin, the Yssaril's resistance, and later L1Z1X claims all sit in this pressure band: imperial law is powerful, but never total.",
    factions: ["Yin", "Yssaril", "L1Z1X", "Lazax"],
    sourceIds: ["guide", "lore"],
    map: ["Darien", "Retillion", "Null"],
  },
  {
    id: "quann-blockade",
    date: "Spark",
    era: "fall",
    title: "Letnev blockade the Quann wormhole",
    summary:
      "Letnev frustration with trade sanctions erupts into a blockade of a crucial wormhole route.",
    detail:
      "Quann turns economic resentment into military crisis. The Lazax are still strong on paper, but the empire can no longer absorb rebellion cleanly.",
    factions: ["Letnev", "Lazax", "Sol"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Quann", "Arc Prime", "Mecatol Rex"],
  },
  {
    id: "sol-letnev-war",
    date: "Twilight begins",
    era: "fall",
    title: "Sol fires on the blockade",
    summary:
      "The Federation of Sol attacks the Letnev position at Quann, escalating a trade crisis into open war.",
    detail:
      "Sol is the youngest Great Race and the first to openly force the imperial crisis into war. The Lazax intervention only alienates both sides.",
    factions: ["Sol", "Letnev", "Lazax"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Jord", "Quann", "Mecatol Rex"],
  },
  {
    id: "hylar-secession",
    date: "Secession",
    era: "fall",
    title: "The Hylar secede",
    summary:
      "The Universities of Jol-Nar break away as the empire loses control of Sol and Letnev.",
    detail:
      "The Hylar secession makes the crisis systemic. With three Great Races in rebellion, the Lazax can no longer frame the conflict as a contained dispute.",
    factions: ["Jol-Nar", "Lazax", "Sol", "Letnev"],
    sourceIds: ["guide", "history"],
    map: ["Jol", "Mecatol Rex"],
  },
  {
    id: "vel-syd",
    date: "Year 72",
    era: "fall",
    title: "Ibna Vel Syd flees with renegade Hylar scientists",
    summary:
      "A Lazax councilor sees the end coming, escapes beyond the borderlands, and erases the route from Mecatol's records.",
    detail:
      "Vel Syd's flight connects the fall of the Lazax to the later L1Z1X claim. The Hall of Cartography burns so thoroughly that the escape becomes legend.",
    factions: ["L1Z1X", "Lazax", "Jol-Nar"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Mecatol Rex", "Null"],
  },
  {
    id: "mecatol-bombardment",
    date: "Collapse",
    era: "fall",
    title: "Mecatol City falls",
    summary:
      "A Sol fleet reaches Mecatol Rex while the imperial fleet is away; the last Lazax emperor dies without a successor.",
    detail:
      "The bombardment breaks the continuity of the throne. After this point the galaxy is no longer arguing over reform. It is fighting over inheritance.",
    factions: ["Sol", "Lazax", "Winnu"],
    sourceIds: ["guide", "history"],
    map: ["Mecatol Rex", "Jord"],
  },
  {
    id: "lazax-extermination",
    date: "+20 years",
    era: "fall",
    title: "The Lazax are hunted from the galaxy",
    summary:
      "The surviving Lazax are exterminated, while the Winnarans remain loyal but powerless.",
    detail:
      "This is the moral wound under modern imperial politics: the throne is empty because its former holders were destroyed, not simply defeated.",
    factions: ["Lazax", "Winnu", "Winnaran Custodians"],
    sourceIds: ["guide", "history"],
    map: ["Mecatol Rex"],
  },
  {
    id: "twilight-wars",
    date: "Centuries",
    era: "twilight",
    title: "The Twilight Wars consume the old order",
    summary:
      "Great Races fight over territory, spite, survival, and the ruins of imperial power.",
    detail:
      "The wars are not one clean campaign. They are a long failure of replacement, with every power too damaged or mistrusted to become the next empire.",
    factions: ["Sol", "Hacan", "Jol-Nar", "Letnev", "Xxcha", "Sardakk N'orr"],
    sourceIds: ["guide", "history"],
    map: ["Mecatol Rex", "Archon Tau", "Jord", "Jol", "Arc Prime"],
  },
  {
    id: "archon-tau",
    date: "Early wars",
    era: "twilight",
    title: "Archon Tau is devastated",
    summary:
      "Letnev occupation and the later fight to retake Archon Tau militarize the Xxcha and scar their home system.",
    detail:
      "For the Xxcha, pacifism survives but innocence does not. Archon Tau becomes the permanent argument for preparedness.",
    factions: ["Xxcha", "Letnev", "Sol"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Archon Tau", "Jord", "Arc Prime"],
  },
  {
    id: "muaat-war-sun",
    date: "War Sun",
    era: "twilight",
    title: "The Gashlai are forced into Hylar weapons work",
    summary:
      "Hylar scientists enslave the Gashlai and turn their labor toward a weapon of unmatched power.",
    detail:
      "The Embers of Muaat enter the broad timeline as both victims and inheritors of a terrible technology that the old empire failed to prevent.",
    factions: ["Muaat", "Jol-Nar", "Sardakk N'orr"],
    sourceIds: ["guide", "history"],
    map: ["Muaat", "Jol"],
  },
  {
    id: "dark-years",
    date: "Dark Years",
    era: "twilight",
    title: "The galaxy retreats inward",
    summary:
      "After centuries of war, economies, cultures, and knowledge collapse; the Great Races withdraw into smaller safe territories.",
    detail:
      "The Dark Years explain why the modern board feels like recolonization. The galaxy is not empty; it is full of abandoned routes, lost colonies, and old consequences.",
    factions: ["All Great Races"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Mecatol Rex", "Quann"],
  },
  {
    id: "rebuilding",
    date: "Awakening",
    era: "awakening",
    title: "Trade, exploration, and old colonies return",
    summary:
      "Millennia later, the major powers recover enough strength to rediscover abandoned systems and reopen routes.",
    detail:
      "This is the playable era taking shape: the old map is being redrawn by scouts, traders, academics, opportunists, and fleets.",
    factions: ["Hacan", "Sol", "Mentak", "Creuss", "Winnaran Custodians"],
    sourceIds: ["guide", "history"],
    map: ["Quann", "Mecatol Rex", "Creuss Gate"],
  },
  {
    id: "l1z1x-return",
    date: "Present",
    era: "awakening",
    title: "The L1Z1X claim the Lazax inheritance",
    summary:
      "Cybernetic heirs from beyond the borderlands appear and assert an ancestral right to the throne.",
    detail:
      "The L1Z1X transform Vel Syd's escape from a footnote into a living succession crisis, dividing even the Winnarans.",
    factions: ["L1Z1X", "Winnaran Custodians", "Hacan", "Yssaril"],
    sourceIds: ["guide", "lore"],
    map: ["Null", "Mecatol Rex"],
  },
  {
    id: "creuss-ixth",
    date: "Old evil",
    era: "awakening",
    title: "The search for Ixth reopens the Mahact story",
    summary:
      "A Creuss-led expedition follows ancient records through Acheron and discovers that Ixth is not paradise.",
    detail:
      "The modern galaxy's hunger for lost advantage awakens the very power the Lazax once built their legitimacy on defeating.",
    factions: ["Creuss", "Mahact"],
    sourceIds: ["guide", "history"],
    map: ["Creuss Gate", "Acheron", "Ixth"],
  },
  {
    id: "new-era",
    date: "Now",
    era: "awakening",
    title: "A new empire becomes possible",
    summary:
      "The Galactic Council regains influence, Mecatol waits, and every faction brings its own memory of what empire costs.",
    detail:
      "The central question is no longer whether someone can seize the throne. It is whether any power can survive what taking it means.",
    factions: ["All Great Races", "Winnaran Custodians"],
    sourceIds: ["guide", "history", "lore"],
    map: ["Mecatol Rex"],
  },
];

const factions = [
  {
    name: "Lazax",
    accent: "#e4b45f",
    text: "Liberators turned emperors, then victims of the succession crisis their own order could not contain.",
  },
  {
    name: "Mahact",
    accent: "#9d8ee6",
    text: "Ancient gene-sorcerer rulers whose return makes the modern scramble feel dangerously cyclical.",
  },
  {
    name: "Sol",
    accent: "#62b4d9",
    text: "Humanity fires the shot at Quann, destroys Mecatol City, and still imagines itself fit to lead.",
  },
  {
    name: "Letnev",
    accent: "#d66b5f",
    text: "Trade sanctions, hunger, and martial ambition make the Barony a primary accelerant of imperial collapse.",
  },
  {
    name: "Jol-Nar",
    accent: "#75b66b",
    text: "Hylar secession breaks the old consensus, while their science leaves consequences from Null to Muaat.",
  },
  {
    name: "Xxcha",
    accent: "#a7c76b",
    text: "Archon Tau turns peacekeepers into armed guardians who remember exactly what submission cost them.",
  },
  {
    name: "Winnaran Custodians",
    accent: "#c8c1af",
    text: "Keepers of Mecatol's ruins, witnesses to the extermination, and reluctant arbiters of imperial legitimacy.",
  },
  {
    name: "L1Z1X",
    accent: "#b3bdc9",
    text: "Vel Syd's escaped Lazax line returns as something changed enough to make inheritance unsettling.",
  },
  {
    name: "Creuss",
    accent: "#7dd0d5",
    text: "Wormhole masters whose search for old secrets cracks open the sealed Mahact past.",
  },
];

const fragments = [
  {
    code: "AC-BASE-001",
    title: "Ancient Burial Sites",
    accent: "#9d8ee6",
    excerpt: "The images depicted a race that Rin had never seen before. Curious.",
    text: "An archaeological fragment about exterminated peoples and buried images: a tiny echo of empire's missing victims.",
  },
  {
    code: "AC-BASE-004",
    title: "Confusing Legal Text",
    accent: "#e4b45f",
    excerpt: "",
    text: "Council procedure becomes a weapon, matching the late-imperial mood where legitimacy is argued as fiercely as territory.",
  },
  {
    code: "AC-BASE-005",
    title: "Bunker",
    accent: "#d66b5f",
    excerpt: "",
    text: "The invasion scene keeps the wars grounded at civilian scale, far below the grand language of fleets and thrones.",
  },
  {
    code: "AC-BASE-010",
    title: "Direct Hit",
    accent: "#62b4d9",
    excerpt: "",
    text: "A ship duel becomes narrative texture for the Twilight Wars: advanced fleets, brief openings, catastrophic endings.",
  },
  {
    code: "AC-BASE-012",
    title: "Diplomacy Rider",
    accent: "#75b66b",
    excerpt: "",
    text: "The agenda phase cards are full of senators, predictions, and leverage, which fits a galaxy trying to legislate over wreckage.",
  },
  {
    code: "AC-CODEX-001",
    title: "Blitz",
    accent: "#b96951",
    excerpt: "T-these weren't meant to be used like this.",
    text: "A field improvisation record: reckless ordnance, desperate pilots, and the gap between design intent and battlefield survival.",
  },
  {
    code: "AC-POK-001",
    title: "Archaeological Expedition",
    accent: "#c8a36e",
    excerpt: "",
    text: "Later expansion flavor keeps returning to tombs, relics, and old codices: the present keeps digging up the past.",
  },
];

const mapNodes = {
  "Mecatol Rex": { x: 0.51, y: 0.5, r: 17, color: "#e4b45f" },
  Ixth: { x: 0.78, y: 0.22, r: 10, color: "#9d8ee6" },
  Acheron: { x: 0.72, y: 0.34, r: 9, color: "#9d8ee6" },
  "Creuss Gate": { x: 0.82, y: 0.62, r: 12, color: "#7dd0d5" },
  Quann: { x: 0.33, y: 0.46, r: 10, color: "#62b4d9" },
  Jord: { x: 0.22, y: 0.64, r: 12, color: "#62b4d9" },
  "Arc Prime": { x: 0.28, y: 0.26, r: 12, color: "#d66b5f" },
  Jol: { x: 0.64, y: 0.72, r: 11, color: "#75b66b" },
  Null: { x: 0.17, y: 0.18, r: 10, color: "#b3bdc9" },
  "Archon Tau": { x: 0.6, y: 0.2, r: 10, color: "#a7c76b" },
  Muaat: { x: 0.76, y: 0.78, r: 10, color: "#d66b5f" },
  Darien: { x: 0.42, y: 0.77, r: 8, color: "#c8c1af" },
  Retillion: { x: 0.42, y: 0.23, r: 8, color: "#75b66b" },
};

const state = {
  era: "all",
  faction: "all",
  search: "",
  selected: events[0].id,
};

const els = {
  eraCount: document.querySelector("#era-count"),
  eventCount: document.querySelector("#event-count"),
  eraFilters: document.querySelector("#era-filters"),
  factionFilter: document.querySelector("#faction-filter"),
  search: document.querySelector("#search"),
  timeline: document.querySelector("#timeline-track"),
  detail: document.querySelector("#event-detail"),
  factionGrid: document.querySelector("#faction-grid"),
  fragmentGrid: document.querySelector("#fragment-grid"),
  map: document.querySelector("#galaxy-map"),
  mapNotes: document.querySelector("#map-notes"),
  starfield: document.querySelector("#starfield"),
};

function sourceLinks(sourceIds) {
  return sourceIds
    .map((id) => {
      const source = SOURCES[id];
      return `<a href="${source.url}">${source.label}</a>`;
    })
    .join(" / ");
}

function eventEra(event) {
  return eras.find((era) => era.id === event.era);
}

function filteredEvents() {
  const query = state.search.trim().toLowerCase();
  return events.filter((event) => {
    const eraMatch = state.era === "all" || event.era === state.era;
    const factionMatch = state.faction === "all" || event.factions.includes(state.faction);
    const haystack = [event.title, event.summary, event.detail, event.date, ...event.factions].join(" ").toLowerCase();
    return eraMatch && factionMatch && (!query || haystack.includes(query));
  });
}

function renderFilters() {
  els.eraFilters.innerHTML = [
    `<button class="chip ${state.era === "all" ? "active" : ""}" type="button" data-era="all">All</button>`,
    ...eras.map(
      (era) =>
        `<button class="chip ${state.era === era.id ? "active" : ""}" type="button" data-era="${era.id}">${era.label}</button>`,
    ),
  ].join("");

  const factionNames = [...new Set(events.flatMap((event) => event.factions))]
    .filter((name) => !name.startsWith("All"))
    .sort((a, b) => a.localeCompare(b));
  els.factionFilter.innerHTML = [
    `<option value="all">All factions</option>`,
    ...factionNames.map((name) => `<option value="${name}">${name}</option>`),
  ].join("");
  els.factionFilter.value = state.faction;
}

function renderTimeline() {
  const list = filteredEvents();
  if (!list.some((event) => event.id === state.selected)) {
    state.selected = list[0]?.id ?? events[0].id;
  }

  els.timeline.innerHTML = list.length
    ? list
        .map((event) => {
          const era = eventEra(event);
          return `
            <button class="timeline-card ${state.selected === event.id ? "active" : ""}" type="button" data-event="${event.id}" style="--accent:${era.color}">
              <span class="timeline-date">${event.date}</span>
              <span class="timeline-body">
                <h3>${event.title}</h3>
                <p>${event.summary}</p>
                <span class="tags">${event.factions.map((faction) => `<span class="tag">${faction}</span>`).join("")}</span>
              </span>
            </button>
          `;
        })
        .join("")
    : `<p class="source-note">No entries match those filters yet.</p>`;

  renderDetail();
  drawMap();
}

function renderDetail() {
  const event = events.find((item) => item.id === state.selected) ?? filteredEvents()[0] ?? events[0];
  const era = eventEra(event);
  els.detail.style.setProperty("--accent", era.color);
  els.detail.innerHTML = `
    <div class="date">${event.date} / ${era.label}</div>
    <h3>${event.title}</h3>
    <p>${event.detail}</p>
    <div class="tags">${event.factions.map((faction) => `<span class="tag">${faction}</span>`).join("")}</div>
    <p><strong>Sources:</strong> ${sourceLinks(event.sourceIds)}</p>
  `;
}

function renderFactions() {
  els.factionGrid.innerHTML = factions
    .map(
      (faction) => `
        <article class="faction-card" style="--accent:${faction.accent}">
          <h3>${faction.name}</h3>
          <p>${faction.text}</p>
          <span class="tag">${events.filter((event) => event.factions.includes(faction.name)).length} timeline links</span>
        </article>
      `,
    )
    .join("");
}

function renderFragments() {
  els.fragmentGrid.innerHTML = fragments
    .map(
      (fragment) => `
        <article class="fragment-card" style="--accent:${fragment.accent}">
          <span class="archive-code">${fragment.code}</span>
          <h3>${fragment.title}</h3>
          ${
            fragment.excerpt
              ? `<blockquote>${fragment.excerpt}</blockquote>`
              : `<div class="quote-placeholder">Exact flavor text slot ready for local/owned card text.</div>`
          }
          <p>${fragment.text}</p>
          <a class="tag source-tag" href="${SOURCES.action.url}">Action card lore snippet</a>
        </article>
      `,
    )
    .join("");
}

function drawMap() {
  const canvas = els.map;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const selected = events.find((event) => event.id === state.selected) ?? events[0];
  const highlighted = new Set(selected.map);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(10, 11, 9, 0.98)";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(217, 168, 76, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 40; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 40; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(217, 168, 76, 0.16)";
  for (let ring = 1; ring < 5; ring += 1) {
    ctx.beginPath();
    ctx.ellipse(width * 0.51, height * 0.5, ring * 86, ring * 45, -0.18, 0, Math.PI * 2);
    ctx.stroke();
  }

  Object.entries(mapNodes).forEach(([name, node]) => {
    const x = node.x * width;
    const y = node.y * height;
    ctx.beginPath();
    ctx.strokeStyle = highlighted.has(name) ? node.color : "rgba(242, 239, 229, 0.11)";
    ctx.lineWidth = highlighted.has(name) ? 2.5 : 1;
    ctx.moveTo(width * 0.51, height * 0.5);
    ctx.lineTo(x, y);
    ctx.stroke();
  });

  Object.entries(mapNodes).forEach(([name, node]) => {
    const x = node.x * width;
    const y = node.y * height;
    const active = highlighted.has(name);
    ctx.beginPath();
    ctx.fillStyle = active ? node.color : "rgba(174, 183, 179, 0.42)";
    ctx.shadowColor = active ? node.color : "transparent";
    ctx.shadowBlur = active ? 22 : 0;
    ctx.arc(x, y, active ? node.r + 3 : node.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = active ? "#f2efe5" : "rgba(242, 239, 229, 0.58)";
    ctx.font = "700 13px Inter, system-ui, sans-serif";
    ctx.fillText(name, x + node.r + 8, y + 4);
  });

  els.mapNotes.innerHTML = selected.map
    .map((name) => {
      const node = mapNodes[name];
      return `
        <div class="map-note" style="--accent:${node?.color ?? "#e4b45f"}">
          <strong>${name}</strong>
          <span>${selected.title}</span>
        </div>
      `;
    })
    .join("");
}

function runStarfield() {
  const canvas = els.starfield;
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.min(170, Math.floor(window.innerWidth / 7)) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.3,
      a: Math.random() * 0.75 + 0.2,
      drift: Math.random() * 0.15 + 0.03,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    stars.forEach((star) => {
      star.y += star.drift;
      if (star.y > window.innerHeight + 4) star.y = -4;
      ctx.beginPath();
      ctx.fillStyle = `rgba(242, 239, 229, ${star.a})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  resize();
  tick();
}

function bindEvents() {
  els.eraFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-era]");
    if (!button) return;
    state.era = button.dataset.era;
    renderFilters();
    renderTimeline();
  });

  els.factionFilter.addEventListener("change", (event) => {
    state.faction = event.target.value;
    renderTimeline();
  });

  els.search.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderTimeline();
  });

  els.timeline.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event]");
    if (!button) return;
    state.selected = button.dataset.event;
    renderTimeline();
  });
}

function init() {
  els.eraCount.textContent = eras.length;
  els.eventCount.textContent = events.length;
  renderFilters();
  renderTimeline();
  renderFactions();
  renderFragments();
  bindEvents();
  runStarfield();
}

init();

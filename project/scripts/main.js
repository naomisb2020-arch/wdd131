const teamMembers = [
  {
    name: "Naomi Serrano Bravo",
    role: "Project Leader",
    summary: "Supervises each stage of project development, assists across technical areas, distributes tasks, and coordinates team members."
  },
  {
    name: "Marcos da Silva",
    role: "Control Programming Lead",
    summary: "Develops and implements control programming logic for automated system operation."
  },
  {
    name: "Pedro Salviano",
    role: "Commissioning Lead",
    summary: "Coordinates and supervises final testing of plant equipment and systems across project stages."
  },
  {
    name: "Rafael Gabriel",
    role: "Electrical Diagrams Lead",
    summary: "Reviews, updates, and maintains electrical schematics and drawings based on field modifications across project stages."
  },
  {
    name: "Nataly Freire",
    role: "Evidence & Technical Reports Lead",
    summary: "Compiles, drafts, and organizes progress reports, test protocols, and technical results across project stages."
  },
  {
    name: "Maria Elenita",
    role: "Photo Evidence Lead",
    summary: "Documents and classifies visual records of equipment condition, assembly, and testing across project stages."
  },
  {
    name: "Viviane Lanza",
    role: "Document Control Lead",
    summary: "Tracks pending and completed documents, maintains filing order, and ensures on-time deliverables across project stages."
  }
];

const systemComponents = [
  {
    id: "plc-unit",
    name: "SIMATIC S7-1500 PLC (Siemens)",
    category: "controller",
    signalType: "Digital & Analog I/O",
    description: "High-performance modular programmable logic controller (PLC) designed to automate complex industrial machines and processes, featuring fast processing, built-in diagnostics, and high expansion capability."
  },
  {
    id: "psu-rail",
    name: "24V DC Power Supply & Breakers",
    category: "controller",
    signalType: "Power & Protection",
    description: "Provides regulated control voltage with overcurrent protection and clear circuit isolation."
  },
  {
    id: "prox-sensor",
    name: "Inductive & Capacitive Proximity Sensors",
    category: "sensors",
    signalType: "Digital Input (24V)",
    description: "Detects workpieces and supports material sorting through control logic: the inductive sensor detects metal parts, while the capacitive sensor detects any material type."
  },
  {
    id: "limit-switch",
    name: "Reed Switch Sensor",
    category: "sensors",
    signalType: "Digital Input (NO/NC)",
    description: "Detects workpieces along the sorting chute to track item counts by material type."
  },
  {
    id: "solenoid-valve",
    name: "Directional Solenoid Valves",
    category: "actuators",
    signalType: "Digital Output",
    description: "Switches pneumatic or fluid actuation paths commanded by controller output channels."
  },
  {
    id: "estop-circuit",
    name: "Emergency Stop",
    category: "actuators",
    signalType: "Safety & Signaling",
    description: "Can be triggered in an emergency to immediately halt the conveyor belt and de-energize actuator operation."
  }
];

const evidenceRecords = [
  {
    id: "panel-wiring",
    title: "Control Panel & Terminal Bus",
    category: "wiring",
    badge: "WIRING & ELECTRICAL",
    image: "images/evidence-wiring.jpg",
    alt: "Terminal blocks X1 to X7, TVS surge protection, and labeled wiring inside the control panel",
    notes: "Verified continuity, ferrule crimping, and separation between 24V power and signal lines. Installed TVS P6KE36CA surge protection (1D3, 1D5) and wired terminal blocks X1–X7 with isolated GND per Labtrix XP1712 schematics."
  },
  {
    id: "sensor-check",
    title: "Sensor Detection & Signal Test",
    category: "sensors",
    badge: "TESTING & SENSORS",
    image: "images/evidence-sensors.jpg",
    alt: "Inductive and capacitive proximity sensors on the sorting plant",
    notes: "Calibrated inductive and capacitive sensors for metal vs. plastic detection, verified alignment, and confirmed Schneider RMCL55BD analog isolation modules (2U1, 2U4) for 0–10V / 4–20mA speed signals."
  },
  {
    id: "cycle-verification",
    title: "Automated Cycle & Safety Interlock",
    category: "testing",
    badge: "TESTING & INTERLOCK",
    image: "images/evidence-cycle.jpg",
    alt: "Pneumatic cylinders, safety relays, and material sorting ramps",
    notes: "Verified sequence logic, timers, shift tracking, emergency stop de-energization with relays 11KA/13KA, cylinder stroke times, and piece routing to sorting ramps."
  }
];

const STORAGE_FILTER_KEY = "autocontrol_selected_category";
const STORAGE_NOTES_KEY = "autocontrol_technical_notes";

function toggleNavigation() {
  const toggleBtn = document.querySelector("#navToggle");
  const navMenu = document.querySelector("#primaryNav");

  if (!toggleBtn || !navMenu) {
    return;
  }

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    toggleBtn.setAttribute("aria-expanded", `${nextState}`);
    navMenu.classList.toggle("is-open", nextState);
  });
}

function setupLogoModal() {
  const openBtn = document.querySelector("#logoZoomBtn");
  const modal = document.querySelector("#logoModal");
  const closeBtn = document.querySelector("#closeLogoModal");

  if (!openBtn || !modal || !closeBtn) {
    return;
  }

  openBtn.addEventListener("click", () => {
    modal.showModal();
  });

  closeBtn.addEventListener("click", () => {
    modal.close();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}

function renderTeamMembers() {
  const teamContainer = document.querySelector("#teamList");
  if (!teamContainer) {
    return;
  }

  teamContainer.innerHTML = teamMembers
    .map((member) => {
      return `
        <article class="member-card">
          <span class="role-badge">${member.role}</span>
          <h3>${member.name}</h3>
          <p>${member.summary}</p>
        </article>
      `;
    })
    .join("");
}

function getCategoryLabel(category) {
  if (category === "controller") {
    return "Controller & Power";
  }
  if (category === "sensors") {
    return "Sensors";
  }
  if (category === "actuators") {
    return "Actuators & Safety";
  }
  return "All Categories";
}

function renderComponents(selectedCategory) {
  const grid = document.querySelector("#componentsGrid");
  const statusEl = document.querySelector("#componentStatus");

  if (!grid || !statusEl) {
    return;
  }

  const filteredItems =
    selectedCategory === "all"
      ? systemComponents
      : systemComponents.filter((item) => item.category === selectedCategory);

  const label = getCategoryLabel(selectedCategory);

  if (filteredItems.length === 0) {
    statusEl.textContent = `No components found for ${label}.`;
    grid.innerHTML = `<p>No matching items available.</p>`;
    return;
  }

  statusEl.textContent = `Showing ${filteredItems.length} component(s) in ${label}.`;

  grid.innerHTML = filteredItems
    .map((item) => {
      return `
        <article class="component-card">
          <span class="role-badge">${item.signalType}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </article>
      `;
    })
    .join("");
}

function setActiveFilterButton(selectedCategory) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const isMatch = btn.dataset.category === selectedCategory;
    btn.classList.toggle("is-active", isMatch);
  });
}

function setupCategoryFilters() {
  const buttons = document.querySelectorAll(".filter-btn[data-category]");
  if (buttons.length === 0) {
    return;
  }

  const savedCategory = localStorage.getItem(STORAGE_FILTER_KEY) || "all";
  setActiveFilterButton(savedCategory);
  renderComponents(savedCategory);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenCategory = btn.dataset.category || "all";
      localStorage.setItem(STORAGE_FILTER_KEY, chosenCategory);
      setActiveFilterButton(chosenCategory);
      renderComponents(chosenCategory);
    });
  });
}

function renderEvidence(selectedFilter) {
  const grid = document.querySelector("#evidenceGrid");
  const statusEl = document.querySelector("#evidenceStatus");

  if (!grid || !statusEl) {
    return;
  }

  const list =
    selectedFilter === "all"
      ? evidenceRecords
      : evidenceRecords.filter((record) => record.category === selectedFilter);

  statusEl.textContent = `Displaying ${list.length} evidence record(s).`;

  grid.innerHTML = list
    .map((record, index) => {
      const lazyAttr = index > 0 ? `loading="lazy"` : "";
      return `
        <article class="info-card">
          <img
            class="evidence-img"
            src="${record.image}"
            alt="${record.alt}"
            width="800"
            height="533"
            ${lazyAttr}
          >
          <span class="role-badge">${record.badge}</span>
          <h3>${record.title}</h3>
          <p>${record.notes}</p>
        </article>
      `;
    })
    .join("");
}

function setupEvidenceFilters() {
  const buttons = document.querySelectorAll("[data-evidence-filter]");
  if (buttons.length === 0) {
    return;
  }

  renderEvidence("all");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filterValue = btn.dataset.evidenceFilter || "all";
      renderEvidence(filterValue);
    });
  });
}

function loadSavedNotes() {
  const raw = localStorage.getItem(STORAGE_NOTES_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveNotesToStorage(notesArray) {
  localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notesArray));
}

function renderSavedNotes() {
  const listEl = document.querySelector("#savedNotesList");
  const countEl = document.querySelector("#notesCountStatus");

  if (!listEl || !countEl) {
    return;
  }

  const notes = loadSavedNotes();
  countEl.textContent = `Total saved notes: ${notes.length}`;

  if (notes.length === 0) {
    listEl.innerHTML = `<p>No technical notes saved yet. Use the form to add one.</p>`;
    return;
  }

  listEl.innerHTML = notes
    .map((entry) => {
      return `
        <article class="note-card">
          <span class="role-badge">${entry.topic}</span>
          <h3>${entry.author}</h3>
          <p>${entry.summary}</p>
        </article>
      `;
    })
    .join("");
}

function setupNotesForm() {
  const form = document.querySelector("#technicalNoteForm");
  const clearBtn = document.querySelector("#clearNotesBtn");
  const feedbackEl = document.querySelector("#formFeedback");

  if (!form || !feedbackEl) {
    return;
  }

  renderSavedNotes();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const authorInput = document.querySelector("#authorName");
    const topicInput = document.querySelector("#noteTopic");
    const summaryInput = document.querySelector("#noteSummary");

    const author = authorInput ? authorInput.value.trim() : "";
    const topic = topicInput ? topicInput.value.trim() : "";
    const summary = summaryInput ? summaryInput.value.trim() : "";

    if (!author || !topic || !summary) {
      feedbackEl.textContent = `Please complete all fields before saving.`;
      return;
    }

    const updatedNotes = [
      { author, topic, summary },
      ...loadSavedNotes()
    ];

    saveNotesToStorage(updatedNotes);
    renderSavedNotes();
    form.reset();
    feedbackEl.textContent = `Note saved locally under "${topic}".`;
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_NOTES_KEY);
      renderSavedNotes();
      feedbackEl.textContent = `All saved notes were cleared from localStorage.`;
    });
  }
}

toggleNavigation();
setupLogoModal();
renderTeamMembers();
setupCategoryFilters();
setupEvidenceFilters();
setupNotesForm();
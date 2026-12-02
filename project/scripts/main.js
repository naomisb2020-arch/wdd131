const teamMembers = [
  {
    name: "Member 1 — Control & Logic",
    role: "Control Sequence & Testing",
    summary: "Structured the automation sequence, state conditions, and functional test checklist."
  },
  {
    name: "Member 2 — Electrical & Panel",
    role: "Power Distribution & Wiring",
    summary: "Organized circuit protection, terminal blocks, cable routing, and signal continuity checks."
  },
  {
    name: "Member 3 — Field & Assembly",
    role: "Sensors, Actuators & Documentation",
    summary: "Mounted field devices, verified mechanical alignment, and compiled technical evidence."
  }
];

const systemComponents = [
  {
    id: "plc-unit",
    name: "Main Logic Controller",
    category: "controller",
    signalType: "Digital & Analog I/O",
    description: "Executes sequence logic, timers, and safety interlock conditions based on field inputs."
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
    name: "Inductive Proximity Sensors",
    category: "sensors",
    signalType: "Digital Input (24V)",
    description: "Detects metallic part presence and position without physical contact during cycle steps."
  },
  {
    id: "limit-switch",
    name: "End-of-Stroke Limit Switches",
    category: "sensors",
    signalType: "Digital Input (NC/NO)",
    description: "Confirms mechanical stroke limits and prevents over-travel during actuator movement."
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
    name: "Emergency Stop & Status Beacon",
    category: "actuators",
    signalType: "Safety & Signaling",
    description: "Halts hazardous output motion immediately when triggered and displays clear system states."
  }
];

const evidenceRecords = [
  {
    id: "panel-wiring",
    title: "Control Panel & Terminal Bus",
    category: "wiring",
    image: "images/evidence-wiring.jpg",
    alt: "Organized terminal blocks and labeled conductors inside the control enclosure",
    notes: "Verified conductor continuity, ferrule crimping, and clear separation between power and signal lines."
  },
  {
    id: "sensor-check",
    title: "Sensor Detection & Signal Test",
    category: "testing",
    image: "images/evidence-sensors.jpg",
    alt: "Testing sensor actuation and controller input indicators on the bench",
    notes: "Confirmed target sensing distance and input indicator response before enabling actuator outputs."
  },
  {
    id: "cycle-verification",
    title: "Automated Cycle & Safety Interlock",
    category: "testing",
    image: "images/evidence-cycle.jpg",
    alt: "Verifying automated sequence steps and safety stop response",
    notes: "Tested step transitions, timer holds, and emergency stop de-energization across complete cycles."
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
          <span class="role-badge">${record.category}</span>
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
renderTeamMembers();
setupCategoryFilters();
setupEvidenceFilters();
setupNotesForm();
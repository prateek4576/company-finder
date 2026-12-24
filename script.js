"use strict";

const PAGE_SIZE = 24;
const MAX_SEARCH_LENGTH = 150;
const THEME_STORAGE_KEY = "company-finder-theme";

// Sample CSV used only when user clicks "Load sample dataset"
const SAMPLE_CSV = [
  "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr",
  "U72900MH2018PTC312456,Aurora Cloud Technologies Private Limited,Aurora Softwares Pvt Ltd,Maharashtra,2018-04-12,Active,25000000",
  "U62011KA2020PTC139874,Northstar FinTech Solutions Private Limited,,Karnataka,2020-09-03,Active,12000000",
  "U45200DL2015PTC284110,Horizon Urban Infrastructure Limited,Horizon Builders Pvt Ltd,Delhi,2015-02-22,Under Liquidation,8500000",
  "U74999TN2012PTC087654,Bluewave Logistics India Private Limited,,Tamil Nadu,2012-11-18,Strike Off,1500000",
  "U24230GJ2016PTC091234,Verdant Biotech Labs Private Limited,Greenleaf Pharma Pvt Ltd,Gujarat,2016-06-30,Active,42000000",
  "U72200HR2019PTC078912,Apex Robotics & Automation Private Limited,,Haryana,2019-01-15,Amalgamated,18500000",
].join("\n");

const elements = {
  searchForm: document.getElementById("search-form"),
  searchFeedback: document.getElementById("search-feedback"),
  search: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  searchField: document.getElementById("search-field-filter"),
  state: document.getElementById("state-filter"),
  status: document.getElementById("status-filter"),
  reset: document.getElementById("reset-filters"),
  emptyReset: document.getElementById("empty-reset"),
  loadDemo: document.getElementById("load-demo"),
  upload: document.getElementById("csv-upload"),
  themeToggle: document.getElementById("theme-toggle"),
  themeColorMeta: document.querySelector('meta[name="theme-color"]'),
  total: document.getElementById("total-companies"),
  statusDot: document.getElementById("status-dot"),
  datasetStatus: document.getElementById("dataset-status"),
  resultCount: document.getElementById("result-count"),
  summary: document.getElementById("results-summary"),
  grid: document.getElementById("results-grid"),

// Company details modal
companyModal: document.getElementById("company-modal"),
companyModalTitle: document.getElementById("company-modal-title"),
companyModalSubtitle: document.getElementById("company-modal-subtitle"),
companyModalContent: document.getElementById("company-modal-content"),
companyModalSource: document.getElementById("company-modal-source"),
companyModalClose: document.getElementById("company-modal-close"),
companyModalDone: document.getElementById("company-modal-done"),

  empty: document.getElementById("empty-state"),
  emptyMessage: document.getElementById("empty-message"),
  loadMore: document.getElementById("load-more"),
  resultsSection: document.querySelector(".results-section"),
  toastRegion: document.getElementById("toast-region"),
};

let companies = [];
let visibleLimit = PAGE_SIZE;
let sourceName = "companies.csv";
let submittedQuery = "";
let hasSubmittedSearch = false;
let isSearchDirty = true;

// Store the card that opened the modal
let lastFocusedCard = null;

// Search result highlighting
let searchHighlightTimer = null;
let searchHighlightActive = false;

const SEARCH_HIGHLIGHT_DURATION = 3000; 

// =========================================
// TOAST NOTIFICATIONS (replaces alert())
// =========================================
function showToast(message, kind = "info") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.dataset.kind = kind;
  toast.textContent = message;
  elements.toastRegion.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    window.setTimeout(() => toast.remove(), 220);
  }, 3200);
}

// =========================================
// DARK / LIGHT THEME
// =========================================
function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (error) {
    // Ignore storage restrictions
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  elements.themeToggle.innerHTML = isDark
    ? `<svg viewBox="0 0 24 24" aria-hidden="true">
         <circle cx="12" cy="12" r="4"/>
         <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
       </svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">
         <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"/>
       </svg>`;

  elements.themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.title = isDark
    ? "Switch to light mode"
    : "Switch to dark mode";

  if (elements.themeColorMeta) {
    elements.themeColorMeta.content = isDark ? "#080a0f" : "#f4f6fb";
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch (error) {
    // Ignore storage restrictions
  }
}

// =========================================
// CSV PARSING
// =========================================
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  if (rows.length < 2) {
    throw new Error("The CSV file does not contain any company records.");
  }

  const headers = rows[0].map((header) =>
    header
      .replace(/^\uFEFF/, "")
      .trim()
      .toLowerCase(),
  );

  return rows
    .slice(1)
    .map((cells) => {
      const record = {};
      headers.forEach((header, index) => {
        record[header] = (cells[index] || "").trim();
      });
      return {
        company_number:
          record.company_number ||
          record.cin ||
          record.registration_number ||
          "",
        name: record.name || record.company_name || "",
        old_name:
          record.old_name || record.previous_name || record.former_name || "",
        state: record.state || record.registered_state || "",
        incorporated:
          record.incorporated ||
          record.date_of_incorporation ||
          record.incorporation_date ||
          "",
        status: record.status || record.company_status || "",
        paid_up_capital_inr:
          record.paid_up_capital_inr || record.paid_up_capital || "",
      };
    })
    .filter((company) => company.name || company.company_number);
}

// =========================================
// FUZZY SEARCH & SCORING
// =========================================
function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeTokens(value) {
  const aliases = {
    pvt: "private",
    ltd: "limited",
    co: "company",
    corp: "corporation",
  };
  return normalize(value)
    .split(" ")
    .filter(Boolean)
    .map((token) => aliases[token] || token);
}

function compact(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > Math.max(a.length, b.length) * 0.55) {
    return Math.max(a.length, b.length);
  }

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost,
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

function scoreField(query, fieldValue, fieldWeight = 1) {
  const field = normalize(fieldValue);
  if (!field) return 0;
  const queryText = normalize(query);
  if (!queryText) return 0;
  if (field === queryText) return 1200 * fieldWeight;
  if (field.includes(queryText)) {
    return (1000 + (queryText.length / field.length) * 30) * fieldWeight;
  }

  const queryCompact = compact(query);
  const fieldCompact = compact(fieldValue);
  if (queryCompact.length >= 5 && fieldCompact.includes(queryCompact)) {
    return 980 * fieldWeight;
  }

  const queryTokens = normalizeTokens(query);
  const fieldTokens = normalizeTokens(fieldValue);
  if (!queryTokens.length) return 0;

  const tokenScores = queryTokens.map((queryToken) => {
    let best = 0;
    for (const candidate of fieldTokens) {
      if (candidate === queryToken) return 1;
      if (queryToken.length < 4 || candidate.length < 4) continue;
      const score = similarity(queryToken, candidate);
      const threshold =
        Math.min(queryToken.length, candidate.length) <= 5 ? 0.7 : 0.62;
      if (score >= threshold && score > best) best = score;
    }
    return best;
  });

  if (tokenScores.some((score) => score === 0)) {
    if (queryTokens.length === 1 && queryTokens[0].length >= 5) {
      const best = Math.max(
        0,
        ...fieldTokens.map((token) => similarity(queryTokens[0], token)),
      );
      return best >= 0.64 ? (650 + best * 100) * fieldWeight : 0;
    }
    return 0;
  }

  const average =
    tokenScores.reduce((sum, score) => sum + score, 0) / tokenScores.length;
  return (700 + average * 160) * fieldWeight;
}


function getMatchScore(company, query, searchField = "all") {
  if (!query.trim()) return 1;

  // Search only within the selected field
  switch (searchField) {

    case "name":
      return scoreField(query, company.name, 1);

    case "old_name":
      return scoreField(query, company.old_name, 0.97);

    case "company_number":
      return scoreField(query, company.company_number, 1.04);

    // Default: search across all fields
    case "all":
    default:
      return Math.max(
        scoreField(query, company.name, 1),
        scoreField(query, company.old_name, 0.97),
        scoreField(query, company.company_number, 1.04),
      );
  }
}


// =========================================
// FORMATTING & RENDERING
// =========================================
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function formatDate(value) {
  if (!value) return "Not listed";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatCurrency(value) {
  const number = Number(String(value || "").replace(/[,₹\s]/g, ""));
  if (!Number.isFinite(number) || !value) return "Not listed";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(number);
}

function statusClass(status) {
  const key = normalize(status).replace(/ /g, "-");
  if (key === "active") return "status-active";
  if (key === "strike-off") return "status-strike-off";
  if (key === "amalgamated") return "status-amalgamated";
  if (key === "under-liquidation") return "status-under-liquidation";
  return "status-other";
}

function fillFilters() {
  const states = [
    ...new Set(companies.map((c) => c.state).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
  const statuses = [
    ...new Set(companies.map((c) => c.status).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  elements.state.innerHTML =
    '<option value="">All states</option>' +
    states
      .map(
        (value) =>
          `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`,
      )
      .join("");

  elements.status.innerHTML =
    '<option value="">All statuses</option>' +
    statuses
      .map(
        (value) =>
          `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`,
      )
      .join("");
}


// =========================================
// SEARCH MATCH HIGHLIGHTING
// =========================================

// Find matching words within a company field.
// Supports exact, partial, abbreviated and fuzzy matches.
function getTokenHighlightRanges(value, query) {
  const source = String(value ?? "");
  const queryTokens = normalizeTokens(query);

  if (!source || !queryTokens.length) return [];

  const fieldTokens = [];
  const tokenPattern = /[\p{L}\p{N}]+/gu;

  for (const match of source.matchAll(tokenPattern)) {
    const normalized = normalizeTokens(match[0])[0];

    if (normalized) {
      fieldTokens.push({
        token: normalized,
        start: match.index,
        end: match.index + match[0].length
      });
    }
  }

  const ranges = [];

  for (const queryToken of queryTokens) {

    // Exact or partial word matches
    const directMatches = fieldTokens.filter(item =>
      item.token === queryToken ||
      item.token.includes(queryToken)
    );

    if (directMatches.length) {
      ranges.push(...directMatches.map(item => ({
        start: item.start,
        end: item.end
      })));

      continue;
    }

    // Find the closest fuzzy-matched word
    let bestMatch = null;
    let bestScore = 0;

    for (const candidate of fieldTokens) {
      if (queryToken.length < 4 || candidate.token.length < 4) {
        continue;
      }

      const score = similarity(queryToken, candidate.token);

      const threshold =
        Math.min(queryToken.length, candidate.token.length) <= 5
          ? 0.70
          : 0.62;

      if (score >= threshold && score > bestScore) {
        bestScore = score;
        bestMatch = candidate;
      }
    }

    // Match the single-word fuzzy fallback used by scoreField()
    if (
      !bestMatch &&
      queryTokens.length === 1 &&
      queryToken.length >= 5
    ) {
      for (const candidate of fieldTokens) {
        const score = similarity(queryToken, candidate.token);

        if (score >= 0.64 && score > bestScore) {
          bestScore = score;
          bestMatch = candidate;
        }
      }
    }

    if (bestMatch) {
      ranges.push({
        start: bestMatch.start,
        end: bestMatch.end
      });
    }
  }

  return mergeHighlightRanges(ranges);
}


// Find partial matches inside company numbers.
// For example, searching 312456 highlights only those digits.
function getCompactHighlightRanges(value, query) {
  const source = String(value ?? "");

  const compactQuery = normalize(query).replace(/[^a-z0-9]/g, "");

  if (!source || !compactQuery) return [];

  let compactSource = "";
  const positions = [];

  for (let index = 0; index < source.length;) {
    const character = String.fromCodePoint(
      source.codePointAt(index)
    );

    const start = index;
    const end = index + character.length;

    const normalized = character
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    for (const char of normalized) {
      if (/[a-z0-9]/.test(char)) {
        compactSource += char;
        positions.push({ start, end });
      }
    }

    index = end;
  }

  const ranges = [];
  let fromIndex = 0;

  while (fromIndex < compactSource.length) {
    const foundIndex = compactSource.indexOf(
      compactQuery,
      fromIndex
    );

    if (foundIndex === -1) break;

    const first = positions[foundIndex];
    const last = positions[foundIndex + compactQuery.length - 1];

    ranges.push({
      start: first.start,
      end: last.end
    });

    fromIndex = foundIndex + compactQuery.length;
  }

  return mergeHighlightRanges(ranges);
}


// Merge overlapping highlight ranges
function mergeHighlightRanges(ranges) {
  if (!ranges.length) return [];

  const sorted = [...ranges].sort(
    (a, b) => a.start - b.start
  );

  const merged = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const previous = merged[merged.length - 1];

    if (current.start < previous.end) {
      previous.end = Math.max(previous.end, current.end);
    } else {
      merged.push({ ...current });
    }
  }

  return merged;
}


// Safely highlight matching text without injecting raw CSV content
function highlightText(value, query, isCompanyNumber = false) {
  const source = String(value ?? "");

  if (!searchHighlightActive || !query) {
    return escapeHTML(source);
  }

  const ranges = isCompanyNumber
    ? getCompactHighlightRanges(source, query)
    : getTokenHighlightRanges(source, query);

  if (!ranges.length) {
    return escapeHTML(source);
  }

  let result = "";
  let lastIndex = 0;

  for (const range of ranges) {
    result += escapeHTML(
      source.slice(lastIndex, range.start)
    );

    result += `<mark class="search-highlight">${
      escapeHTML(source.slice(range.start, range.end))
    }</mark>`;

    lastIndex = range.end;
  }

  result += escapeHTML(source.slice(lastIndex));

  return result;
}


// Remove highlighting after the specified duration
function removeSearchHighlightMarkup() {
  elements.grid
    .querySelectorAll(".search-highlight")
    .forEach(mark => {
      mark.replaceWith(
        document.createTextNode(mark.textContent || "")
      );
    });
}


// Stop an existing highlighting timer
function stopSearchHighlight() {
  window.clearTimeout(searchHighlightTimer);

  searchHighlightTimer = null;
  searchHighlightActive = false;

  removeSearchHighlightMarkup();
}


// Start a fresh three-second highlighting period
function startSearchHighlight() {
  window.clearTimeout(searchHighlightTimer);

  searchHighlightActive = true;

  // Render cards with highlighted matching words
  render();

  searchHighlightTimer = window.setTimeout(() => {
    searchHighlightActive = false;

    removeSearchHighlightMarkup();

    searchHighlightTimer = null;
  }, SEARCH_HIGHLIGHT_DURATION);
}


function renderCard(company, index) {
  const highlightQuery = searchHighlightActive
    ? submittedQuery
    : "";

  const companyName = highlightText(
    company.name || "Name not listed",
    highlightQuery
  );

  const oldName = company.old_name
    ? `<p class="old-name">
         <strong>Previously:</strong>
         ${highlightText(company.old_name, highlightQuery)}
       </p>`
    : "";

  const companyNumber = highlightText(
    company.company_number || "Not listed",
    highlightQuery,
    true
  );

  return `
    <article
  class="company-card"
  data-company-index="${companies.indexOf(company)}"
  tabindex="0"
  aria-haspopup="dialog"
  aria-label="Open full details for ${escapeHTML(company.name || "company")}"
  style="animation-delay:${Math.min(index * 24, 240)}ms"
>

      <div class="card-topline">
        <h3 class="company-name">${companyName}</h3>

        <span class="status-badge ${statusClass(company.status)}">
          ${escapeHTML(company.status || "Status not listed")}
        </span>
      </div>

      ${oldName}

      <div class="company-number-row">
        <span class="company-number-label">COMPANY NO.</span>

        <span class="company-number">${companyNumber}</span>

        ${
          company.company_number
            ? `<button class="copy-button" type="button"
                data-copy="${escapeHTML(company.company_number)}"
                aria-label="Copy company number"
                title="Copy company number">

                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="8" y="8" width="12" height="12" rx="2"/>
                  <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>
                </svg>

              </button>`
            : ""
        }
      </div>

      <div class="card-details">
        <div class="detail-item">
          <span class="detail-label">Registered state</span>
          <span class="detail-value">${escapeHTML(company.state || "Not listed")}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">Incorporated</span>
          <span class="detail-value">${escapeHTML(formatDate(company.incorporated))}</span>
        </div>

        <div class="detail-item">
          <span class="detail-label">Paid-up capital</span>
          <span class="detail-value">${escapeHTML(formatCurrency(company.paid_up_capital_inr))}</span>
        </div>
      </div>

    </article>`;
}


// =========================================
// COMPANY DETAILS MODAL
// =========================================

// Generate an individual detail field
function renderModalDetail(label, value, fullWidth = false) {
  return `
    <div class="modal-detail ${fullWidth ? "modal-detail-wide" : ""}">

      <span class="modal-detail-label">
        ${escapeHTML(label)}
      </span>

      <strong class="modal-detail-value">
        ${escapeHTML(value || "Not listed")}
      </strong>

    </div>
  `;
}


// Generate complete company information
function renderCompanyModal(company) {

  const companyName = company.name || "Name not listed";

  const status = company.status || "Status not listed";

  return `

    <!-- Company status -->
    <div class="modal-status-row">

      <span class="status-badge ${statusClass(company.status)}">
        ${escapeHTML(status)}
      </span>

      <span class="modal-record-type">
        Company record
      </span>

    </div>


    <!-- Section 1: Company Identity -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">01</span>

        <div>
          <h3>Company Identity</h3>
          <p>Basic information about the company</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Current Company Name",
          company.name
        )}

        ${renderModalDetail(
          "Previous Company Name",
          company.old_name || "No previous name listed"
        )}

      </div>

    </section>


    <!-- Section 2: Registration Information -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">02</span>

        <div>
          <h3>Registration Details</h3>
          <p>Official company registration information</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Company Number (CIN)",
          company.company_number
        )}

        ${renderModalDetail(
          "Registered State",
          company.state
        )}

        ${renderModalDetail(
          "Date of Incorporation",
          formatDate(company.incorporated)
        )}

        ${renderModalDetail(
          "Company Status",
          company.status
        )}

      </div>

    </section>


    <!-- Section 3: Financial Information -->
    <section class="modal-detail-section">

      <div class="modal-section-heading">

        <span class="modal-section-number">03</span>

        <div>
          <h3>Financial Information</h3>
          <p>Available financial details from the dataset</p>
        </div>

      </div>

      <div class="modal-detail-grid">

        ${renderModalDetail(
          "Paid-up Capital",
          formatCurrency(company.paid_up_capital_inr),
          true
        )}

      </div>

    </section>

  `;
}


// Open the company details modal
function openCompanyModal(company, triggerCard) {

  if (!company || !elements.companyModal) return;

  // Remember the selected card
  lastFocusedCard = triggerCard || null;

  // Update modal heading
  elements.companyModalTitle.textContent =
    company.name || "Company Details";

  // Show company number in subtitle
  elements.companyModalSubtitle.textContent =
    company.company_number
      ? `Company Number: ${company.company_number}`
      : "Complete company information";

  // Populate company information
  elements.companyModalContent.innerHTML =
    renderCompanyModal(company);

  // Show source CSV filename
  elements.companyModalSource.textContent = sourceName;

  // Open modal using native dialog API
  if (!elements.companyModal.open) {
    elements.companyModal.showModal();
  }

}


// Close company details modal
function closeCompanyModal() {

  if (elements.companyModal.open) {
    elements.companyModal.close();
  }

}




function getFilteredCompanies() {
  const query = submittedQuery;

  // New search field selection
  const selectedSearchField = elements.searchField.value || "all";

  const selectedState = elements.state.value;
  const selectedStatus = elements.status.value;

  return companies
    .map((company) => ({
      company,
      score: getMatchScore(
        company,
        query,
        selectedSearchField
      )
    }))
    .filter((item) => item.score > 0)
    .filter(
      (item) =>
        !selectedState ||
        item.company.state === selectedState
    )
    .filter(
      (item) =>
        !selectedStatus ||
        item.company.status === selectedStatus
    )
    .sort((a, b) => {
      if (query && b.score !== a.score) {
        return b.score - a.score;
      }

      return a.company.name.localeCompare(b.company.name);
    })
    .map((item) => item.company);
}


function setSearchFeedback(message = "", kind = "info") {
  elements.searchFeedback.textContent = message;
  if (message) {
    elements.searchFeedback.dataset.kind = kind;
    elements.searchFeedback.hidden = false;
  } else {
    elements.searchFeedback.hidden = true;
    delete elements.searchFeedback.dataset.kind;
  }
}

function renderSearchPrompt() {
  const pendingSearch = hasSubmittedSearch && isSearchDirty;
  elements.resultsSection.setAttribute("aria-busy", "false");
  elements.resultCount.textContent = "Ready";
  elements.summary.textContent = pendingSearch
    ? "Your updated search has not been submitted yet."
    : `Search ${companies.length.toLocaleString("en-IN")} company records to find matching companies.`;

  elements.grid.innerHTML = "";
  elements.grid.hidden = true;
  elements.empty.hidden = false;
  elements.empty.querySelector("h3").textContent = "Ready to search";
  elements.emptyMessage.textContent = pendingSearch
    ? "Click Search or press Enter to view the updated company results."
    : "Enter a company name, previous name, or company number, then click Search or press Enter.";

  elements.empty.querySelector(".try-next").hidden = true;
  elements.emptyReset.hidden = true;
  elements.loadDemo.hidden = true;
  elements.loadMore.hidden = true;
  elements.clearSearch.hidden = !elements.search.value;
}

function render() {
  if (!companies.length) return;
  if (!hasSubmittedSearch || isSearchDirty) {
    renderSearchPrompt();
    return;
  }

  const filtered = getFilteredCompanies();
  const shown = filtered.slice(0, visibleLimit);
const hasFilters = Boolean(
  elements.searchField.value !== "all" ||
  elements.state.value ||
  elements.status.value
);

  elements.resultsSection.setAttribute("aria-busy", "false");
  elements.resultCount.textContent = filtered.length.toLocaleString("en-IN");

  const filterText = hasFilters ? " after applying the selected filters" : "";
  elements.summary.textContent =
    `Showing ${shown.length.toLocaleString("en-IN")} of ` +
    `${filtered.length.toLocaleString("en-IN")} matching ` +
    `${filtered.length === 1 ? "company" : "companies"} ` +
    `for "${submittedQuery}"${filterText}.`;

  elements.grid.innerHTML = shown.map(renderCard).join("");
  elements.empty.hidden = filtered.length !== 0;
  elements.grid.hidden = filtered.length === 0;
  elements.loadMore.hidden = filtered.length <= shown.length;
  elements.loadMore.textContent = `Load more companies (${(filtered.length - shown.length).toLocaleString("en-IN")} remaining) ↓`;
  elements.clearSearch.hidden = !elements.search.value;

  if (filtered.length === 0) {
    elements.empty.querySelector("h3").textContent =
      "No matching companies found";
    elements.emptyMessage.textContent =
      "We couldn't find a matching company. Please check the spelling or try broadening your filters.";
    elements.empty.querySelector(".try-next").hidden = false;
    elements.emptyReset.hidden = false;
    elements.loadDemo.hidden = true;
  }
}

function resetFilters() {
  elements.searchField.value = "all";
  elements.state.value = "";
  elements.status.value = "";

  visibleLimit = PAGE_SIZE;

  render();
}

function clearSearchAndFilters() {
  stopSearchHighlight();
  elements.search.value = "";
elements.searchField.value = "all";
elements.state.value = "";
elements.status.value = "";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
  render();
  elements.search.focus();
}

function setCompanies(text, fileName) {
    stopSearchHighlight();
  const parsed = parseCSV(text);
  if (!parsed.length) {
    throw new Error("No company records were found in this CSV file.");
  }

  companies = parsed;
  sourceName = fileName || "companies.csv";
  elements.search.value = "";
  elements.state.value = "";
  elements.status.value = "";
  elements.searchField.value = "all";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");

  elements.total.textContent = companies.length.toLocaleString("en-IN");
  elements.datasetStatus.textContent = `Loaded from ${sourceName}`;
  elements.statusDot.classList.remove("is-idle");
  elements.loadDemo.hidden = true;
  fillFilters();
  render();
}

async function loadDefaultCSV() {
  try {
    const response = await fetch("./companies.csv");
    if (!response.ok) throw new Error("Could not load companies.csv.");
    const text = await response.text();
    setCompanies(text, "companies.csv");
  } catch (error) {
    elements.resultsSection.setAttribute("aria-busy", "false");
    elements.total.textContent = "—";
    elements.datasetStatus.textContent = "CSV not loaded";
    elements.statusDot.classList.add("is-idle");
    elements.resultCount.textContent = "Unavailable";
    elements.summary.textContent =
      "Select a CSV file or load the sample dataset to start searching.";
    elements.grid.hidden = true;
    elements.empty.hidden = false;
    elements.empty.querySelector("h3").textContent =
      "No company CSV loaded yet";
    elements.emptyMessage.textContent =
      "Keep companies.csv in the same folder as index.html, use “Replace CSV” above, or try the built-in sample dataset.";
    elements.empty.querySelector(".try-next").hidden = true;
    elements.emptyReset.hidden = true;
    elements.loadDemo.hidden = false;
  }
}

// =========================================
// EVENT LISTENERS
// =========================================
elements.search.addEventListener("beforeinput", (event) => {
  if (!event.inputType?.startsWith("insert")) return;
  if (typeof event.data !== "string") return;

  const start = elements.search.selectionStart ?? elements.search.value.length;
  const end = elements.search.selectionEnd ?? elements.search.value.length;
  const nextLength =
    elements.search.value.length - (end - start) + event.data.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  }
});

elements.search.addEventListener("paste", (event) => {
  const pastedText = event.clipboardData?.getData("text/plain") || "";
  const start = elements.search.selectionStart ?? elements.search.value.length;
  const end = elements.search.selectionEnd ?? elements.search.value.length;
  const nextLength =
    elements.search.value.length - (end - start) + pastedText.length;

  if (nextLength > MAX_SEARCH_LENGTH) {
    event.preventDefault();
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  }
});

elements.search.addEventListener("input", () => {
  stopSearchHighlight();
  isSearchDirty = true;
  elements.clearSearch.hidden = !elements.search.value;

  if (elements.search.value.length > MAX_SEARCH_LENGTH) {
    elements.search.value = elements.search.value.slice(0, MAX_SEARCH_LENGTH);
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
  } else if (hasSubmittedSearch) {
    setSearchFeedback(
      "Search text changed. Click Search or press Enter to update results.",
      "info",
    );
  } else {
    setSearchFeedback("");
  }

  render();
});

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!companies.length) {
    showToast("Please load a CSV file or sample dataset first.", "error");
    return;
  }

  const rawQuery = elements.search.value;
  const query = rawQuery.trim();

  if (rawQuery.length > MAX_SEARCH_LENGTH) {
    setSearchFeedback(
      "Search is limited to 150 characters. Please shorten your query.",
      "error",
    );
    return;
  }

  if (!query) {
    submittedQuery = "";
    hasSubmittedSearch = false;
    isSearchDirty = true;
    visibleLimit = PAGE_SIZE;
    render();
    setSearchFeedback("Please enter a company name to search.", "error");
    elements.search.focus();
    return;
  }

  submittedQuery = query;
  hasSubmittedSearch = true;
  isSearchDirty = false;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
startSearchHighlight();
});

elements.clearSearch.addEventListener("click", () => {
  stopSearchHighlight();
  elements.search.value = "";
  submittedQuery = "";
  hasSubmittedSearch = false;
  isSearchDirty = true;
  visibleLimit = PAGE_SIZE;
  setSearchFeedback("");
  render();
  elements.search.focus();
});

function handleFilterChange() {
  visibleLimit = PAGE_SIZE;
  render();
}

elements.state.addEventListener("change", handleFilterChange);
elements.status.addEventListener("change", handleFilterChange);
elements.reset.addEventListener("click", resetFilters);
elements.searchField.addEventListener(
  "change",
  handleFilterChange
);
elements.emptyReset.addEventListener("click", clearSearchAndFilters);

elements.loadDemo.addEventListener("click", () => {
  try {
    setCompanies(SAMPLE_CSV, "sample-companies.csv");
    showToast("Sample dataset loaded (6 companies).", "success");
    elements.search.focus();
  } catch (error) {
    showToast(`Unable to load sample dataset: ${error.message}`, "error");
  }
});

// Fixed duplicate listener: increments by PAGE_SIZE once per click
elements.loadMore.addEventListener("click", () => {
  visibleLimit += PAGE_SIZE;
  render();
});


elements.grid.addEventListener("click", async (event) => {

  // ---------------------------------------
  // 1. Handle copy company number
  // ---------------------------------------

  const copyButton = event.target.closest("[data-copy]");

  if (copyButton) {

    const value = copyButton.dataset.copy;

    const originalIcon =
      copyButton.dataset.originalIcon || copyButton.innerHTML;

    copyButton.dataset.originalIcon = originalIcon;

    try {
      await navigator.clipboard.writeText(value);

      copyButton.innerHTML =
        '<span aria-hidden="true">✓</span>';

      copyButton.classList.add("copied");

      copyButton.setAttribute(
        "aria-label",
        "Company number copied"
      );

      copyButton.title = "Copied";

      showToast(
        "Company number copied to clipboard.",
        "success"
      );

      window.clearTimeout(copyButton.copyResetTimer);

      copyButton.copyResetTimer = window.setTimeout(() => {

        copyButton.innerHTML = originalIcon;
        copyButton.classList.remove("copied");

        copyButton.setAttribute(
          "aria-label",
          "Copy company number"
        );

        copyButton.title = "Copy company number";

        delete copyButton.dataset.originalIcon;
        delete copyButton.copyResetTimer;

      }, 1300);

    } catch (error) {

      showToast(
        "Copy is not available in this browser.",
        "error"
      );

    }

    // Important: Do not open the modal after copying
    return;
  }


  // ---------------------------------------
  // 2. Handle company card click
  // ---------------------------------------

  const card = event.target.closest(
    ".company-card[data-company-index]"
  );

  if (!card) return;

  const companyIndex = Number(card.dataset.companyIndex);

  const company = companies[companyIndex];

  if (!company) return;

  openCompanyModal(company, card);

});


// Open company details using keyboard
elements.grid.addEventListener("keydown", (event) => {

  const card = event.target.closest(
    ".company-card[data-company-index]"
  );

  // Only handle keyboard activation when the card itself is focused
  if (!card || event.target !== card) return;

  if (event.key === "Enter" || event.key === " ") {

    event.preventDefault();

    const companyIndex = Number(card.dataset.companyIndex);

    const company = companies[companyIndex];

    if (company) {
      openCompanyModal(company, card);
    }

  }

});

// =========================================
// MODAL CLOSE EVENTS
// =========================================


// Close using header close button
elements.companyModalClose.addEventListener("click", () => {
  closeCompanyModal();
});


// Close using footer close button
elements.companyModalDone.addEventListener("click", () => {
  closeCompanyModal();
});


// Close by clicking outside the modal
elements.companyModal.addEventListener("click", (event) => {

  if (event.target !== elements.companyModal) return;

  const rect = elements.companyModal.getBoundingClientRect();

  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedOutside) {
    closeCompanyModal();
  }

});


// Restore keyboard focus after closing
elements.companyModal.addEventListener("close", () => {

  if (lastFocusedCard && lastFocusedCard.isConnected) {
    lastFocusedCard.focus();
  }

  lastFocusedCard = null;

});

elements.upload.addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    setCompanies(text, file.name);
    showToast(
      `Loaded ${companies.length.toLocaleString("en-IN")} records from ${file.name}.`,
      "success",
    );
  } catch (error) {
    showToast(`Unable to read this CSV: ${error.message}`, "error");
  } finally {
    elements.upload.value = "";
  }
});

elements.themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// Initialize
applyTheme(getSavedTheme());
const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
loadDefaultCSV();

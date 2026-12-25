# Company Finder Redesign

_Source: Gemini_  
_Link: <https://gemini.google.com/app/6b5e073b9b139d5d>_  

## Human

_Dec 23, 2026, 6:48 PM_

<!doctype html>  
<html lang="en">  
  <head>  
    <meta charset="UTF-8" />  
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />  
    <meta name="theme-color" content="#f5f7fb" />  
    <meta  
      name="description"  
      content="Search and explore company records by name, previous name or company number."  
    />  
    <title>Company Finder</title>  
    <link rel="stylesheet" href="style.css" />  
    <script src="script.js" defer></script>  
  </head>  
  <body>  
    <header class="topbar">  
      <a class="brand" href="#top" aria-label="Company Finder home">  
        <span class="brand-mark" aria-hidden="true">C</span>  
        <span class="brand-name">Company<span>Finder</span></span>  
      </a>  
      <div class="topbar-right">  
        <button  
          id="theme-toggle"  
          class="theme-toggle"  
          type="button"  
          aria-label="Switch to dark mode"  
          aria-pressed="false"  
          title="Switch to dark mode"  
        >  
          <svg viewBox="0 0 24 24" aria-hidden="true">  
            <path  
              d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"  
            />  
          </svg>  
        </button>  
        <!-- <span class="local-indicator"><span class="indicator-dot"></span> Local company database</span> -->  
        <label  
          class="upload-button"  
          for="csv-upload"  
          title="Load a different CSV file"  
        >  
          <svg viewBox="0 0 24 24" aria-hidden="true">  
            <path  
              d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3"  
            />  
          </svg>  
          <span>Replace CSV</span>  
        </label>  
        <input  
          id="csv-upload"  
          class="visually-hidden"  
          type="file"  
          accept=".csv,text/csv"  
        />  
      </div>  
    </header>

    <main id="top" class="page-shell">  
      <section class="hero" aria-labelledby="page-title">  
        <div class="hero-copy">  
          <div class="eyebrow">  
            <span class="eyebrow-line"></span> COMPANY DIRECTORY  
          </div>  
          <h1 id="page-title">  
            Find the right company.<br /><span>Without the guesswork.</span>  
          </h1>  
          <p class="hero-description">  
            Search by company name, previous name or company number. Even a  
            small spelling mistake won't get in your way.  
          </p>  
        </div>  
        <aside class="dataset-card" aria-label="Dataset summary">  
          <div class="dataset-icon" aria-hidden="true">  
            <svg viewBox="0 0 24 24">  
              <path  
                d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8 7h8M8 11h8M8 15h5"  
              />  
            </svg>  
          </div>  
          <div>  
            <div class="dataset-number" id="total-companies">—</div>  
            <div class="dataset-label">companies in this dataset</div>  
          </div>  
          <div class="dataset-divider"></div>  
          <div class="dataset-foot">  
            <span class="indicator-dot"></span  
            ><span id="dataset-status">Loading company records…</span>  
          </div>  
        </aside>  
      </section>

      <section  
        id="search-section"  
        class="search-panel"  
        aria-label="Search and filter companies"  
      >  
        <label class="search-label" for="search-input">  
          Search companies  
        </label>

        <!-- Click-to-search form -->  
        <form id="search-form" class="search-box" novalidate>  
          <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">  
            <circle cx="10.8" cy="10.8" r="6.8" />  
            <path d="m16 16 4.2 4.2" />  
          </svg>

          <input  
            id="search-input"  
            type="search"  
            maxlength="150"  
            autocomplete="off"  
            spellcheck="false"  
            placeholder="Try a company name, old name or company number…"  
            aria-describedby="search-hint search-feedback"  
          />

          <!-- Clear search button -->  
          <button  
            id="clear-search"  
            class="clear-search"  
            type="button"  
            aria-label="Clear search"  
            title="Clear search"  
            hidden  
          >  
            ✕  
          </button>

          <!-- Search submit button -->  
          <button id="search-submit" class="search-submit" type="submit">  
            <svg viewBox="0 0 24 24" aria-hidden="true">  
              <circle cx="10.8" cy="10.8" r="6.8" />  
              <path d="m16 16 4.2 4.2" />  
            </svg>  
            <span>Search</span>  
          </button>  
        </form>

        <!-- Search validation and feedback -->  
        <p  
          id="search-feedback"  
          class="search-feedback"  
          role="status"  
          aria-live="polite"  
          hidden  
        ></p>

        <p id="search-hint" class="search-hint">  
          Results appear after you click Search or press Enter. Spelling  
          mistakes are okay — similar matches will be shown too.  
        </p>

        <div class="filter-row">  
          <div class="filter-group">  
            <label for="state-filter">State</label>  
            <div class="select-wrap">  
              <select id="state-filter">  
                <option value="">All states</option>  
              </select>  
              <svg viewBox="0 0 24 24" aria-hidden="true">  
                <path d="m7 10 5 5 5-5" />  
              </svg>  
            </div>  
          </div>  
          <div class="filter-group">  
            <label for="status-filter">Company status</label>  
            <div class="select-wrap">  
              <select id="status-filter">  
                <option value="">All statuses</option>  
              </select>  
              <svg viewBox="0 0 24 24" aria-hidden="true">  
                <path d="m7 10 5 5 5-5" />  
              </svg>  
            </div>  
          </div>  
          <button id="reset-filters" class="reset-button" type="button">  
            <svg viewBox="0 0 24 24" aria-hidden="true">  
              <path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" />  
            </svg>  
            Reset filters  
          </button>  
        </div>  
      </section>

      <section class="results-section" aria-live="polite" aria-busy="true">  
        <div class="results-heading">  
          <div>  
            <div class="results-title-row">  
              <h2>Company results</h2>  
              <span id="result-count" class="result-count">Loading…</span>  
            </div>  
            <p id="results-summary" class="results-summary">  
              Getting your company directory ready.  
            </p>  
          </div>  
          <div class="results-note">  
            <span class="note-check">✓</span> Search checks current and previous  
            names  
          </div>  
        </div>

        <div id="results-grid" class="results-grid"></div>

        <div id="empty-state" class="empty-state" hidden>  
          <div class="empty-icon" aria-hidden="true">  
            <svg viewBox="0 0 24 24">  
              <circle cx="10.5" cy="10.5" r="6.5" />  
              <path d="m15.5 15.5 4 4M8 10.5h5" />  
            </svg>  
          </div>  
          <h3>No companies found</h3>  
          <p id="empty-message">  
            We couldn't find a company matching that search.  
          </p>  
          <div class="try-next">  
            <strong>Things to try next</strong>  
            <ul>  
              <li>Check the spelling, or search with fewer letters.</li>  
              <li>Try an old company name or part of the company number.</li>  
              <li>Clear one or both filters to broaden your results.</li>  
            </ul>  
          </div>  
          <button id="empty-reset" class="primary-button" type="button">  
            Clear search and filters  
          </button>  
        </div>

        <div class="load-more-wrap">  
          <button id="load-more" class="load-more-button" type="button" hidden>  
            Load more companies <span aria-hidden="true">↓</span>  
          </button>  
        </div>  
      </section>  
    </main>

    <footer class="site-footer" id="site-footer">  
      <div class="footer-inner">  
        <div class="footer-grid">  
          <!-- Brand Section -->  
          <div class="footer-brand">  
            <a href="#top" class="footer-logo">  
              <span class="footer-logo-mark">C</span>  
              <span class="footer-logo-name">Company<span>Finder</span></span>  
            </a>

            <p class="footer-description">  
              Find the right company without the guesswork. Search company  
              records using current names, previous names or company numbers  
              with ease.  
            </p>

            <!-- Social Media Links -->  
            <div class="footer-socials">  
              <a  
                href="https://github.com/prateek4576"  
                class="footer-social-link"  
                target="_blank"  
                rel="noopener noreferrer"  
                aria-label="GitHub"  
                title="GitHub"  
              >  
                <svg viewBox="0 0 24 24" aria-hidden="true">  
                  <path  
                    d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.3 0C5.6 1.6 4.4 2 4.4 2a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.6 1.1-.5 2.1V21"  
                  />  
                </svg>  
              </a>

              <a  
                href="https://www.linkedin.com/in/prateek-jangir-software-developer/"  
                class="footer-social-link"  
                target="_blank"  
                rel="noopener noreferrer"  
                aria-label="LinkedIn"  
                title="LinkedIn"  
              >  
                <svg viewBox="0 0 24 24" aria-hidden="true">  
                  <path  
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"  
                  />  
                  <rect x="2" y="9" width="4" height="12" />  
                  <circle cx="4" cy="4" r="2" />  
                </svg>  
              </a>  
            </div>  
          </div>

          <!-- Quick Links -->  
          <!-- Quick Links -->  
          <div class="footer-column">  
            <h3>Quick Links</h3>

            <a href="#top">Home</a>  
            <a href="#search-section">Search Companies</a>  
            <a href="#results-grid">Company Results</a>  
            <a href="#site-footer">About</a>  
          </div>

          <!-- Search Tools -->  
          <div class="footer-column">  
            <h3>Explore Directory</h3>

            <a href="#search-section">Search by Company Name</a>  
            <a href="#search-section">Search by Old Name</a>  
            <a href="#search-section">Search by Company Number</a>  
            <a href="#search-section">Filter by State</a>  
            <a href="#search-section">Filter by Status</a>

            <label class="footer-link" for="csv-upload"> Replace CSV </label>  
          </div>

          <!-- Contact and Data -->  
          <div class="footer-column footer-contact">  
            <h3>Contact & Information</h3>

            <p>Have questions or suggestions? Feel free to get in touch.</p>

            <a href="mailto:prateekjangir4576@gmail.com" class="footer-email">  
              <svg viewBox="0 0 24 24" aria-hidden="true">  
                <rect x="3" y="5" width="18" height="14" rx="2" />  
                <path d="m3 7 9 6 9-6" />  
              </svg>  
              prateekjangir4576@gmail.com  
            </a>

            <div class="footer-data-info">  
              <span class="footer-data-dot"></span>  
              <span>  
                Company data is loaded from your selected CSV and stays in this  
                browser session.  
              </span>  
            </div>  
          </div>  
        </div>

        <!-- Bottom Footer -->  
        <div class="footer-bottom">  
          <p class="footer-copyright">  
            © <span id="footer-year">2026</span> Company Finder. All rights  
            reserved.  
          </p>

          <p class="footer-bottom-note">Built for easier company discovery.</p>

          <a href="#top" class="footer-back-top">  
            Back to top

            <svg viewBox="0 0 24 24" aria-hidden="true">  
              <path d="M12 19V5m-7 7 7-7 7 7" />  
            </svg>  
          </a>  
        </div>  
      </div>  
    </footer>

    <noscript  
      ><div class="noscript-message">  
        Please enable JavaScript to use Company Finder.  
      </div></noscript  
    >  
  </body>  
</html>

@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap");

:root {  
  --page: #f5f7fb;  
  --surface: #ffffff;  
  --surface-soft: #f8faff;  
  --ink: #172033;  
  --muted: #65718a;  
  --muted-light: #8d97aa;  
  --line: #e6eaf1;  
  --accent: #4259d7;  
  --accent-dark: #3348bd;  
  --accent-soft: #eef1ff;  
  --green: #16835d;  
  --green-soft: #eaf7f1;  
  --amber: #a96512;  
  --amber-soft: #fff5e6;  
  --red: #b84747;  
  --red-soft: #fff0ef;  
  --violet: #7654b5;  
  --violet-soft: #f3effb;  
  --shadow: 0 12px 36px rgba(31, 48, 91, 0.055);  
  --radius: 18px;  
}

- {  
  box-sizing: border-box;  
}  
html {  
  scroll-behavior: smooth;  
}  
body {  
  margin: 0;  
  background: var(--page);  
  color: var(--ink);  
  font-family:  
    "DM Sans",  
    -apple-system,  
    BlinkMacSystemFont,  
    "Segoe UI",  
    sans-serif;  
  font-size: 15px;  
  line-height: 1.5;  
  -webkit-font-smoothing: antialiased;  
}  
button,  
input,  
select {  
  font: inherit;  
}  
button,  
select,  
label {  
  -webkit-tap-highlight-color: transparent;  
}  
button:focus-visible,  
input:focus-visible,  
select:focus-visible,  
a:focus-visible,  
.upload-button:focus-within {  
  outline: 3px solid rgba(66, 89, 215, 0.22);  
  outline-offset: 2px;  
}

.topbar {  
  position: sticky;  
  top: 0;  
  z-index: 1000;

  height: 66px;  
  padding: 0 max(28px, calc((100vw - 1180px) / 2));

  display: flex;  
  align-items: center;  
  justify-content: space-between;

  border-bottom: 1px solid #e9edf4;  
  background: rgba(255, 255, 255, 0.88);

  /* Smooth glass effect */  
  backdrop-filter: blur(12px);  
  -webkit-backdrop-filter: blur(12px);  
}  
.brand {  
  display: inline-flex;  
  align-items: center;  
  gap: 11px;  
  text-decoration: none;  
  color: inherit;  
}  
.brand-mark {  
  width: 36px;  
  height: 36px;  
  display: grid;  
  place-items: center;  
  border-radius: 11px;  
  background: var(--accent);  
  color: #fff;  
  font-family: "Manrope", sans-serif;  
  font-size: 20px;  
  font-weight: 800;  
  box-shadow: 0 5px 12px rgba(66, 89, 215, 0.22);  
}  
.brand-name {  
  font-family: "Manrope", sans-serif;  
  font-size: 17px;  
  letter-spacing: -0.65px;  
  font-weight: 800;  
}  
.brand-name span {  
  color: var(--accent);  
}  
.topbar-right {  
  display: flex;  
  align-items: center;  
  gap: 22px;  
}  
/* Dark / Light theme toggle button */  
.theme-toggle {  
  width: 38px;  
  height: 38px;  
  display: grid;  
  place-items: center;  
  flex: 0 0 auto;  
  border: 1px solid var(--line);  
  border-radius: 10px;  
  color: #34405a;  
  background: #ffffff;  
  cursor: pointer;  
  transition: all 0.18s ease;  
}

.theme-toggle svg {  
  width: 19px;  
  height: 19px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}

.theme-toggle:hover {  
  border-color: #c4ccef;  
  background: #f0f3ff;  
  color: var(--accent);  
}

.local-indicator {  
  display: flex;  
  align-items: center;  
  gap: 8px;  
  color: var(--muted);  
  font-size: 12px;  
  font-weight: 600;  
}  
.indicator-dot {  
  width: 7px;  
  height: 7px;  
  border-radius: 50%;  
  display: inline-block;  
  background: #1eaa75;  
  box-shadow: 0 0 0 3px rgba(30, 170, 117, 0.11);  
  flex: 0 0 auto;  
}  
.upload-button {  
  display: inline-flex;  
  align-items: center;  
  justify-content: center;  
  gap: 8px;  
  padding: 9px 13px;  
  border: 1px solid var(--line);  
  border-radius: 10px;  
  background: #fff;  
  color: #34405a;  
  font-size: 12px;  
  font-weight: 700;  
  cursor: pointer;  
  transition: 0.18s ease;  
}  
.upload-button:hover {  
  border-color: #c4ccef;  
  background: #f9faff;  
  color: var(--accent);  
}  
.upload-button svg {  
  width: 15px;  
  height: 15px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}  
.visually-hidden {  
  position: absolute;  
  width: 1px;  
  height: 1px;  
  padding: 0;  
  margin: -1px;  
  overflow: hidden;  
  clip: rect(0, 0, 0, 0);  
  white-space: nowrap;  
  border: 0;  
}

.page-shell {  
  width: min(1180px, calc(100% - 56px));  
  margin: 0 auto;  
}  
.hero {  
  display: flex;  
  align-items: center;  
  justify-content: space-between;  
  gap: 36px;  
  padding: 58px 0 38px;  
}  
.hero-copy {  
  max-width: 690px;  
}  
.eyebrow {  
  display: flex;  
  align-items: center;  
  gap: 9px;  
  margin-bottom: 14px;  
  color: var(--accent);  
  font-size: 10px;  
  font-weight: 800;  
  letter-spacing: 1.7px;  
}  
.eyebrow-line {  
  width: 19px;  
  height: 2px;  
  border-radius: 3px;  
  background: var(--accent);  
}  
h1,  
h2,  
h3,  
p {  
  margin-top: 0;  
}  
h1 {  
  margin-bottom: 13px;  
  font-family: "Manrope", sans-serif;  
  font-size: clamp(34px, 4.2vw, 49px);  
  line-height: 1.13;  
  letter-spacing: -2.3px;  
  font-weight: 800;  
}  
h1 span {  
  color: var(--accent);  
}  
.hero-description {  
  max-width: 610px;  
  margin-bottom: 0;  
  color: var(--muted);  
  font-size: 15px;  
  line-height: 1.75;  
}  
.dataset-card {  
  width: 247px;  
  flex: 0 0 247px;  
  padding: 18px 19px 15px;  
  border: 1px solid #e8ebf3;  
  border-radius: 16px;  
  background: var(--surface);  
  box-shadow: var(--shadow);  
}  
.dataset-icon {  
  width: 34px;  
  height: 34px;  
  display: grid;  
  place-items: center;  
  margin-bottom: 11px;  
  border-radius: 10px;  
  background: var(--accent-soft);  
  color: var(--accent);  
}  
.dataset-icon svg {  
  width: 19px;  
  height: 19px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.7;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}  
.dataset-number {  
  font-family: "Manrope", sans-serif;  
  font-size: 26px;  
  font-weight: 800;  
  line-height: 1.15;  
  letter-spacing: -0.8px;  
}  
.dataset-label {  
  margin-top: 3px;  
  color: var(--muted);  
  font-size: 12px;  
}  
.dataset-divider {  
  height: 1px;  
  margin: 14px 0 11px;  
  background: var(--line);  
}  
.dataset-foot {  
  display: flex;  
  align-items: center;  
  gap: 8px;  
  color: #63708a;  
  font-size: 11px;  
  font-weight: 600;  
}

.search-panel {  
  padding: 23px 25px 20px;  
  border: 1px solid #e6eaf2;  
  border-radius: var(--radius);  
  background: var(--surface);  
  box-shadow: var(--shadow);  
}  
.search-label {  
  display: block;  
  margin-bottom: 9px;  
  color: #29334b;  
  font-size: 15px;  
  font-weight: 700;  
}  
.search-box {  
  min-height: 56px;  
  display: flex;  
  align-items: center;  
  gap: 13px;  
  padding: 0 15px;  
  border: 1.5px solid #dce2ef;  
  border-radius: 12px;  
  background: #fbfcff;  
  transition: 0.2s ease;  
}  
.search-box:focus-within {  
  border-color: #8290e8;  
  background: #fff;  
  box-shadow: 0 0 0 4px rgba(66, 89, 215, 0.08);  
}  
.search-icon {  
  width: 20px;  
  height: 20px;  
  flex: 0 0 auto;  
  fill: none;  
  stroke: #78849d;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
}  
.search-box input {  
  width: 100%;  
  min-width: 0;  
  padding: 14px 0;  
  border: 0;  
  outline: 0;  
  color: var(--ink);  
  background: transparent;  
  font-size: 14px;  
}  
.search-box input::placeholder {  
  color: #9aa4b7;  
}  
.search-box input[type="search"]::-webkit-search-cancel-button {  
  -webkit-appearance: none;  
  appearance: none;  
  display: none;  
}  
.clear-search {  
  width: 27px;  
  height: 27px;  
  flex: 0 0 auto;  
  border: 0;  
  border-radius: 7px;  
  color: #64708a;  
  background: #edf0f6;  
  cursor: pointer;  
}  
.clear-search:hover {  
  color: var(--accent);  
  background: var(--accent-soft);  
}  
.search-shortcut {  
  flex: 0 0 auto;  
  padding: 4px 7px;  
  border: 1px solid #e6eaf2;  
  border-radius: 6px;  
  color: #96a0b3;  
  background: #fff;  
  font-size: 9px;  
  letter-spacing: 0.7px;  
}  
.search-hint {  
  margin: 8px 0 18px 2px;  
  color: var(--muted-light);  
  font-size: 13px;  
}  
.filter-row {  
  display: flex;  
  align-items: flex-end;  
  gap: 14px;  
}  
.filter-group {  
  width: min(245px, 28%);  
}  
.filter-group label {  
  display: block;  
  margin-bottom: 6px;  
  color: #626e86;  
  font-size: 13px;  
  font-weight: 700;  
}  
.select-wrap {  
  position: relative;  
}  
.select-wrap select {  
  width: 100%;  
  height: 40px;  
  appearance: none;  
  padding: 0 35px 0 12px;  
  border: 1px solid #e2e7f0;  
  border-radius: 9px;  
  outline: none;  
  color: #34405a;  
  background: #fff;  
  font-size: 12px;  
  font-weight: 600;  
  cursor: pointer;  
}  
.select-wrap select:focus {  
  border-color: #8290e8;  
}  
.select-wrap svg {  
  position: absolute;  
  top: 13px;  
  right: 11px;  
  width: 14px;  
  height: 14px;  
  pointer-events: none;  
  fill: none;  
  stroke: #7b879c;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}  
.reset-button {  
  height: 40px;  
  display: inline-flex;  
  align-items: center;  
  gap: 7px;  
  padding: 0 11px;  
  border: 0;  
  border-radius: 9px;  
  color: #6a7590;  
  background: transparent;  
  font-size: 12px;  
  font-weight: 700;  
  cursor: pointer;  
  transition: 0.15s ease;  
}  
.reset-button:hover {  
  color: var(--accent);  
  background: var(--accent-soft);  
}  
.reset-button svg {  
  width: 15px;  
  height: 15px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}

.results-section {  
  padding: 36px 0 0;  
}  
.results-heading {  
  display: flex;  
  align-items: flex-end;  
  justify-content: space-between;  
  gap: 20px;  
  margin-bottom: 18px;  
}  
.results-title-row {  
  display: flex;  
  align-items: center;  
  gap: 11px;  
}  
.results-heading h2 {  
  margin: 0;  
  font-family: "Manrope", sans-serif;  
  font-size: 20px;  
  font-weight: 800;  
  letter-spacing: -0.6px;  
}  
.result-count {  
  padding: 4px 8px;  
  border-radius: 20px;  
  color: var(--accent);  
  background: var(--accent-soft);  
  font-size: 12px;  
  font-weight: 800;  
}  
.results-summary {  
  margin: 5px 0 0;  
  color: var(--muted);  
  font-size: 12px;  
}  
.results-note {  
  display: flex;  
  align-items: center;  
  gap: 7px;  
  padding-bottom: 3px;  
  color: #78849a;  
  font-size: 12px;  
  font-weight: 600;  
}  
.note-check {  
  display: grid;  
  place-items: center;  
  width: 16px;  
  height: 16px;  
  border-radius: 50%;  
  color: var(--green);  
  background: var(--green-soft);  
  font-size: 10px;  
  font-weight: 800;  
}  
.results-grid {  
  display: grid;  
  grid-template-columns: repeat(2, minmax(0, 1fr));  
  gap: 13px;  
}  
.company-card {  
  min-width: 0;  
  padding: 18px 19px 16px;  
  border: 1px solid #d7ddf1;  
  border-radius: 14px;  
  background: var(--surface);  
  box-shadow: 0 5px 18px rgba(31, 48, 91, 0.025);  
  transition:  
    transform 0.18s ease,  
    box-shadow 0.18s ease,  
    border-color 0.18s ease;  
}  
.company-card:hover {  
  transform: translateY(-2px);  
  border-color: #d7ddf1;  
  box-shadow: 0 11px 26px rgba(31, 48, 91, 0.075);  
}  
.card-topline {  
  display: flex;  
  align-items: flex-start;  
  justify-content: space-between;  
  gap: 12px;  
}  
.company-name {  
  margin: 0;  
  color: #1c2740;  
  font-family: "Manrope", sans-serif;  
  font-size: 15px;  
  line-height: 1.42;  
  font-weight: 800;  
  letter-spacing: -0.25px;  
  overflow-wrap: anywhere;  
}  
.status-badge {  
  display: inline-flex;  
  align-items: center;  
  gap: 5px;  
  flex: 0 0 auto;  
  max-width: 155px;  
  padding: 5px 8px;  
  border-radius: 20px;  
  font-size: 12px;  
  line-height: 1.2;  
  font-weight: 800;  
  white-space: nowrap;  
}  
.status-badge::before {  
  content: "";  
  width: 5px;  
  height: 5px;  
  border-radius: 50%;  
  background: currentColor;  
}  
.status-active {  
  color: var(--green);  
  background: var(--green-soft);  
}  
.status-strike-off {  
  color: var(--red);  
  background: var(--red-soft);  
}  
.status-amalgamated {  
  color: var(--violet);  
  background: var(--violet-soft);  
}  
.status-under-liquidation {  
  color: var(--amber);  
  background: var(--amber-soft);  
}  
.status-other {  
  color: #59657d;  
  background: #eff2f7;  
}  
.old-name {  
  margin: 7px 0 0;  
  color: #7b668f;  
  font-size: 12px;  
  overflow-wrap: anywhere;  
}  
.old-name strong {  
  color: #6f5b82;  
  font-weight: 700;  
}  
.company-number-row {  
  display: flex;  
  align-items: center;  
  gap: 7px;  
  margin: 14px 0 13px;  
  padding: 8px 9px;  
  border-radius: 8px;  
  background: #f7f8fc;  
}  
.company-number-label {  
  color: #8993a7;  
  font-size: 11px;  
  font-weight: 700;  
  white-space: nowrap;  
}  
.company-number {  
  min-width: 0;  
  color: #47536d;  
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;  
  font-size: 11px;  
  overflow-wrap: anywhere;  
}  
.copy-button {  
  width: 25px;  
  height: 25px;  
  display: grid;  
  place-items: center;  
  flex: 0 0 auto;  
  margin-left: auto;  
  border: 0;  
  border-radius: 6px;  
  color: #8290a7;  
  background: transparent;  
  cursor: pointer;  
}  
.copy-button:hover {  
  color: var(--accent);  
  background: #e9edff;  
}  
.copy-button svg {  
  width: 14px;  
  height: 14px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.7;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}  
.copy-button.copied {  
  color: #16835d;  
  background: var(--green-soft);  
  font-size: 14px;  
  font-weight: 800;  
  line-height: 1;  
}

.copy-button.copied span {  
  display: block;  
  font-size: 14px;  
  font-weight: 800;  
}  
.card-details {  
  display: grid;  
  grid-template-columns: 1fr 1fr;  
  gap: 12px 16px;  
}  
.detail-item {  
  min-width: 0;  
}  
.detail-label {  
  display: block;  
  margin-bottom: 3px;  
  color: #939caf;  
  font-size: 12px;  
  font-weight: 700;  
  letter-spacing: 0.2px;  
  text-transform: uppercase;  
}  
.detail-value {  
  display: block;  
  color: #3d4961;  
  font-size: 12px;  
  font-weight: 600;  
  overflow-wrap: anywhere;  
}  
.empty-state {  
  margin-top: 8px;  
  padding: 44px 20px;  
  border: 1px dashed #d9dfeb;  
  border-radius: 16px;  
  background: rgba(255, 255, 255, 0.68);  
  text-align: center;  
}  
.empty-icon {  
  width: 48px;  
  height: 48px;  
  display: grid;  
  place-items: center;  
  margin: 0 auto 14px;  
  border-radius: 15px;  
  color: #8490ac;  
  background: #edf0f7;  
}  
.empty-icon svg {  
  width: 24px;  
  height: 24px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.7;  
  stroke-linecap: round;  
}  
.empty-state h3 {  
  margin-bottom: 6px;  
  font-family: "Manrope", sans-serif;  
  font-size: 19px;  
  font-weight: 800;  
}  
.empty-state > p {  
  margin-bottom: 17px;  
  color: var(--muted);  
  font-size: 12px;  
}  
.try-next {  
  display: inline-block;  
  padding: 14px 18px;  
  border-radius: 10px;  
  background: #f3f5fa;  
  text-align: left;  
}  
.try-next strong {  
  display: block;  
  margin-bottom: 6px;  
  color: #495570;  
  font-size: 11px;  
}  
.try-next ul {  
  margin: 0;  
  padding-left: 17px;  
  color: #68748c;  
  font-size: 11px;  
  line-height: 1.8;  
}  
.primary-button {  
  margin-top: 18px;  
  padding: 10px 15px;  
  border: 0;  
  border-radius: 9px;  
  color: #fff;  
  background: var(--accent);  
  font-size: 11px;  
  font-weight: 700;  
  cursor: pointer;  
  transition: background 0.15s ease;  
}  
.primary-button:hover {  
  background: var(--accent-dark);  
}  
.load-more-wrap {  
  display: flex;  
  justify-content: center;  
  padding: 24px 0 4px;  
}  
.load-more-button {  
  padding: 10px 17px;  
  border: 1px solid #dfe4ef;  
  border-radius: 9px;  
  color: #4f5c78;  
  background: #fff;  
  font-size: 11px;  
  font-weight: 700;  
  cursor: pointer;  
}  
.load-more-button:hover {  
  border-color: #c4ccef;  
  color: var(--accent);  
  background: #fafbff;  
}  
.page-footer {  
  display: flex;  
  justify-content: space-between;  
  gap: 20px;  
  padding: 32px 0 24px;  
  color: #98a1b2;  
  font-size: 10px;  
}  
.page-footer span:first-child {  
  color: #77829a;  
  font-weight: 700;  
}  
.noscript-message {  
  margin: 20px;  
  padding: 15px;  
  border-radius: 10px;  
  color: #8d3434;  
  background: #fff0ef;  
  text-align: center;  
}

@media (max-width: 760px) {  
  .topbar {  
    height: 66px;  
    padding: 0 20px;  
  }  
  .topbar-right {  
    gap: 12px;  
  }  
  .local-indicator {  
    display: none;  
  }  
  .page-shell {  
    width: min(100% - 36px, 620px);  
  }  
  .hero {  
    align-items: flex-start;  
    flex-direction: column;  
    gap: 23px;  
    padding: 39px 0 27px;  
  }  
  h1 {  
    font-size: clamp(34px, 8vw, 44px);  
    letter-spacing: -1.7px;  
  }  
  .hero-description {  
    font-size: 13px;  
  }  
  .dataset-card {  
    width: 100%;  
    flex: 0 0 auto;  
    min-height: auto;

    display: grid;  
    grid-template-columns: 34px minmax(0, 1fr);  
    grid-template-rows: auto auto;

    align-items: center;  
    column-gap: 12px;  
    row-gap: 4px;

    padding: 13px 15px;  
  }

  .dataset-icon {  
    grid-column: 1;  
    grid-row: 1 / 3;  
    margin: 0;  
  }

  .dataset-card > div:nth-child(2) {  
    grid-column: 2;  
    grid-row: 1;  
  }

  .dataset-divider {  
    display: none;  
  }

  .dataset-foot {  
    grid-column: 2;  
    grid-row: 2;  
    margin-top: 0;  
  }  
  .dataset-icon {  
    grid-row: 1 / span 2;  
    margin: 0;  
  }  
  .dataset-number {  
    font-size: 21px;  
  }  
  .dataset-label {  
    margin: 0;  
  }  
  .dataset-divider {  
    display: none;  
  }  
  .dataset-foot {  
    grid-column: 2;  
    margin-top: 4px;  
  }  
  .search-panel {  
    padding: 18px 16px 15px;  
    border-radius: 14px;  
  }  
  .search-box {  
    gap: 9px;  
    min-height: 52px;  
    padding: 0 11px;  
  }  
  .search-box input {  
    font-size: 12px;  
  }  
  .search-shortcut {  
    display: none;  
  }  
  .filter-row {  
    display: grid;  
    grid-template-columns: 1fr 1fr;  
    gap: 11px;  
  }  
  .filter-group {  
    width: auto;  
  }  
  .reset-button {  
    grid-column: 1 / -1;  
    justify-self: start;  
    height: 31px;  
    padding-left: 1px;  
  }  
  .results-section {  
    padding-top: 29px;  
  }  
  .results-heading {  
    align-items: flex-start;  
  }  
  .results-note {  
    display: none;  
  }  
  .results-heading h2 {  
    font-size: 18px;  
  }  
  .results-grid {  
    grid-template-columns: 1fr;  
    gap: 10px;  
  }  
  .company-card {  
    padding: 16px;  
  }  
  .page-footer {  
    flex-direction: column;  
    gap: 5px;  
    padding-top: 26px;  
  }  
}

@media (max-width: 390px) {  
  .topbar {  
    padding: 0 14px;  
  }  
  .page-shell {  
    width: calc(100% - 28px);  
  }  
  .brand-name {  
    font-size: 15px;  
  }  
  .upload-button {  
    padding: 8px 9px;  
    font-size: 10px;  
  }  
  .upload-button svg {  
    width: 13px;  
    height: 13px;  
  }  
  .card-topline {  
    gap: 8px;  
  }  
  .company-name {  
    font-size: 14px;  
  }  
  .status-badge {  
    max-width: 120px;  
    font-size: 8px;  
  }  
  .company-number-row {  
    gap: 5px;  
  }  
  .company-number-label {  
    font-size: 8px;  
  }  
  .company-number {  
    font-size: 9px;  
  }  
}

/* =========================================  
   DARK THEME  
========================================= */

html[data-theme="dark"] {  
  color-scheme: dark;

  /* Deep Obsidian Surfaces */  
  --page: #07080b; /* Near-black background */  
  --surface: #0f1117; /* Sleek dark cards */  
  --surface-soft: #171a24; /* Subtle hover / secondary buttons */

  /* Crisp High-Contrast Text */  
  --ink: #f4f6fa; /* Brighter primary text */  
  --muted: #8b95a5; /* Clean neutral gray */  
  --muted-light: #636d7d;

  /* Subtle Glass-like Borders */  
  --line: #202430;

  /* Modern Vibrant Accents */  
  --accent: #7085ff;  
  --accent-dark: #586ef5;  
  --accent-soft: rgba(112, 133, 255, 0.14);

  --green: #34d399;  
  --green-soft: rgba(52, 211, 153, 0.12);

  --amber: #fbbf24;  
  --amber-soft: rgba(251, 191, 36, 0.12);

  --red: #f87171;  
  --red-soft: rgba(248, 113, 113, 0.12);

  --violet: #a78bfa;  
  --violet-soft: rgba(167, 139, 250, 0.12);

  --shadow: 0 12px 32px rgba(0, 0, 0, 0.45);  
}

/* Main page */  
html[data-theme="dark"] body {  
  background: var(--page);  
  color: var(--ink);  
}

/* Navbar */  
html[data-theme="dark"] .topbar {  
  border-bottom-color: var(--line);  
  background: rgba(7, 8, 11, 0.85);  
  backdrop-filter: blur(12px); /* Adds a modern frosted glass look */  
}

/* Theme toggle and CSV button */  
html[data-theme="dark"] .theme-toggle,  
html[data-theme="dark"] .upload-button {  
  border-color: var(--line);  
  color: var(--ink);  
  background: var(--surface-soft);  
}

html[data-theme="dark"] .theme-toggle:hover,  
html[data-theme="dark"] .upload-button:hover {  
  border-color: #52658a;  
  background: #263653;  
  color: var(--accent);  
}

/* Logo */  
html[data-theme="dark"] .brand-mark {  
  background: #5269d5;  
  box-shadow: 0 5px 12px rgba(66, 89, 215, 0.25);  
}

/* Dataset card */  
html[data-theme="dark"] .dataset-card {  
  border-color: var(--line);  
}

html[data-theme="dark"] .dataset-foot {  
  color: var(--muted);  
}

/* Search panel */  
html[data-theme="dark"] .search-panel {  
  border-color: var(--line);  
}

html[data-theme="dark"] .search-label {  
  color: var(--ink);  
}

html[data-theme="dark"] .search-box,  
html[data-theme="dark"] .select-wrap select {  
  border-color: #262b38;  
  background: #0a0c10;  
}

html[data-theme="dark"] .search-box:focus-within,  
html[data-theme="dark"] .select-wrap select:focus {  
  border-color: var(--accent);  
  background: var(--surface);  
  box-shadow: 0 0 0 4px rgba(112, 133, 255, 0.15);  
}

html[data-theme="dark"] .search-icon {  
  stroke: #a1afc8;  
}

html[data-theme="dark"] .search-box input {  
  color: var(--ink);  
}

html[data-theme="dark"] .search-box input::placeholder {  
  color: #8290a8;  
}

html[data-theme="dark"] .clear-search {  
  color: #c0cadb;  
  background: #2a3650;  
}

html[data-theme="dark"] .clear-search:hover {  
  color: var(--accent);  
  background: var(--accent-soft);  
}

html[data-theme="dark"] .search-shortcut {  
  border-color: var(--line);  
  color: var(--muted);  
  background: var(--surface-soft);  
}

/* Filters */  
html[data-theme="dark"] .filter-group label {  
  color: #aab6ca;  
}

html[data-theme="dark"] .select-wrap select {  
  border-color: #35435b;  
  color: var(--ink);  
  background: #171a24;  
}

html[data-theme="dark"] .select-wrap select:focus {  
  border-color: var(--accent);  
}

html[data-theme="dark"] .select-wrap svg {  
  stroke: #a1afc8;  
}

html[data-theme="dark"] .reset-button {  
  color: #aab6ca;  
}

html[data-theme="dark"] .reset-button:hover {  
  color: var(--accent);  
  background: var(--accent-soft);  
}

/* Results heading */  
html[data-theme="dark"] .results-note {  
  color: #aab6ca;  
}

/* Company cards */  
html[data-theme="dark"] .company-card {  
  border-color: var(--line);  
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);  
}

html[data-theme="dark"] .company-card:hover {  
  border-color: #32394a;  
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);  
}

html[data-theme="dark"] .company-name {  
  color: var(--ink);  
}

/* Status badges */  
html[data-theme="dark"] .status-other {  
  color: #c2ccdc;  
  background: #2b364a;  
}

/* Previous company name */  
html[data-theme="dark"] .old-name {  
  color: #c4a5d9;  
}

html[data-theme="dark"] .old-name strong {  
  color: #d3b7e6;  
}

/* Company number */  
html[data-theme="dark"] .company-number-row {  
  background: #141720;  
  border: 1px solid #1e222e;  
}

html[data-theme="dark"] .company-number-label {  
  color: #91a0ba;  
}

html[data-theme="dark"] .company-number {  
  color: #d1d9e8;  
}

/* Copy button */  
html[data-theme="dark"] .copy-button {  
  color: #9baac1;  
}

html[data-theme="dark"] .copy-button:hover {  
  color: var(--accent);  
  background: #293756;  
}

/* Company details */  
html[data-theme="dark"] .detail-label {  
  color: #93a2bb;  
}

html[data-theme="dark"] .detail-value {  
  color: #d0d9e9;  
}

/* Empty search results */  
html[data-theme="dark"] .empty-state {  
  border-color: #262b38;  
  background: rgba(15, 17, 23, 0.7);  
}

html[data-theme="dark"] .empty-icon {  
  color: #a9b6cc;  
  background: #26334b;  
}

html[data-theme="dark"] .try-next {  
  background: #141720;  
}

html[data-theme="dark"] .try-next strong {  
  color: #d2dced;  
}

html[data-theme="dark"] .try-next ul {  
  color: #a8b4c8;  
}

/* Buttons */  
html[data-theme="dark"] .primary-button {  
  background: #5269d5;  
  color: #ffffff;  
}

html[data-theme="dark"] .primary-button:hover {  
  background: #4359bd;  
}

html[data-theme="dark"] .load-more-button {  
  border-color: #262b38;  
  color: var(--ink);  
  background: var(--surface);  
}

html[data-theme="dark"] .load-more-button:hover {  
  border-color: #3a4256;  
  background: var(--surface-soft);  
}

/* Footer */  
html[data-theme="dark"] .page-footer {  
  color: #8290a8;  
}

html[data-theme="dark"] .page-footer span:first-child {  
  color: #b0bdd1;  
}

/* No JavaScript warning */  
html[data-theme="dark"] .noscript-message {  
  color: #ffaaaa;  
  background: #40272b;  
}

/* Mobile navbar adjustments */  
@media (max-width: 390px) {  
  .theme-toggle {  
    width: 34px;  
    height: 34px;  
  }

  .theme-toggle svg {  
    width: 17px;  
    height: 17px;  
  }

  .topbar-right {  
    gap: 8px;  
  }  
}

/* =========================================  
   PROFESSIONAL FOOTER  
========================================= */

/* Full-width footer */  
.site-footer {  
  position: relative;  
  left: 50%;  
  transform: translateX(-50%);

  width: 100vw;  
  max-width: none;  
  box-sizing: border-box;

  margin-top: 55px;  
  border-top: 1px solid #e5e9f1;  
  background: #eef2f9;  
  color: #65718a;  
}

.footer-inner {  
  width: min(1180px, calc(100% - 56px));  
  max-width: 1180px;  
  margin-left: auto;  
  margin-right: auto;  
  padding: 48px 0 20px;  
  box-sizing: border-box;  
}

/* Footer columns */

.footer-grid {  
  display: grid;  
  grid-template-columns: 1.5fr 0.85fr 1.2fr 1.25fr;  
  gap: 38px;  
}

/* Brand */

.footer-logo {  
  display: inline-flex;  
  align-items: center;  
  gap: 10px;  
  text-decoration: none;  
  color: var(--ink);  
}

.footer-logo-mark {  
  width: 36px;  
  height: 36px;  
  display: grid;  
  place-items: center;  
  border-radius: 10px;  
  background: #4259d7;  
  color: #ffffff;  
  font-family: "Manrope", sans-serif;  
  font-size: 20px;  
  font-weight: 800;  
}

.footer-logo-name {  
  font-family: "Manrope", sans-serif;  
  font-size: 17px;  
  font-weight: 800;  
  letter-spacing: -0.6px;  
}

.footer-logo-name span {  
  color: var(--accent);  
}

.footer-description {  
  max-width: 285px;  
  margin: 17px 0 19px;  
  color: var(--muted);  
  font-size: 13px;  
  line-height: 1.8;  
}

/* Social icons */

.footer-socials {  
  display: flex;  
  align-items: center;  
  gap: 10px;  
}

.footer-social-link {  
  width: 36px;  
  height: 36px;  
  display: grid;  
  place-items: center;  
  border: 1px solid #dce2ed;  
  border-radius: 9px;  
  background: #ffffff;  
  color: #65718a;  
  transition: all 0.2s ease;  
}

.footer-social-link svg {  
  width: 17px;  
  height: 17px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.7;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}

.footer-social-link:hover {  
  border-color: #4259d7;  
  background: #eef1ff;  
  color: #4259d7;  
  transform: translateY(-2px);  
}

/* Footer navigation columns */

.footer-column {  
  display: flex;  
  flex-direction: column;  
  align-items: flex-start;  
  gap: 12px;  
}

.footer-column h3 {  
  margin: 0 0 7px;  
  color: var(--ink);  
  font-family: "Manrope", sans-serif;  
  font-size: 13px;  
  font-weight: 800;  
}

.footer-column > a,  
.footer-link {  
  color: var(--muted);  
  font-size: 12px;  
  font-weight: 500;  
  line-height: 1.5;  
  text-decoration: none;  
  cursor: pointer;  
  transition: color 0.18s ease;  
}

.footer-column > a:hover,  
.footer-link:hover {  
  color: var(--accent);  
}

/* Contact */

.footer-column > p {  
  margin: 0;  
  color: var(--muted);  
  font-size: 12px;  
  line-height: 1.7;  
}

.footer-column .footer-email {  
  display: inline-flex;  
  align-items: center;  
  gap: 8px;  
  overflow-wrap: anywhere;  
  color: var(--accent);  
  font-size: 12px;  
  font-weight: 700;  
}

.footer-email svg {  
  width: 16px;  
  height: 16px;  
  flex: 0 0 auto;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.7;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}

/* Dataset information */

.footer-data-info {  
  display: flex;  
  align-items: flex-start;  
  gap: 9px;  
  margin-top: 4px;  
  padding: 11px;  
  border: 1px solid var(--line);  
  border-radius: 9px;  
  background: var(--surface);  
  color: var(--muted);  
  font-size: 10px;  
  line-height: 1.6;  
}

.footer-data-dot {  
  width: 7px;  
  height: 7px;  
  flex: 0 0 auto;  
  margin-top: 5px;  
  border-radius: 50%;  
  background: #1eaa75;  
}

/* Footer bottom */

.footer-bottom {  
  display: flex;  
  align-items: center;  
  justify-content: space-between;  
  flex-wrap: wrap;  
  gap: 15px;  
  margin-top: 42px;  
  padding-top: 19px;  
  border-top: 1px solid #dfe4ee;  
}

.footer-bottom p {  
  margin: 0;  
  color: var(--muted-light);  
  font-size: 11px;  
}

.footer-copyright {  
  font-weight: 600;  
}

.footer-back-top {  
  display: inline-flex;  
  align-items: center;  
  gap: 7px;  
  color: var(--accent);  
  font-size: 11px;  
  font-weight: 700;  
  text-decoration: none;  
  transition: gap 0.18s ease;  
}

.footer-back-top:hover {  
  gap: 11px;  
}

.footer-back-top svg {  
  width: 15px;  
  height: 15px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 1.8;  
  stroke-linecap: round;  
  stroke-linejoin: round;  
}

/* =========================================  
   DARK THEME FOOTER  
========================================= */

html[data-theme="dark"] .site-footer {  
  border-top-color: var(--line);  
  background: #101b2d;  
  color: #a5b2c8;  
}

html[data-theme="dark"] .footer-logo {  
  color: var(--ink);  
}

html[data-theme="dark"] .footer-logo-mark {  
  background: #5269d5;  
}

html[data-theme="dark"] .footer-social-link {  
  border-color: var(--line);  
  background: #1b2940;  
  color: #a5b2c8;  
}

html[data-theme="dark"] .footer-social-link:hover {  
  border-color: #6578cf;  
  background: #29365b;  
  color: #b4c0ff;  
}

html[data-theme="dark"] .footer-column h3 {  
  color: var(--ink);  
}

html[data-theme="dark"] .footer-data-info {  
  border-color: var(--line);  
  background: #172338;  
  color: #a5b2c8;  
}

html[data-theme="dark"] .footer-bottom {  
  border-top-color: var(--line);  
}

/* =========================================  
   RESPONSIVE FOOTER  
========================================= */

/* Tablets */

@media (max-width: 900px) {  
  .footer-grid {  
    grid-template-columns: 1.3fr 1fr;  
    gap: 35px 28px;  
  }

  .footer-brand {  
    grid-column: 1 / -1;  
  }

  .footer-description {  
    max-width: 420px;  
  }  
}

/* Mobile */

@media (max-width: 760px) {  
  .site-footer {  
    margin-top: 38px;  
  }

  .footer-inner {  
    width: min(100% - 36px, 620px);  
    padding: 36px 0 18px;  
  }

  .footer-grid {  
    grid-template-columns: repeat(2, minmax(0, 1fr));  
    gap: 30px 20px;  
  }

  .footer-brand {  
    grid-column: 1 / -1;  
  }

  .footer-description {  
    max-width: 380px;  
  }

  .footer-bottom {  
    align-items: flex-start;  
    flex-direction: column;  
    gap: 12px;  
    margin-top: 30px;  
  }

  .footer-bottom-note {  
    max-width: 100%;  
  }  
}

/* Small phones */

@media (max-width: 390px) {  
  .footer-inner {  
    width: calc(100% - 28px);  
  }

  .footer-grid {  
    gap: 27px 14px;  
  }

  .footer-column h3 {  
    font-size: 12px;  
  }

  .footer-column > a,  
  .footer-link {  
    font-size: 11px;  
    overflow-wrap: anywhere;  
  }

  .footer-description {  
    font-size: 12px;  
  }

  .footer-bottom p {  
    font-size: 10px;  
  }  
}

.search-panel {  
  scroll-margin-top: 85px;  
}

/* =========================================  
   FOOTER ANCHOR SCROLL FIX  
========================================= */

#search-section {  
  scroll-margin-top: 95px;  
}

/* Mobile adjustment */  
@media (max-width: 760px) {  
  #search-section {  
    scroll-margin-top: 82px;  
  }  
}

/* =========================================  
   CLICK-TO-SEARCH STYLING  
========================================= */

/* Search input should use available space */  
.search-box input {  
  flex: 1 1 auto;  
  min-width: 0;  
}

/* Search button */  
.search-submit {  
  height: 39px;  
  display: inline-flex;  
  align-items: center;  
  justify-content: center;  
  gap: 8px;  
  flex: 0 0 auto;

  padding: 0 16px;  
  border: 1px solid var(--accent);  
  border-radius: 9px;

  color: #ffffff;  
  background: var(--accent);

  font-size: 12px;  
  font-weight: 700;  
  white-space: nowrap;

  cursor: pointer;  
  transition: all 0.18s ease;  
}

.search-submit svg {  
  width: 15px;  
  height: 15px;  
  fill: none;  
  stroke: currentColor;  
  stroke-width: 2;  
  stroke-linecap: round;  
}

.search-submit:hover {  
  border-color: var(--accent-dark);  
  background: var(--accent-dark);  
  transform: translateY(-1px);  
}

.search-submit:active {  
  transform: translateY(0);  
}

/* Validation and search feedback */  
.search-feedback {  
  margin: 9px 0 0 2px;  
  font-size: 12px;  
  font-weight: 600;  
  line-height: 1.6;  
}

.search-feedback[data-kind="error"] {  
  color: var(--red);  
}

.search-feedback[data-kind="info"] {  
  color: var(--muted);  
}

.search-feedback[hidden] {  
  display: none;  
}

/* Dark mode */  
html[data-theme="dark"] .search-submit {  
  color: #ffffff;  
  background: #5269d5;  
  border-color: #5269d5;  
}

html[data-theme="dark"] .search-submit:hover {  
  background: #657cf0;  
  border-color: #657cf0;  
}

/* Mobile adjustments */  
@media (max-width: 760px) {  
  .search-box {  
    gap: 8px;  
  }

  .search-submit {  
    height: 36px;  
    padding: 0 12px;  
    font-size: 11px;  
    gap: 6px;  
  }

  .search-submit svg {  
    width: 14px;  
    height: 14px;  
  }  
}

/* Small phones */  
@media (max-width: 390px) {  
  .search-box {  
    gap: 6px;  
    padding: 0 8px;  
  }

  .search-submit {  
    padding: 0 9px;  
  }

  .clear-search {  
    width: 24px;  
    height: 24px;  
  }  
}

"use strict";

const PAGE_SIZE = 24;  
const elements = {  
  searchForm: document.getElementById("search-form"),  
  searchFeedback: document.getElementById("search-feedback"),  
  search: document.getElementById("search-input"),  
  clearSearch: document.getElementById("clear-search"),  
  state: document.getElementById("state-filter"),  
  status: document.getElementById("status-filter"),  
  reset: document.getElementById("reset-filters"),  
  emptyReset: document.getElementById("empty-reset"),  
  upload: document.getElementById("csv-upload"),  
  themeToggle: document.getElementById("theme-toggle"),  
  themeColorMeta: document.querySelector('meta[name="theme-color"]'),  
  total: document.getElementById("total-companies"),  
  datasetStatus: document.getElementById("dataset-status"),  
  resultCount: document.getElementById("result-count"),  
  summary: document.getElementById("results-summary"),  
  grid: document.getElementById("results-grid"),  
  empty: document.getElementById("empty-state"),  
  emptyMessage: document.getElementById("empty-message"),  
  loadMore: document.getElementById("load-more"),  
  resultsSection: document.querySelector(".results-section"),  
};

let companies = [];  
let visibleLimit = PAGE_SIZE;  
let sourceName = "companies.csv";

// Click-to-search state  
const MAX_SEARCH_LENGTH = 150;

let submittedQuery = "";  
let hasSubmittedSearch = false;  
let isSearchDirty = true;  
// =========================================  
// DARK / LIGHT THEME  
// =========================================

const THEME_STORAGE_KEY = "company-finder-theme";

// Get previously saved theme  
function getSavedTheme() {  
  try {  
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark"  
      ? "dark"  
      : "light";  
  } catch (error) {  
    return "light";  
  }  
}

// Apply selected theme  
function applyTheme(theme) {  
  const isDark = theme === "dark";

  // Set theme on the HTML element  
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  // Change button icon  
  if (isDark) {  
    // Sun icon (shown in dark mode)  
    elements.themeToggle.innerHTML = `  
      <svg viewBox="0 0 24 24" aria-hidden="true">  
        <circle cx="12" cy="12" r="4"/>  
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>  
      </svg>  
    `;  
  } else {  
    // Moon icon (shown in light mode)  
    elements.themeToggle.innerHTML = `  
      <svg viewBox="0 0 24 24" aria-hidden="true">  
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"/>  
      </svg>  
    `;  
  }

  // Update accessibility attributes  
  elements.themeToggle.setAttribute(  
    "aria-label",  
    isDark ? "Switch to light mode" : "Switch to dark mode",  
  );

  elements.themeToggle.setAttribute("aria-pressed", String(isDark));

  elements.themeToggle.title = isDark  
    ? "Switch to light mode"  
    : "Switch to dark mode";

  // Update browser address bar theme color  
  if (elements.themeColorMeta) {  
    elements.themeColorMeta.content = isDark ? "#07080b" : "#f5f7fb";  
  }

  // Remember selected theme  
  try {  
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");  
  } catch (error) {  
    // Theme still works even if storage is unavailable  
  }  
}

// Parse CSV safely, including commas and line breaks inside quoted fields.  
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
  if (rows.length < 2)  
    throw new Error("The CSV file does not contain any company records.");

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
  if (Math.abs(a.length - b.length) > Math.max(a.length, b.length) * 0.55)  
    return Math.max(a.length, b.length);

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

// Returns a relevance score for one field, allowing small spelling errors.  
function scoreField(query, fieldValue, fieldWeight = 1) {  
  const field = normalize(fieldValue);  
  if (!field) return 0;  
  const queryText = normalize(query);  
  if (!queryText) return 0;  
  if (field === queryText) return 1200 * fieldWeight;  
  if (field.includes(queryText))  
    return (1000 + (queryText.length / field.length) * 30) * fieldWeight;

  const queryCompact = compact(query);  
  const fieldCompact = compact(fieldValue);  
  if (queryCompact.length >= 5 && fieldCompact.includes(queryCompact))  
    return 980 * fieldWeight;

  const queryTokens = normalizeTokens(query);  
  const fieldTokens = normalizeTokens(fieldValue);  
  if (!queryTokens.length) return 0;

  // Every search term must have a close match in the same company field.  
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
    // A typo in a single long query can still find a similar company name.  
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

function getMatchScore(company, query) {  
  if (!query.trim()) return 1;  
  return Math.max(  
    scoreField(query, company.name, 1),  
    scoreField(query, company.old_name, 0.97),  
    scoreField(query, company.company_number, 1.04),  
  );  
}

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
    ...new Set(companies.map((company) => company.state).filter(Boolean)),  
  ].sort((a, b) => a.localeCompare(b));  
  const statuses = [  
    ...new Set(companies.map((company) => company.status).filter(Boolean)),  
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

function renderCard(company) {  
  const oldName = company.old_name  
    ? `<p class="old-name"><strong>Previously:</strong> ${escapeHTML(company.old_name)}</p>`  
    : "";

  return `  
    <article class="company-card">  
      <div class="card-topline">  
        <h3 class="company-name">${escapeHTML(company.name || "Name not listed")}</h3>  
        <span class="status-badge ${statusClass(company.status)}">${escapeHTML(company.status || "Status not listed")}</span>  
      </div>  
      ${oldName}  
      <div class="company-number-row">  
        <span class="company-number-label">COMPANY NO.</span>  
        <span class="company-number">${escapeHTML(company.company_number || "Not listed")}</span>  
        ${company.company_number ? `<button class="copy-button" type="button" data-copy="${escapeHTML(company.company_number)}" aria-label="Copy company number" title="Copy company number"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/></svg></button>` : ""}  
      </div>  
      <div class="card-details">  
        <div class="detail-item"><span class="detail-label">Registered state</span><span class="detail-value">${escapeHTML(company.state || "Not listed")}</span></div>  
        <div class="detail-item"><span class="detail-label">Incorporated</span><span class="detail-value">${escapeHTML(formatDate(company.incorporated))}</span></div>  
        <div class="detail-item"><span class="detail-label">Paid-up capital</span><span class="detail-value">${escapeHTML(formatCurrency(company.paid_up_capital_inr))}</span></div>  
      </div>  
    </article>`;  
}

function getFilteredCompanies() {  
  const query = submittedQuery;  
  const selectedState = elements.state.value;  
  const selectedStatus = elements.status.value;

  return companies  
    .map((company) => ({ company, score: getMatchScore(company, query) }))  
    .filter((item) => item.score > 0)  
    .filter((item) => !selectedState || item.company.state === selectedState)  
    .filter((item) => !selectedStatus || item.company.status === selectedStatus)  
    .sort((a, b) => {  
      if (query && b.score !== a.score) return b.score - a.score;  
      return a.company.name.localeCompare(b.company.name);  
    })  
    .map((item) => item.company);  
}

// Display search feedback  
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

// Show initial state or pending-search state  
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
  elements.loadMore.hidden = true;

  elements.clearSearch.hidden = !elements.search.value;  
}

// Main results rendering  
function render() {  
  // Never display results for an unsubmitted query  
  if (!hasSubmittedSearch || isSearchDirty) {  
    renderSearchPrompt();  
    return;  
  }

  const filtered = getFilteredCompanies();  
  const shown = filtered.slice(0, visibleLimit);

  const hasFilters = Boolean(elements.state.value || elements.status.value);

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

  // No matching results  
  if (filtered.length === 0) {  
    elements.empty.querySelector("h3").textContent =  
      "No matching companies found";

    elements.emptyMessage.textContent =  
      "No matching company found. Please check the spelling and try again.";

    elements.empty.querySelector(".try-next").hidden = false;  
    elements.emptyReset.hidden = false;  
  }  
}

// Reset search and filters

function resetFilters() {  
  elements.state.value = "";  
  elements.status.value = "";

  visibleLimit = PAGE_SIZE;

  // Keep the search input and submitted query unchanged  
  render();  
}

// Clear search input and all filters  
function clearSearchAndFilters() {  
  elements.search.value = "";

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
  const parsed = parseCSV(text);  
  if (!parsed.length)  
    throw new Error("No company records were found in this CSV file.");  
  companies = parsed;  
  sourceName = fileName || "companies.csv";  
  // Reset search when a new CSV is loaded  
  elements.search.value = "";

  elements.state.value = "";  
  elements.status.value = "";

  submittedQuery = "";  
  hasSubmittedSearch = false;  
  isSearchDirty = true;

  setSearchFeedback("");  
  visibleLimit = PAGE_SIZE;  
  elements.total.textContent = companies.length.toLocaleString("en-IN");  
  elements.datasetStatus.textContent = `Loaded from ${sourceName}`;  
  elements.empty.querySelector("h3").textContent = "No companies found";  
  elements.empty.querySelector(".try-next").hidden = false;  
  elements.emptyReset.hidden = false;  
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
    elements.resultCount.textContent = "Unavailable";  
    elements.summary.textContent = "The company CSV could not be loaded.";  
    elements.grid.hidden = true;  
    elements.empty.hidden = false;  
    elements.empty.querySelector("h3").textContent =  
      "Could not load the company list";  
    elements.emptyMessage.textContent =  
      "Keep companies.csv in the same folder as index.html, then run the site using VS Code Live Server. You can also use “Replace CSV” to select the file.";  
    elements.empty.querySelector(".try-next").hidden = true;  
    elements.emptyReset.hidden = true;  
    console.error(error);  
  }  
}

// =========================================  
// CLICK-TO-SEARCH EVENT HANDLERS  
// =========================================

// Prevent text insertion beyond 150 characters  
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

// Prevent pasting excessively long text  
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

// Input changes do not run the search  
elements.search.addEventListener("input", () => {  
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

  // Hide previous results until the new query is submitted  
  render();  
});

// Submit search using button or Enter  
elements.searchForm.addEventListener("submit", (event) => {  
  event.preventDefault();

  const rawQuery = elements.search.value;  
  const query = rawQuery.trim();

  // Validate maximum length  
  if (rawQuery.length > MAX_SEARCH_LENGTH) {  
    setSearchFeedback(  
      "Search is limited to 150 characters. Please shorten your query.",  
      "error",  
    );

    return;  
  }

  // Validate empty input  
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

  // Save submitted search  
  submittedQuery = query;

  hasSubmittedSearch = true;  
  isSearchDirty = false;

  visibleLimit = PAGE_SIZE;

  setSearchFeedback("");

  // Display matching results  
  render();  
});

// Clear search and its results  
elements.clearSearch.addEventListener("click", () => {  
  elements.search.value = "";

  submittedQuery = "";  
  hasSubmittedSearch = false;  
  isSearchDirty = true;

  visibleLimit = PAGE_SIZE;

  setSearchFeedback("");

  render();

  elements.search.focus();  
});

// State and status filters  
function handleFilterChange() {  
  visibleLimit = PAGE_SIZE;

  // Filters refine an already submitted search.  
  // They cannot trigger an unsubmitted search.  
  render();  
}

elements.state.addEventListener("change", handleFilterChange);  
elements.status.addEventListener("change", handleFilterChange);

// Reset filters button: preserves the company name  
elements.reset.addEventListener("click", resetFilters);

// Clear search and filters button: clears everything  
elements.emptyReset.addEventListener("click", clearSearchAndFilters);

// Load more companies  
elements.loadMore.addEventListener("click", () => {  
  visibleLimit += PAGE_SIZE;

  render();  
});

elements.loadMore.addEventListener("click", () => {  
  visibleLimit += PAGE_SIZE;  
  render();  
});

elements.grid.addEventListener("click", async (event) => {  
  const button = event.target.closest("[data-copy]");  
  if (!button) return;

  const value = button.dataset.copy;

  // Save the original copy icon  
  const originalIcon = button.dataset.originalIcon || button.innerHTML;  
  button.dataset.originalIcon = originalIcon;

  try {  
    await navigator.clipboard.writeText(value);

    // Replace copy icon with checkmark  
    button.innerHTML = '<span aria-hidden="true">✓</span>';

    button.classList.add("copied");  
    button.setAttribute("aria-label", "Company number copied");  
    button.title = "Copied";

    // Restore original icon after 1.3 seconds  
    window.clearTimeout(button.copyResetTimer);

    button.copyResetTimer = window.setTimeout(() => {  
      button.innerHTML = originalIcon;  
      button.classList.remove("copied");  
      button.setAttribute("aria-label", "Copy company number");  
      button.title = "Copy company number";

      delete button.dataset.originalIcon;  
      delete button.copyResetTimer;  
    }, 1300);  
  } catch (error) {  
    button.title = "Copy not available in this browser";  
  }  
});

elements.upload.addEventListener("change", async (event) => {  
  const file = event.target.files && event.target.files[0];  
  if (!file) return;  
  try {  
    const text = await file.text();  
    setCompanies(text, file.name);  
    elements.search.value = "";  
    elements.state.value = "";  
    elements.status.value = "";  
    render();  
  } catch (error) {  
    window.alert(`Unable to read this CSV: ${error.message}`);  
  } finally {  
    elements.upload.value = "";  
  }  
});

// Theme toggle click event  
elements.themeToggle.addEventListener("click", () => {  
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);  
});

// Apply previously saved theme  
applyTheme(getSavedTheme());

// Automatically update copyright year  
const footerYear = document.getElementById("footer-year");

if (footerYear) {  
  footerYear.textContent = new Date().getFullYear();  
}

// Load company records  
loadDefaultCSV();

improve the ui of this website, and give the whole codes again 

---

## Assistant

_Dec 23, 2026, 6:48 PM_

I will now generate a complete, self-contained `index.html` file for **Company Finder** with an upgraded UI, refined light and dark themes, improved layout polish, bug fixes (including the `box-sizing` selector typo, duplicate Load More listener, and horizontal overflow fix), and a built-in toast notification system to replace `window.alert()`.

🧩 [index.html](#artifact-c-6b5e073b9b139d5d-index-html)

### What was improved  
- **Modernized Visual Design**: Upgraded color tokens, soft layered radial gradients, frosted sticky header, refined typography (`Manrope`, `DM Sans`, and `JetBrains Mono` for company numbers), subtle hover lifts, and staggered card entrance animations.  
- **Better Layout & Dark Mode**: Balanced 3-column metadata grid inside company cards, cleaner status badges with matching borders, and cohesive dark/light mode surfaces (respecting system preference on first load).  
- **Bug Fixes & UX Enhancements**:  
  - Fixed the `- { box-sizing: border-box; }` CSS typo.  
  - Removed the duplicate `loadMore` click listener that loaded double pages.  
  - Replaced `window.alert()` with sleek non-blocking toast notifications.  
  - Fixed the footer width so it no longer uses `100vw` + negative transforms that can trigger horizontal scrolling.  
  - Added a **Load sample dataset** button on the fallback state so you can preview and test the UI right away without needing `companies.csv` in the same directory.

---

## Artifacts

### <a id="artifact-c-6b5e073b9b139d5d-index-html"></a>index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f4f6fb" />
    <meta
      name="description"
      content="Search and explore company records by name, previous name or company number."
    />
    <title>Company Finder</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Manrope:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <style>
      /* =========================================
         DESIGN TOKENS & RESET
      ========================================= */
      :root {
        --page: #f4f6fb;
        --surface: #ffffff;
        --surface-elevated: #ffffff;
        --surface-soft: #f7f9fd;
        --surface-muted: #eff3fa;

        --ink: #111827;
        --ink-secondary: #374151;
        --muted: #5f6c85;
        --muted-light: #8995ab;

        --line: #e4e9f2;
        --line-strong: #cfd8e7;

        --accent: #4355e8;
        --accent-dark: #3142cb;
        --accent-soft: #eef1ff;
        --accent-glow: rgba(67, 85, 232, 0.16);

        --green: #0f7a55;
        --green-soft: #e6f7f0;
        --green-border: #bfead8;

        --amber: #a85f0a;
        --amber-soft: #fff6e6;
        --amber-border: #f8deaa;

        --red: #be3636;
        --red-soft: #fff0f0;
        --red-border: #f7c9c9;

        --violet: #6d42c7;
        --violet-soft: #f3eefe;
        --violet-border: #dcccf9;

        --shadow-sm: 0 2px 8px rgba(17, 24, 39, 0.04);
        --shadow-md: 0 10px 30px rgba(24, 39, 75, 0.06);
        --shadow-lg: 0 18px 46px rgba(24, 39, 75, 0.09);

        --radius-sm: 9px;
        --radius-md: 14px;
        --radius-lg: 20px;
      }

      html[data-theme="dark"] {
        color-scheme: dark;

        --page: #080a0f;
        --surface: #0f131c;
        --surface-elevated: #141925;
        --surface-soft: #151b28;
        --surface-muted: #1b2232;

        --ink: #f3f6fc;
        --ink-secondary: #d4dceb;
        --muted: #93a0b8;
        --muted-light: #6b7891;

        --line: #20283a;
        --line-strong: #2e3952;

        --accent: #7386ff;
        --accent-dark: #5b70f5;
        --accent-soft: rgba(115, 134, 255, 0.14);
        --accent-glow: rgba(115, 134, 255, 0.22);

        --green: #34d399;
        --green-soft: rgba(52, 211, 153, 0.12);
        --green-border: rgba(52, 211, 153, 0.28);

        --amber: #fbbf24;
        --amber-soft: rgba(251, 191, 36, 0.12);
        --amber-border: rgba(251, 191, 36, 0.28);

        --red: #f87171;
        --red-soft: rgba(248, 113, 113, 0.12);
        --red-border: rgba(248, 113, 113, 0.28);

        --violet: #a78bfa;
        --violet-soft: rgba(167, 139, 250, 0.12);
        --violet-border: rgba(167, 139, 250, 0.28);

        --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.28);
        --shadow-md: 0 12px 32px rgba(0, 0, 0, 0.42);
        --shadow-lg: 0 20px 52px rgba(0, 0, 0, 0.55);
      }

      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      html {
        scroll-behavior: smooth;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        overflow-x: hidden;
        background-color: var(--page);
        background-image:
          radial-gradient(
            ellipse 70% 420px at 50% -80px,
            rgba(67, 85, 232, 0.085),
            transparent 70%
          ),
          radial-gradient(
            ellipse 40% 260px at 88% 40px,
            rgba(118, 84, 181, 0.055),
            transparent 70%
          );
        color: var(--ink);
        font-family:
          "DM Sans",
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          sans-serif;
        font-size: 15px;
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
        transition:
          background-color 0.25s ease,
          color 0.25s ease;
      }

      html[data-theme="dark"] body {
        background-image:
          radial-gradient(
            ellipse 70% 440px at 50% -80px,
            rgba(115, 134, 255, 0.12),
            transparent 72%
          ),
          radial-gradient(
            ellipse 45% 280px at 85% 30px,
            rgba(167, 139, 250, 0.07),
            transparent 70%
          );
      }

      button,
      input,
      select {
        font: inherit;
      }

      button,
      select,
      label {
        -webkit-tap-highlight-color: transparent;
      }

      button:focus-visible,
      input:focus-visible,
      select:focus-visible,
      a:focus-visible,
      .upload-button:focus-within {
        outline: 3px solid var(--accent-glow);
        outline-offset: 2px;
      }

      h1,
      h2,
      h3,
      p {
        margin-top: 0;
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      /* =========================================
         STICKY HEADER / TOPBAR
      ========================================= */
      .topbar {
        position: sticky;
        top: 0;
        z-index: 1000;
        height: 68px;
        padding: 0 max(28px, calc((100vw - 1180px) / 2));
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(228, 233, 242, 0.85);
        background: rgba(255, 255, 255, 0.82);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        transition:
          background-color 0.25s ease,
          border-color 0.25s ease;
      }

      html[data-theme="dark"] .topbar {
        border-bottom-color: rgba(32, 40, 58, 0.85);
        background: rgba(8, 10, 15, 0.78);
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: 11px;
        text-decoration: none;
        color: inherit;
      }

      .brand-mark {
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        border-radius: 11px;
        background: linear-gradient(135deg, #4f62f5 0%, #3748d1 100%);
        color: #ffffff;
        font-family: "Manrope", sans-serif;
        font-size: 19px;
        font-weight: 800;
        box-shadow: 0 6px 16px rgba(67, 85, 232, 0.28);
      }

      .brand-name {
        font-family: "Manrope", sans-serif;
        font-size: 17px;
        letter-spacing: -0.6px;
        font-weight: 800;
      }

      .brand-name span {
        color: var(--accent);
      }

      .topbar-right {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .theme-toggle {
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        border: 1px solid var(--line);
        border-radius: 10px;
        color: var(--ink-secondary);
        background: var(--surface);
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          border-color 0.18s ease,
          background-color 0.18s ease,
          color 0.18s ease,
          transform 0.15s ease;
      }

      .theme-toggle svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .theme-toggle:hover {
        border-color: var(--line-strong);
        background: var(--accent-soft);
        color: var(--accent);
        transform: translateY(-1px);
      }

      .upload-button {
        height: 38px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 14px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--surface);
        color: var(--ink-secondary);
        font-size: 12.5px;
        font-weight: 700;
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          border-color 0.18s ease,
          background-color 0.18s ease,
          color 0.18s ease,
          transform 0.15s ease;
      }

      .upload-button:hover {
        border-color: var(--line-strong);
        background: var(--accent-soft);
        color: var(--accent);
        transform: translateY(-1px);
      }

      .upload-button svg {
        width: 15px;
        height: 15px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.85;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      /* =========================================
         MAIN SHELL & HERO
      ========================================= */
      .page-shell {
        width: min(1180px, calc(100% - 56px));
        margin: 0 auto;
        flex: 1 0 auto;
      }

      .hero {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 40px;
        padding: 56px 0 36px;
      }

      .hero-copy {
        max-width: 700px;
      }

      .eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        margin-bottom: 16px;
        padding: 5px 12px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--surface);
        box-shadow: var(--shadow-sm);
        color: var(--accent);
        font-size: 10.5px;
        font-weight: 800;
        letter-spacing: 1.4px;
      }

      .eyebrow-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }

      h1 {
        margin-bottom: 14px;
        font-family: "Manrope", sans-serif;
        font-size: clamp(34px, 4.4vw, 50px);
        line-height: 1.1;
        letter-spacing: -2.2px;
        font-weight: 800;
        color: var(--ink);
      }

      h1 span {
        background: linear-gradient(120deg, #4355e8 0%, #6e52d8 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      html[data-theme="dark"] h1 span {
        background: linear-gradient(120deg, #7d90ff 0%, #b197fc 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .hero-description {
        max-width: 590px;
        margin-bottom: 0;
        color: var(--muted);
        font-size: 15.5px;
        line-height: 1.72;
      }

      .dataset-card {
        width: 268px;
        flex: 0 0 268px;
        padding: 20px 21px 17px;
        border: 1px solid var(--line);
        border-radius: var(--radius-md);
        background: var(--surface);
        box-shadow: var(--shadow-md);
        transition:
          transform 0.2s ease,
          box-shadow 0.2s ease;
      }

      .dataset-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }

      .dataset-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
      }

      .dataset-icon {
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        border-radius: 11px;
        background: var(--accent-soft);
        color: var(--accent);
      }

      .dataset-icon svg {
        width: 20px;
        height: 20px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .dataset-badge {
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--surface-muted);
        color: var(--muted);
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.3px;
      }

      .dataset-number {
        font-family: "Manrope", sans-serif;
        font-size: 30px;
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: -1px;
        color: var(--ink);
      }

      .dataset-label {
        margin-top: 4px;
        color: var(--muted);
        font-size: 12.5px;
      }

      .dataset-divider {
        height: 1px;
        margin: 15px 0 12px;
        background: var(--line);
      }

      .dataset-foot {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--muted);
        font-size: 11.5px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }

      .indicator-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        display: inline-block;
        background: #14b87d;
        box-shadow: 0 0 0 3px rgba(20, 184, 125, 0.16);
        flex: 0 0 auto;
      }

      .indicator-dot.is-idle {
        background: #f59e0b;
        box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18);
      }

      /* =========================================
         SEARCH & FILTER PANEL
      ========================================= */
      .search-panel {
        scroll-margin-top: 90px;
        padding: 26px 28px 22px;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        background: var(--surface);
        box-shadow: var(--shadow-md);
      }

      .search-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        color: var(--ink);
        font-size: 14.5px;
        font-weight: 700;
      }

      .search-label-tip {
        color: var(--muted-light);
        font-size: 12px;
        font-weight: 500;
      }

      .search-box {
        min-height: 58px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 7px 6px 16px;
        border: 1.5px solid var(--line-strong);
        border-radius: 13px;
        background: var(--surface-soft);
        transition:
          border-color 0.2s ease,
          background-color 0.2s ease,
          box-shadow 0.2s ease;
      }

      .search-box:focus-within {
        border-color: var(--accent);
        background: var(--surface);
        box-shadow: 0 0 0 4px var(--accent-glow);
      }

      .search-icon {
        width: 20px;
        height: 20px;
        flex: 0 0 auto;
        fill: none;
        stroke: var(--muted-light);
        stroke-width: 1.9;
        stroke-linecap: round;
        transition: stroke 0.2s ease;
      }

      .search-box:focus-within .search-icon {
        stroke: var(--accent);
      }

      .search-box input {
        flex: 1 1 auto;
        min-width: 0;
        padding: 12px 0;
        border: 0;
        outline: 0;
        color: var(--ink);
        background: transparent;
        font-size: 14.5px;
      }

      .search-box input::placeholder {
        color: var(--muted-light);
      }

      .search-box input[type="search"]::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
        display: none;
      }

      .clear-search {
        width: 29px;
        height: 29px;
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        border: 0;
        border-radius: 8px;
        color: var(--muted);
        background: var(--surface-muted);
        font-size: 12px;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease;
      }

      .clear-search:hover {
        color: var(--accent);
        background: var(--accent-soft);
      }

      .search-submit {
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        flex: 0 0 auto;
        padding: 0 20px;
        border: 0;
        border-radius: 10px;
        color: #ffffff;
        background: linear-gradient(135deg, #4b5ef0 0%, #3647ce 100%);
        font-size: 13px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(67, 85, 232, 0.28);
        cursor: pointer;
        transition:
          transform 0.15s ease,
          box-shadow 0.18s ease,
          filter 0.18s ease;
      }

      .search-submit svg {
        width: 15px;
        height: 15px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.1;
        stroke-linecap: round;
      }

      .search-submit:hover {
        filter: brightness(1.06);
        box-shadow: 0 6px 18px rgba(67, 85, 232, 0.36);
        transform: translateY(-1px);
      }

      .search-submit:active {
        transform: translateY(0);
      }

      .search-feedback {
        margin: 10px 0 0 2px;
        padding: 8px 12px;
        border-radius: 9px;
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.5;
      }

      .search-feedback[data-kind="error"] {
        color: var(--red);
        background: var(--red-soft);
        border: 1px solid var(--red-border);
      }

      .search-feedback[data-kind="info"] {
        color: var(--accent);
        background: var(--accent-soft);
        border: 1px solid rgba(67, 85, 232, 0.18);
      }

      .search-feedback[hidden] {
        display: none;
      }

      .search-hint {
        margin: 10px 0 20px 2px;
        color: var(--muted-light);
        font-size: 12.5px;
      }

      .filter-row {
        display: flex;
        align-items: flex-end;
        flex-wrap: wrap;
        gap: 14px;
        padding-top: 16px;
        border-top: 1px solid var(--line);
      }

      .filter-group {
        flex: 1 1 200px;
        max-width: 255px;
      }

      .filter-group label {
        display: block;
        margin-bottom: 6px;
        color: var(--muted);
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.45px;
      }

      .select-wrap {
        position: relative;
      }

      .select-wrap select {
        width: 100%;
        height: 41px;
        appearance: none;
        padding: 0 36px 0 13px;
        border: 1px solid var(--line-strong);
        border-radius: 10px;
        outline: none;
        color: var(--ink);
        background: var(--surface-soft);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition:
          border-color 0.18s ease,
          background-color 0.18s ease;
      }

      .select-wrap select:hover {
        border-color: var(--accent);
      }

      .select-wrap select:focus {
        border-color: var(--accent);
        background: var(--surface);
      }

      .select-wrap svg {
        position: absolute;
        top: 13px;
        right: 12px;
        width: 15px;
        height: 15px;
        pointer-events: none;
        fill: none;
        stroke: var(--muted);
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .reset-button {
        height: 41px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 0 14px;
        border: 1px solid transparent;
        border-radius: 10px;
        color: var(--muted);
        background: transparent;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }

      .reset-button:hover {
        color: var(--accent);
        background: var(--accent-soft);
        border-color: rgba(67, 85, 232, 0.15);
      }

      .reset-button svg {
        width: 15px;
        height: 15px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      /* =========================================
         RESULTS SECTION & CARDS
      ========================================= */
      .results-section {
        padding: 36px 0 10px;
      }

      .results-heading {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 20px;
        margin-bottom: 18px;
      }

      .results-title-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .results-heading h2 {
        margin: 0;
        font-family: "Manrope", sans-serif;
        font-size: 21px;
        font-weight: 800;
        letter-spacing: -0.5px;
      }

      .result-count {
        padding: 4px 10px;
        border-radius: 999px;
        color: var(--accent);
        background: var(--accent-soft);
        font-size: 12px;
        font-weight: 800;
      }

      .results-summary {
        margin: 5px 0 0;
        color: var(--muted);
        font-size: 13px;
      }

      .results-note {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--surface);
        color: var(--muted);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
      }

      .note-check {
        display: grid;
        place-items: center;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        color: var(--green);
        background: var(--green-soft);
        font-size: 10px;
        font-weight: 800;
      }

      .results-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }

      @keyframes cardIn {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .company-card {
        position: relative;
        min-width: 0;
        padding: 20px 21px 18px;
        border: 1px solid var(--line);
        border-radius: var(--radius-md);
        background: var(--surface);
        box-shadow: var(--shadow-sm);
        animation: cardIn 0.28s ease both;
        transition:
          transform 0.18s ease,
          box-shadow 0.18s ease,
          border-color 0.18s ease;
      }

      .company-card:hover {
        transform: translateY(-2px);
        border-color: var(--accent);
        box-shadow: var(--shadow-md);
      }

      .card-topline {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
      }

      .company-name {
        margin: 0;
        color: var(--ink);
        font-family: "Manrope", sans-serif;
        font-size: 15.5px;
        line-height: 1.4;
        font-weight: 800;
        letter-spacing: -0.25px;
        overflow-wrap: anywhere;
      }

      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
        max-width: 165px;
        padding: 4px 10px;
        border: 1px solid transparent;
        border-radius: 999px;
        font-size: 11px;
        line-height: 1.3;
        font-weight: 700;
        white-space: nowrap;
      }

      .status-badge::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
      }

      .status-active {
        color: var(--green);
        background: var(--green-soft);
        border-color: var(--green-border);
      }

      .status-strike-off {
        color: var(--red);
        background: var(--red-soft);
        border-color: var(--red-border);
      }

      .status-amalgamated {
        color: var(--violet);
        background: var(--violet-soft);
        border-color: var(--violet-border);
      }

      .status-under-liquidation {
        color: var(--amber);
        background: var(--amber-soft);
        border-color: var(--amber-border);
      }

      .status-other {
        color: var(--muted);
        background: var(--surface-muted);
        border-color: var(--line);
      }

      .old-name {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin: 9px 0 0;
        padding: 4px 9px;
        border-radius: 7px;
        background: var(--violet-soft);
        color: var(--violet);
        font-size: 12px;
        overflow-wrap: anywhere;
      }

      .old-name strong {
        font-weight: 700;
      }

      .company-number-row {
        display: flex;
        align-items: center;
        gap: 9px;
        margin: 15px 0 15px;
        padding: 9px 11px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--surface-soft);
      }

      .company-number-label {
        color: var(--muted-light);
        font-size: 10.5px;
        font-weight: 800;
        letter-spacing: 0.45px;
        white-space: nowrap;
      }

      .company-number {
        min-width: 0;
        color: var(--ink-secondary);
        font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
        font-size: 12px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }

      .copy-button {
        width: 28px;
        height: 28px;
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        margin-left: auto;
        border: 1px solid transparent;
        border-radius: 7px;
        color: var(--muted);
        background: transparent;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }

      .copy-button:hover {
        color: var(--accent);
        background: var(--accent-soft);
        border-color: rgba(67, 85, 232, 0.18);
      }

      .copy-button svg {
        width: 14px;
        height: 14px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .copy-button.copied {
        color: var(--green);
        background: var(--green-soft);
        border-color: var(--green-border);
        font-size: 13px;
        font-weight: 800;
      }

      .card-details {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px 14px;
        padding-top: 13px;
        border-top: 1px solid var(--line);
      }

      .detail-item {
        min-width: 0;
      }

      .detail-label {
        display: block;
        margin-bottom: 3px;
        color: var(--muted-light);
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.4px;
        text-transform: uppercase;
      }

      .detail-value {
        display: block;
        color: var(--ink-secondary);
        font-size: 12.5px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }

      /* =========================================
         EMPTY / READY / ERROR STATE
      ========================================= */
      .empty-state {
        margin-top: 6px;
        padding: 50px 24px;
        border: 1.5px dashed var(--line-strong);
        border-radius: var(--radius-lg);
        background: var(--surface);
        text-align: center;
      }

      .empty-icon {
        width: 56px;
        height: 56px;
        display: grid;
        place-items: center;
        margin: 0 auto 16px;
        border-radius: 16px;
        color: var(--accent);
        background: var(--accent-soft);
      }

      .empty-icon svg {
        width: 26px;
        height: 26px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .empty-state h3 {
        margin-bottom: 7px;
        font-family: "Manrope", sans-serif;
        font-size: 20px;
        font-weight: 800;
        color: var(--ink);
      }

      .empty-state > p {
        max-width: 480px;
        margin: 0 auto 18px;
        color: var(--muted);
        font-size: 13.5px;
        line-height: 1.65;
      }

      .try-next {
        display: inline-block;
        padding: 15px 20px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: var(--surface-soft);
        text-align: left;
      }

      .try-next strong {
        display: block;
        margin-bottom: 6px;
        color: var(--ink-secondary);
        font-size: 12px;
      }

      .try-next ul {
        margin: 0;
        padding-left: 18px;
        color: var(--muted);
        font-size: 12px;
        line-height: 1.85;
      }

      .empty-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 20px;
      }

      .primary-button {
        padding: 11px 18px;
        border: 0;
        border-radius: 10px;
        color: #ffffff;
        background: linear-gradient(135deg, #4b5ef0 0%, #3647ce 100%);
        font-size: 12.5px;
        font-weight: 700;
        box-shadow: 0 4px 14px rgba(67, 85, 232, 0.25);
        cursor: pointer;
        transition:
          transform 0.15s ease,
          filter 0.15s ease;
      }

      .primary-button:hover {
        filter: brightness(1.06);
        transform: translateY(-1px);
      }

      .secondary-button {
        padding: 10px 17px;
        border: 1px solid var(--line-strong);
        border-radius: 10px;
        color: var(--ink-secondary);
        background: var(--surface);
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        transition:
          border-color 0.15s ease,
          color 0.15s ease,
          background-color 0.15s ease;
      }

      .secondary-button:hover {
        border-color: var(--accent);
        color: var(--accent);
        background: var(--accent-soft);
      }

      .load-more-wrap {
        display: flex;
        justify-content: center;
        padding: 26px 0 4px;
      }

      .load-more-button {
        padding: 11px 22px;
        border: 1px solid var(--line-strong);
        border-radius: 10px;
        color: var(--ink-secondary);
        background: var(--surface);
        font-size: 12.5px;
        font-weight: 700;
        box-shadow: var(--shadow-sm);
        cursor: pointer;
        transition:
          border-color 0.18s ease,
          color 0.18s ease,
          background-color 0.18s ease,
          transform 0.15s ease;
      }

      .load-more-button:hover {
        border-color: var(--accent);
        color: var(--accent);
        background: var(--accent-soft);
        transform: translateY(-1px);
      }

      /* =========================================
         TOAST NOTIFICATION
      ========================================= */
      .toast-region {
        position: fixed;
        right: 22px;
        bottom: 22px;
        z-index: 2000;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
      }

      .toast {
        max-width: 340px;
        padding: 12px 16px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: var(--surface-elevated);
        color: var(--ink);
        font-size: 13px;
        font-weight: 600;
        box-shadow: var(--shadow-lg);
        pointer-events: auto;
        animation: toastIn 0.22s ease both;
      }

      .toast[data-kind="error"] {
        border-color: var(--red-border);
        color: var(--red);
      }

      .toast[data-kind="success"] {
        border-color: var(--green-border);
        color: var(--green);
      }

      @keyframes toastIn {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      /* =========================================
         FOOTER
      ========================================= */
      .site-footer {
        width: 100%;
        margin-top: 64px;
        border-top: 1px solid var(--line);
        background: var(--surface);
        color: var(--muted);
      }

      .footer-inner {
        width: min(1180px, calc(100% - 56px));
        margin: 0 auto;
        padding: 48px 0 22px;
      }

      .footer-grid {
        display: grid;
        grid-template-columns: 1.5fr 0.85fr 1.15fr 1.25fr;
        gap: 40px;
      }

      .footer-logo {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        color: var(--ink);
      }

      .footer-logo-mark {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        border-radius: 10px;
        background: linear-gradient(135deg, #4f62f5 0%, #3748d1 100%);
        color: #ffffff;
        font-family: "Manrope", sans-serif;
        font-size: 19px;
        font-weight: 800;
      }

      .footer-logo-name {
        font-family: "Manrope", sans-serif;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: -0.6px;
      }

      .footer-logo-name span {
        color: var(--accent);
      }

      .footer-description {
        max-width: 295px;
        margin: 16px 0 20px;
        color: var(--muted);
        font-size: 13px;
        line-height: 1.75;
      }

      .footer-socials {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .footer-social-link {
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--surface-soft);
        color: var(--muted);
        transition:
          border-color 0.18s ease,
          background-color 0.18s ease,
          color 0.18s ease,
          transform 0.15s ease;
      }

      .footer-social-link svg {
        width: 17px;
        height: 17px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.75;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .footer-social-link:hover {
        border-color: var(--accent);
        background: var(--accent-soft);
        color: var(--accent);
        transform: translateY(-2px);
      }

      .footer-column {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 11px;
      }

      .footer-column h3 {
        margin: 0 0 6px;
        color: var(--ink);
        font-family: "Manrope", sans-serif;
        font-size: 13px;
        font-weight: 800;
      }

      .footer-column > a,
      .footer-link {
        color: var(--muted);
        font-size: 12.5px;
        font-weight: 500;
        line-height: 1.5;
        text-decoration: none;
        cursor: pointer;
        transition: color 0.16s ease;
      }

      .footer-column > a:hover,
      .footer-link:hover {
        color: var(--accent);
      }

      .footer-column > p {
        margin: 0;
        color: var(--muted);
        font-size: 12.5px;
        line-height: 1.65;
      }

      .footer-column .footer-email {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        overflow-wrap: anywhere;
        color: var(--accent);
        font-size: 12.5px;
        font-weight: 700;
      }

      .footer-email svg {
        width: 16px;
        height: 16px;
        flex: 0 0 auto;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.75;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .footer-data-info {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        margin-top: 4px;
        padding: 11px 12px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--surface-soft);
        color: var(--muted);
        font-size: 11px;
        line-height: 1.55;
      }

      .footer-data-dot {
        width: 7px;
        height: 7px;
        flex: 0 0 auto;
        margin-top: 5px;
        border-radius: 50%;
        background: #14b87d;
      }

      .footer-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 14px;
        margin-top: 40px;
        padding-top: 20px;
        border-top: 1px solid var(--line);
      }

      .footer-bottom p {
        margin: 0;
        color: var(--muted-light);
        font-size: 12px;
      }

      .footer-copyright {
        font-weight: 600;
      }

      .footer-back-top {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--accent);
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        transition: gap 0.18s ease;
      }

      .footer-back-top:hover {
        gap: 10px;
      }

      .footer-back-top svg {
        width: 15px;
        height: 15px;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .noscript-message {
        margin: 20px;
        padding: 15px;
        border-radius: 10px;
        color: var(--red);
        background: var(--red-soft);
        text-align: center;
      }

      /* =========================================
         RESPONSIVE BREAKPOINTS
      ========================================= */
      @media (max-width: 960px) {
        .card-details {
          grid-template-columns: 1fr 1fr;
        }

        .footer-grid {
          grid-template-columns: 1.3fr 1fr;
          gap: 32px 28px;
        }

        .footer-brand {
          grid-column: 1 / -1;
        }
      }

      @media (max-width: 760px) {
        .topbar {
          padding: 0 20px;
        }

        .page-shell {
          width: min(100% - 36px, 640px);
        }

        .hero {
          align-items: flex-start;
          flex-direction: column;
          gap: 24px;
          padding: 36px 0 26px;
        }

        h1 {
          font-size: clamp(32px, 8.2vw, 42px);
          letter-spacing: -1.6px;
        }

        .hero-description {
          font-size: 14px;
        }

        .dataset-card {
          width: 100%;
          flex: 0 0 auto;
        }

        .dataset-top {
          margin-bottom: 10px;
        }

        .search-panel {
          padding: 20px 18px 18px;
          border-radius: 16px;
        }

        .search-label-tip {
          display: none;
        }

        .search-box {
          gap: 8px;
          min-height: 54px;
          padding: 5px 6px 5px 12px;
        }

        .search-box input {
          font-size: 13.5px;
        }

        .search-submit {
          height: 40px;
          padding: 0 14px;
          font-size: 12px;
        }

        .filter-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .filter-group {
          max-width: none;
        }

        .reset-button {
          grid-column: 1 / -1;
          justify-self: start;
          height: 36px;
          padding-left: 6px;
        }

        .results-section {
          padding-top: 28px;
        }

        .results-note {
          display: none;
        }

        .results-grid {
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .company-card {
          padding: 18px;
        }

        .footer-inner {
          width: min(100% - 36px, 640px);
          padding: 36px 0 20px;
        }

        .footer-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px 20px;
        }

        .footer-bottom {
          align-items: flex-start;
          flex-direction: column;
          gap: 10px;
          margin-top: 28px;
        }
      }

      @media (max-width: 420px) {
        .topbar {
          padding: 0 14px;
        }

        .brand-name {
          font-size: 15.5px;
        }

        .upload-button {
          padding: 0 10px;
          font-size: 11.5px;
        }

        .page-shell,
        .footer-inner {
          width: calc(100% - 28px);
        }

        .search-submit span {
          display: none;
        }

        .search-submit {
          padding: 0 12px;
        }

        .card-details {
          grid-template-columns: 1fr;
          gap: 10px;
        }

        .footer-grid {
          grid-template-columns: 1fr;
        }
      }
    </style>
  </head>
  <body>
    <header class="topbar">
      <a class="brand" href="#top" aria-label="Company Finder home">
        <span class="brand-mark" aria-hidden="true">C</span>
        <span class="brand-name">Company<span>Finder</span></span>
      </a>
      <div class="topbar-right">
        <button
          id="theme-toggle"
          class="theme-toggle"
          type="button"
          aria-label="Switch to dark mode"
          aria-pressed="false"
          title="Switch to dark mode"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8a8.5 8.5 0 1 0 11.6 11.6Z"
            />
          </svg>
        </button>
        <label
          class="upload-button"
          for="csv-upload"
          title="Load a different CSV file"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 15.5v3A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-3"
            />
          </svg>
          <span>Replace CSV</span>
        </label>
        <input
          id="csv-upload"
          class="visually-hidden"
          type="file"
          accept=".csv,text/csv"
        />
      </div>
    </header>

    <main id="top" class="page-shell">
      <section class="hero" aria-labelledby="page-title">
        <div class="hero-copy">
          <div class="eyebrow">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            COMPANY DIRECTORY
          </div>
          <h1 id="page-title">
            Find the right company.<br /><span>Without the guesswork.</span>
          </h1>
          <p class="hero-description">
            Search by company name, previous name, or company number. Even a
            small spelling mistake won't get in your way.
          </p>
        </div>

        <aside class="dataset-card" aria-label="Dataset summary">
          <div class="dataset-top">
            <div class="dataset-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8 7h8M8 11h8M8 15h5"
                />
              </svg>
            </div>
            <span class="dataset-badge">LOCAL CSV</span>
          </div>
          <div class="dataset-number" id="total-companies">—</div>
          <div class="dataset-label">companies in this dataset</div>
          <div class="dataset-divider"></div>
          <div class="dataset-foot">
            <span id="status-dot" class="indicator-dot"></span>
            <span id="dataset-status">Loading company records…</span>
          </div>
        </aside>
      </section>

      <section
        id="search-section"
        class="search-panel"
        aria-label="Search and filter companies"
      >
        <div class="search-label">
          <label for="search-input">Search companies</label>
          <span class="search-label-tip">Fuzzy matching enabled</span>
        </div>

        <form id="search-form" class="search-box" novalidate>
          <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
          </svg>

          <input
            id="search-input"
            type="search"
            maxlength="150"
            autocomplete="off"
            spellcheck="false"
            placeholder="Try a company name, old name, or company number…"
            aria-describedby="search-hint search-feedback"
          />

          <button
            id="clear-search"
            class="clear-search"
            type="button"
            aria-label="Clear search"
            title="Clear search"
            hidden
          >
            ✕
          </button>

          <button id="search-submit" class="search-submit" type="submit">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
            <span>Search</span>
          </button>
        </form>

        <p
          id="search-feedback"
          class="search-feedback"
          role="status"
          aria-live="polite"
          hidden
        ></p>

        <p id="search-hint" class="search-hint">
          Results appear after you click Search or press Enter. Spelling
          mistakes are okay — similar matches will be shown too.
        </p>

        <div class="filter-row">
          <div class="filter-group">
            <label for="state-filter">State</label>
            <div class="select-wrap">
              <select id="state-filter">
                <option value="">All states</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </div>
          </div>

          <div class="filter-group">
            <label for="status-filter">Company status</label>
            <div class="select-wrap">
              <select id="status-filter">
                <option value="">All statuses</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </div>
          </div>

          <button id="reset-filters" class="reset-button" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 11a8 8 0 1 1 2.2 5.5M4 5v6h6" />
            </svg>
            Reset filters
          </button>
        </div>
      </section>

      <section class="results-section" aria-live="polite" aria-busy="true">
        <div class="results-heading">
          <div>
            <div class="results-title-row">
              <h2>Company results</h2>
              <span id="result-count" class="result-count">Loading…</span>
            </div>
            <p id="results-summary" class="results-summary">
              Getting your company directory ready.
            </p>
          </div>
          <div class="results-note">
            <span class="note-check">✓</span>
            Checks current &amp; previous names
          </div>
        </div>

        <div id="results-grid" class="results-grid"></div>

        <div id="empty-state" class="empty-state" hidden>
          <div class="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4 4M8 10.5h5" />
            </svg>
          </div>
          <h3>No companies found</h3>
          <p id="empty-message">
            We couldn't find a company matching that search.
          </p>
          <div class="try-next">
            <strong>Things to try next</strong>
            <ul>
              <li>Check the spelling, or search with fewer letters.</li>
              <li>Try an old company name or part of the company number.</li>
              <li>Clear one or both filters to broaden your results.</li>
            </ul>
          </div>
          <div class="empty-actions">
            <button id="empty-reset" class="primary-button" type="button">
              Clear search and filters
            </button>
            <button
              id="load-demo"
              class="secondary-button"
              type="button"
              hidden
            >
              Load sample dataset
            </button>
          </div>
        </div>

        <div class="load-more-wrap">
          <button id="load-more" class="load-more-button" type="button" hidden>
            Load more companies <span aria-hidden="true">↓</span>
          </button>
        </div>
      </section>
    </main>

    <footer class="site-footer" id="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#top" class="footer-logo">
              <span class="footer-logo-mark">C</span>
              <span class="footer-logo-name">Company<span>Finder</span></span>
            </a>

            <p class="footer-description">
              Find the right company without the guesswork. Search company
              records using current names, previous names, or company numbers
              with ease.
            </p>

            <div class="footer-socials">
              <a
                href="https://github.com/prateek4576"
                class="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.3 0C5.6 1.6 4.4 2 4.4 2a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2-.5.5-.6 1.1-.5 2.1V21"
                  />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/prateek-jangir-software-developer/"
                class="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"
                  />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div class="footer-column">
            <h3>Quick Links</h3>
            <a href="#top">Home</a>
            <a href="#search-section">Search Companies</a>
            <a href="#results-grid">Company Results</a>
            <a href="#site-footer">About</a>
          </div>

          <div class="footer-column">
            <h3>Explore Directory</h3>
            <a href="#search-section">Search by Company Name</a>
            <a href="#search-section">Search by Old Name</a>
            <a href="#search-section">Search by Company Number</a>
            <a href="#search-section">Filter by State</a>
            <a href="#search-section">Filter by Status</a>
            <label class="footer-link" for="csv-upload">Replace CSV</label>
          </div>

          <div class="footer-column footer-contact">
            <h3>Contact &amp; Information</h3>
            <p>Have questions or suggestions? Feel free to get in touch.</p>
            <a href="mailto:prateekjangir4576@gmail.com" class="footer-email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              prateekjangir4576@gmail.com
            </a>
            <div class="footer-data-info">
              <span class="footer-data-dot"></span>
              <span>
                Company data is loaded from your selected CSV and stays private
                in this browser session.
              </span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="footer-copyright">
            © <span id="footer-year">2026</span> Company Finder. All rights
            reserved.
          </p>
          <p class="footer-bottom-note">Built for easier company discovery.</p>
          <a href="#top" class="footer-back-top">
            Back to top
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>

    <div
      id="toast-region"
      class="toast-region"
      aria-live="polite"
      aria-atomic="true"
    ></div>

    <noscript>
      <div class="noscript-message">
        Please enable JavaScript to use Company Finder.
      </div>
    </noscript>

    <script>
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
                record.old_name ||
                record.previous_name ||
                record.former_name ||
                "",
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

      function getMatchScore(company, query) {
        if (!query.trim()) return 1;
        return Math.max(
          scoreField(query, company.name, 1),
          scoreField(query, company.old_name, 0.97),
          scoreField(query, company.company_number, 1.04),
        );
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

      function renderCard(company, index) {
        const oldName = company.old_name
          ? `<p class="old-name"><strong>Previously:</strong> ${escapeHTML(company.old_name)}</p>`
          : "";

        return `
          <article class="company-card" style="animation-delay:${Math.min(index * 24, 240)}ms">
            <div class="card-topline">
              <h3 class="company-name">${escapeHTML(company.name || "Name not listed")}</h3>
              <span class="status-badge ${statusClass(company.status)}">${escapeHTML(company.status || "Status not listed")}</span>
            </div>
            ${oldName}
            <div class="company-number-row">
              <span class="company-number-label">COMPANY NO.</span>
              <span class="company-number">${escapeHTML(company.company_number || "Not listed")}</span>
              ${
                company.company_number
                  ? `<button class="copy-button" type="button" data-copy="${escapeHTML(company.company_number)}" aria-label="Copy company number" title="Copy company number">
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

      function getFilteredCompanies() {
        const query = submittedQuery;
        const selectedState = elements.state.value;
        const selectedStatus = elements.status.value;

        return companies
          .map((company) => ({ company, score: getMatchScore(company, query) }))
          .filter((item) => item.score > 0)
          .filter(
            (item) => !selectedState || item.company.state === selectedState,
          )
          .filter(
            (item) => !selectedStatus || item.company.status === selectedStatus,
          )
          .sort((a, b) => {
            if (query && b.score !== a.score) return b.score - a.score;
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
        const hasFilters = Boolean(elements.state.value || elements.status.value);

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
        elements.state.value = "";
        elements.status.value = "";
        visibleLimit = PAGE_SIZE;
        render();
      }

      function clearSearchAndFilters() {
        elements.search.value = "";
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
        const parsed = parseCSV(text);
        if (!parsed.length) {
          throw new Error("No company records were found in this CSV file.");
        }

        companies = parsed;
        sourceName = fileName || "companies.csv";
        elements.search.value = "";
        elements.state.value = "";
        elements.status.value = "";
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
          elements.summary.textContent = "Select a CSV file or load the sample dataset to start searching.";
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
        render();
      });

      elements.clearSearch.addEventListener("click", () => {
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
        const button = event.target.closest("[data-copy]");
        if (!button) return;

        const value = button.dataset.copy;
        const originalIcon = button.dataset.originalIcon || button.innerHTML;
        button.dataset.originalIcon = originalIcon;

        try {
          await navigator.clipboard.writeText(value);
          button.innerHTML = '<span aria-hidden="true">✓</span>';
          button.classList.add("copied");
          button.setAttribute("aria-label", "Company number copied");
          button.title = "Copied";
          showToast("Company number copied to clipboard.", "success");

          window.clearTimeout(button.copyResetTimer);
          button.copyResetTimer = window.setTimeout(() => {
            button.innerHTML = originalIcon;
            button.classList.remove("copied");
            button.setAttribute("aria-label", "Copy company number");
            button.title = "Copy company number";
            delete button.dataset.originalIcon;
            delete button.copyResetTimer;
          }, 1300);
        } catch (error) {
          showToast("Copy is not available in this browser.", "error");
        }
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
    </script>
  </body>
</html>

```

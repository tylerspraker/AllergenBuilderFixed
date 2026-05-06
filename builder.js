const GUEST_INDEX_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n  <meta name=\"theme-color\" content=\"#221136\" />\n  <title>Restaurant Allergen Guide</title>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap\" rel=\"stylesheet\">\n  <link rel=\"stylesheet\" href=\"styles.css\" />\n</head>\n<body>\n  <div class=\"app-shell\">\n    <header class=\"hero\" aria-labelledby=\"page-title\">\n      <nav class=\"topbar\" aria-label=\"Site header\">\n        <a class=\"logo\" href=\"#top\" aria-label=\"Restaurant Allergen Guide Home\">\n          <span class=\"logo-mark\">T</span>\n          <span class=\"logo-text\" data-restaurant-name>Restaurant Name</span>\n        </a>\n        <button class=\"ghost-button\" id=\"reset-button\" type=\"button\">Reset</button>\n      </nav>\n\n      <section class=\"hero-card\" id=\"top\">\n        <div class=\"hero-copy\">\n          <p class=\"restaurant-label\" data-restaurant-name>Restaurant Name</p>\n          <h1 id=\"page-title\">Find allergy-friendly menu options fast.</h1>\n          <p class=\"hero-subtitle\">\n            Tap an allergen (or multiple allergens) below to instantly see which menu items contain it and which items do not.\n          </p>\n        </div>\n\n        <div class=\"hero-panel\" aria-label=\"Current selection summary\">\n          <span class=\"panel-label\">Selected allergen(s)</span>\n          <strong id=\"selected-allergen\">None selected</strong>\n          <span class=\"panel-note\" id=\"selected-note\">Select one or more allergens to begin.</span>\n        </div>\n      </section>\n    </header>\n\n    <main class=\"content\">\n      <section class=\"controls-card\" aria-labelledby=\"allergen-heading\">\n        <div class=\"section-heading\">\n          <div>\n            <p class=\"eyebrow\">Step 1</p>\n            <h2 id=\"allergen-heading\">Choose an allergen</h2>\n          </div>\n          <span class=\"small-pill\" id=\"item-total\">0 menu items</span>\n        </div>\n\n        <div class=\"allergen-grid\" id=\"allergen-buttons\" role=\"list\" aria-label=\"Allergen filters\"></div>\n\n\n        <div class=\"selected-chips-wrap\" aria-live=\"polite\">\n          <div class=\"selected-chips-header\">\n            <span>Selected allergen(s)</span>\n            <button class=\"clear-selection-button\" id=\"clear-selection-button\" type=\"button\">Clear all</button>\n          </div>\n          <div class=\"selected-chips\" id=\"selected-chips\">\n            <span class=\"empty-chip-message\">No allergens selected yet.</span>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"status-grid\" aria-label=\"Allergen counts\">\n        <article class=\"stat-card safe-stat\">\n          <span class=\"stat-label\">Clear</span>\n          <strong id=\"free-count\">0</strong>\n          <span class=\"stat-caption\">items without the selected allergen(s)</span>\n        </article>\n        <article class=\"stat-card caution-stat\">\n          <span class=\"stat-label\">Cross contamination</span>\n          <strong id=\"cross-count\">0</strong>\n          <span class=\"stat-caption\">items with possible cross-contact</span>\n        </article>\n        <article class=\"stat-card danger-stat\">\n          <span class=\"stat-label\">Contains</span>\n          <strong id=\"contains-count\">0</strong>\n          <span class=\"stat-caption\">items that contain selected allergen(s)</span>\n        </article>\n      </section>\n\n      <section class=\"results-shell\" aria-labelledby=\"results-heading\">\n        <div class=\"section-heading results-heading-row\">\n          <div>\n            <p class=\"eyebrow\">Step 2</p>\n            <h2 id=\"results-heading\">Review your results</h2>\n          </div>\n        </div>\n\n        <div class=\"results-grid\">\n          <article class=\"result-card free-card\" id=\"free-section\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">May be options</p>\n                <h3>Does not contain selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"free-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"free-list\"></div>\n          </article>\n\n          <article class=\"result-card cross-card\" id=\"cross-section\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Ask server</p>\n                <h3>Possible cross contamination</h3>\n              </div>\n              <span class=\"result-count\" id=\"cross-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"cross-list\"></div>\n          </article>\n\n          <article class=\"result-card contains-card\" id=\"contains-section\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Avoid</p>\n                <h3>Contains selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"contains-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"contains-list\"></div>\n          </article>\n        </div>\n      </section>\n\n      <section class=\"disclaimer\" aria-label=\"Allergy disclaimer\">\n        <strong>Important:</strong>\n        <span><span id=\"disclaimer-text\">Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.</span></span>\n      </section>\n    </main>\n  </div>\n\n\n  <div class=\"sticky-results-bar\" id=\"sticky-results-bar\" aria-live=\"polite\">\n    <div class=\"sticky-results-copy\">\n      <strong id=\"selected-count-label\">No allergens selected</strong>\n      <span>Select all allergens that apply, then review your results.</span>\n    </div>\n    <button class=\"view-results-button\" id=\"view-results-button\" type=\"button\">View Results</button>\n  </div>\n\n  <script src=\"menu-data.js\"></script>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n";
const GUEST_STYLES_CSS = ":root {\n  --caution: #f2c14e;\n  --caution-2: #ffe7a3;\n  --bg: #09050f;\n  --bg-2: #13091f;\n  --surface: rgba(255, 255, 255, 0.075);\n  --surface-strong: rgba(255, 255, 255, 0.12);\n  --surface-soft: rgba(255, 255, 255, 0.045);\n  --purple: #2b1243;\n  --purple-2: #42185f;\n  --yellow: #d5a019;\n  --yellow-2: #f0c960;\n  --red: #8e2018;\n  --red-2: #ff7666;\n  --safe: #40d98f;\n  --safe-2: #a7f3c1;\n  --text: #fffaf4;\n  --muted: #cabde5;\n  --muted-2: #9f92be;\n  --border: rgba(255, 255, 255, 0.13);\n  --border-strong: rgba(255, 255, 255, 0.22);\n  --shadow: 0 24px 70px rgba(0, 0, 0, 0.45);\n  --radius-sm: 14px;\n  --radius-md: 20px;\n  --radius-lg: 28px;\n  --radius-pill: 999px;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml {\n  scroll-behavior: smooth;\n}\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  color: var(--text);\n  background:\n    radial-gradient(circle at 12% 0%, rgba(213, 160, 25, 0.26), transparent 28rem),\n    radial-gradient(circle at 88% 12%, rgba(142, 32, 24, 0.38), transparent 26rem),\n    radial-gradient(circle at 50% -8%, rgba(98, 38, 142, 0.55), transparent 34rem),\n    linear-gradient(145deg, #07030d 0%, #13081e 48%, #08040d 100%);\n  background-attachment: fixed;\n}\n\nbody::before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0.25;\n  background-image:\n    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);\n  background-size: 46px 46px;\n  mask-image: linear-gradient(to bottom, black, transparent 75%);\n}\n\nbutton,\ninput {\n  font: inherit;\n}\n\nbutton,\na {\n  -webkit-tap-highlight-color: transparent;\n}\n\n.app-shell {\n  position: relative;\n  z-index: 1;\n  width: min(1120px, 100%);\n  margin: 0 auto;\n  padding: 18px 16px 40px;\n}\n\n.topbar {\n  position: sticky;\n  top: 12px;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n  padding: 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  background: rgba(9, 5, 15, 0.68);\n  backdrop-filter: blur(22px);\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.25);\n}\n\n.logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text);\n  text-decoration: none;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.logo-mark {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffe28a 0%, var(--yellow) 48%, #b12a21 100%);\n  box-shadow: 0 12px 30px rgba(213, 160, 25, 0.2);\n}\n\n.logo-text {\n  font-size: 0.95rem;\n  max-width: 54vw;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ghost-button {\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.06);\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n  transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;\n}\n\n.ghost-button:hover {\n  transform: translateY(-1px);\n  border-color: var(--border-strong);\n  background: rgba(255, 255, 255, 0.11);\n}\n\n.hero-card,\n.controls-card,\n.result-card,\n.stat-card,\n.disclaimer {\n  border: 1px solid var(--border);\n  background: linear-gradient(160deg, rgba(255, 255, 255, 0.105), rgba(255, 255, 255, 0.045));\n  backdrop-filter: blur(22px);\n  box-shadow: var(--shadow);\n}\n\n.hero-card {\n  display: grid;\n  gap: 18px;\n  grid-template-columns: 1fr;\n  align-items: stretch;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 34px;\n}\n\n.hero-copy {\n  position: relative;\n  z-index: 1;\n}\n\n.eyebrow {\n  margin: 0 0 8px;\n  color: var(--yellow-2);\n  font-size: 0.74rem;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n\n.restaurant-label {\n  display: inline-flex;\n  align-items: center;\n  width: fit-content;\n  margin: 0 0 10px;\n  padding: 8px 12px;\n  border: 1px solid rgba(240, 201, 96, 0.42);\n  border-radius: var(--radius-pill);\n  color: #fff8dd;\n  background: linear-gradient(135deg, rgba(213, 160, 25, 0.23), rgba(142, 32, 24, 0.16));\n  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);\n  font-size: 0.82rem;\n  font-weight: 900;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\nh1,\nh2,\nh3,\np {\n  margin-top: 0;\n}\n\nh1 {\n  max-width: 760px;\n  margin-bottom: 12px;\n  font-size: clamp(2.2rem, 9vw, 5.7rem);\n  line-height: 0.92;\n  letter-spacing: -0.075em;\n}\n\n.hero-subtitle {\n  max-width: 660px;\n  margin-bottom: 0;\n  color: var(--muted);\n  font-size: clamp(1rem, 2vw, 1.2rem);\n  line-height: 1.6;\n}\n\n.hero-panel {\n  position: relative;\n  display: grid;\n  align-content: end;\n  min-height: 190px;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 26px;\n  background:\n    radial-gradient(circle at top right, rgba(255, 224, 138, 0.46), transparent 12rem),\n    linear-gradient(145deg, rgba(142, 32, 24, 0.74), rgba(43, 18, 67, 0.9));\n  border: 1px solid rgba(255, 255, 255, 0.16);\n}\n\n.hero-panel::before {\n  content: \"\";\n  position: absolute;\n  width: 160px;\n  height: 160px;\n  right: -40px;\n  top: -30px;\n  border-radius: 50%;\n  background: rgba(213, 160, 25, 0.36);\n  filter: blur(2px);\n}\n\n.panel-label,\n.panel-note {\n  position: relative;\n  color: rgba(255, 250, 244, 0.74);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.hero-panel strong {\n  position: relative;\n  display: block;\n  margin: 10px 0;\n  font-size: clamp(2rem, 10vw, 4rem);\n  line-height: 0.92;\n  letter-spacing: -0.055em;\n}\n\n.content {\n  display: grid;\n  gap: 16px;\n  margin-top: 16px;\n}\n\n.controls-card {\n  padding: 18px;\n  border-radius: var(--radius-lg);\n}\n\n.section-heading {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n\n.section-heading h2 {\n  margin: 0;\n  font-size: clamp(1.35rem, 4vw, 2.1rem);\n  letter-spacing: -0.045em;\n}\n\n.small-pill {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  min-height: 34px;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--muted);\n  background: rgba(255, 255, 255, 0.055);\n  font-size: 0.82rem;\n  font-weight: 800;\n}\n\n.allergen-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.allergen-button {\n  position: relative;\n  min-height: 56px;\n  overflow: hidden;\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  padding: 13px 13px 13px 44px;\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.055);\n  text-align: left;\n  cursor: pointer;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  transition: transform 160ms ease, background 160ms ease, border-color 160ms ease, box-shadow 160ms ease;\n}\n\n.allergen-button::before {\n  content: \"\";\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  width: 18px;\n  height: 18px;\n  transform: translateY(-50%);\n  border-radius: 50%;\n  background: linear-gradient(145deg, var(--purple-2), var(--red));\n  box-shadow: inset 0 0 0 5px rgba(255, 255, 255, 0.16);\n}\n\n.allergen-button:hover {\n  transform: translateY(-2px);\n  border-color: var(--border-strong);\n  background: rgba(255, 255, 255, 0.095);\n}\n\n.allergen-button.active {\n  color: #21102d;\n  border-color: rgba(255, 255, 255, 0.44);\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 42%, #bf3329 100%);\n  box-shadow: 0 18px 40px rgba(213, 160, 25, 0.18);\n}\n\n.allergen-button.active::before {\n  background: #21102d;\n  box-shadow: inset 0 0 0 5px rgba(255, 255, 255, 0.22);\n}\n\n.selected-chips-wrap {\n  display: grid;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 14px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  background: rgba(0, 0, 0, 0.18);\n}\n\n.selected-chips-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 900;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n\n.clear-selection-button {\n  border: 1px solid rgba(64, 217, 143, 0.42);\n  border-radius: var(--radius-pill);\n  color: #d9ffe8;\n  background: rgba(64, 217, 143, 0.13);\n  padding: 7px 10px;\n  cursor: pointer;\n  font-size: 0.72rem;\n  font-weight: 900;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.clear-selection-button:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.selected-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  min-height: 36px;\n  align-items: center;\n}\n\n.selected-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.34);\n  border-radius: var(--radius-pill);\n  padding: 8px 10px 8px 12px;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 45%, #bf3329 100%);\n  cursor: pointer;\n  font-size: 0.84rem;\n  font-weight: 900;\n}\n\n.selected-chip strong {\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  color: #ffeaa2;\n  background: rgba(33, 16, 45, 0.9);\n  line-height: 1;\n}\n\n.empty-chip-message {\n  color: var(--muted-2);\n  font-size: 0.92rem;\n}\n\n.status-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.stat-card {\n  display: grid;\n  gap: 4px;\n  min-height: 130px;\n  padding: 18px;\n  border-radius: 26px;\n}\n\n.stat-label,\n.stat-caption {\n  color: var(--muted);\n  font-weight: 700;\n}\n\n.stat-label {\n  font-size: 0.75rem;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n\n.stat-card strong {\n  display: block;\n  font-size: clamp(2.25rem, 11vw, 4rem);\n  line-height: 0.95;\n  letter-spacing: -0.07em;\n}\n\n.stat-caption {\n  margin-top: auto;\n  font-size: 0.82rem;\n}\n\n.danger-stat {\n  background:\n    radial-gradient(circle at 90% 0%, rgba(255, 118, 102, 0.28), transparent 10rem),\n    linear-gradient(160deg, rgba(142, 32, 24, 0.34), rgba(255, 255, 255, 0.045));\n}\n\n.safe-stat {\n  background:\n    radial-gradient(circle at 90% 0%, rgba(64, 217, 143, 0.34), transparent 10rem),\n    linear-gradient(160deg, rgba(64, 217, 143, 0.18), rgba(255, 255, 255, 0.045));\n}\n\n.caution-stat {\n  background:\n    radial-gradient(circle at 90% 0%, rgba(242, 193, 78, 0.34), transparent 10rem),\n    linear-gradient(160deg, rgba(242, 193, 78, 0.18), rgba(255, 255, 255, 0.045));\n}\n\n\n.results-shell {\n  display: grid;\n  gap: 14px;\n}\n\n.results-heading-row {\n  align-items: center;\n  margin-bottom: 0;\n}\n\n.segmented-control {\n  display: none;\n  padding: 4px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  background: rgba(255, 255, 255, 0.055);\n}\n\n.segmented-control a {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 34px;\n  padding: 8px 12px;\n  border-radius: var(--radius-pill);\n  color: var(--muted);\n  text-decoration: none;\n  font-size: 0.8rem;\n  font-weight: 800;\n}\n\n.segmented-control a:hover {\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.results-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 14px;\n}\n\n.result-card {\n  overflow: hidden;\n  border-radius: var(--radius-lg);\n}\n\n.result-card-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px;\n  border-bottom: 1px solid var(--border);\n}\n\n.card-kicker {\n  margin: 0 0 5px;\n  color: var(--muted-2);\n  font-size: 0.72rem;\n  font-weight: 900;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n\n.result-card h3 {\n  margin: 0;\n  font-size: 1.18rem;\n  letter-spacing: -0.04em;\n}\n\n.result-count {\n  display: grid;\n  place-items: center;\n  min-width: 44px;\n  height: 44px;\n  border-radius: 15px;\n  font-size: 1.15rem;\n  font-weight: 900;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid var(--border);\n}\n\n.contains-card .result-count {\n  color: #ffd4cf;\n}\n\n.free-card .result-count {\n  color: var(--safe-2);\n}\n\n.cross-card .result-count {\n  color: var(--caution-2);\n}\n\n.cross-card .item-badge {\n  color: #fff4cf;\n  background: rgba(242, 193, 78, 0.18);\n  border: 1px solid rgba(242, 193, 78, 0.46);\n}\n\n\n.result-list {\n  display: grid;\n  gap: 10px;\n  padding: 14px;\n}\n\n.category-group {\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 20px;\n  background: rgba(0, 0, 0, 0.16);\n  overflow: hidden;\n}\n\n.category-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 12px 13px;\n  background: rgba(255, 255, 255, 0.045);\n}\n\n.category-title {\n  margin: 0;\n  color: var(--text);\n  font-size: 0.83rem;\n  font-weight: 900;\n  letter-spacing: 0.07em;\n  text-transform: uppercase;\n}\n\n.category-count {\n  color: var(--muted);\n  font-size: 0.72rem;\n  font-weight: 800;\n  white-space: nowrap;\n}\n\n.item-list {\n  display: grid;\n  gap: 1px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.item-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 13px;\n  background: rgba(255, 255, 255, 0.022);\n}\n\n.item-name {\n  font-weight: 700;\n  line-height: 1.35;\n}\n\n.item-badge {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  min-height: 28px;\n  padding: 5px 9px;\n  border-radius: var(--radius-pill);\n  font-size: 0.7rem;\n  font-weight: 900;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n\n.contains-card .item-badge {\n  color: #ffe2de;\n  background: rgba(142, 32, 24, 0.35);\n  border: 1px solid rgba(255, 118, 102, 0.35);\n}\n\n.free-card .item-badge {\n  color: #d9ffe8;\n  background: rgba(64, 217, 143, 0.16);\n  border: 1px solid rgba(64, 217, 143, 0.38);\n}\n\n.empty-state {\n  padding: 22px;\n  color: var(--muted);\n  text-align: center;\n  line-height: 1.5;\n}\n\n.disclaimer {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 16px;\n  border-radius: 22px;\n  color: var(--muted);\n  line-height: 1.5;\n}\n\n.disclaimer strong {\n  color: var(--yellow-2);\n  white-space: nowrap;\n}\n\n@media (min-width: 680px) {\n  .app-shell {\n    padding: 24px 24px 54px;\n  }\n\n  .hero-card {\n    grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.65fr);\n    padding: 28px;\n  }\n\n  .allergen-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n}\n\n@media (min-width: 960px) {\n  .results-grid {\n    grid-template-columns: 1fr 1fr;\n    align-items: start;\n  }\n\n  .allergen-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 460px) {\n  .app-shell {\n    padding-left: 12px;\n    padding-right: 12px;\n  }\n\n  .logo-text {\n    display: none;\n  }\n\n  .hero-card,\n  .controls-card {\n    border-radius: 26px;\n  }\n\n  .hero-card {\n    padding: 18px;\n  }\n\n  .hero-panel {\n    min-height: 148px;\n  }\n\n  .allergen-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .status-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .section-heading {\n    display: grid;\n  }\n\n  .small-pill {\n    width: fit-content;\n  }\n}\n\n\n/* Sticky View Results action bar */\nbody {\n  padding-bottom: 112px;\n}\n\n.sticky-results-bar {\n  position: fixed;\n  left: 50%;\n  bottom: 16px;\n  transform: translateX(-50%) translateY(130%);\n  z-index: 50;\n  width: min(920px, calc(100% - 24px));\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 12px;\n  border: 1px solid rgba(255, 255, 255, 0.14);\n  border-radius: 24px;\n  background: rgba(20, 9, 32, 0.92);\n  box-shadow: 0 22px 70px rgba(0, 0, 0, 0.55);\n  backdrop-filter: blur(18px);\n  opacity: 0;\n  pointer-events: none;\n  transition: transform 0.24s ease, opacity 0.24s ease;\n}\n\n.sticky-results-bar.visible {\n  transform: translateX(-50%) translateY(0);\n  opacity: 1;\n  pointer-events: auto;\n}\n\n.sticky-results-copy {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n}\n\n.sticky-results-copy strong {\n  color: var(--yellow-2);\n  font-size: 0.92rem;\n}\n\n.sticky-results-copy span {\n  color: var(--muted);\n  font-size: 0.78rem;\n  line-height: 1.25;\n}\n\n.view-results-button {\n  border: 0;\n  border-radius: 999px;\n  padding: 12px 18px;\n  white-space: nowrap;\n  font-weight: 800;\n  color: #20112d;\n  background: linear-gradient(135deg, var(--yellow-2), var(--yellow));\n  box-shadow: 0 12px 26px rgba(216, 163, 26, 0.22);\n  cursor: pointer;\n}\n\n.view-results-button:active {\n  transform: translateY(1px);\n}\n\n@media (max-width: 520px) {\n  .sticky-results-bar {\n    bottom: 10px;\n    width: calc(100% - 18px);\n    border-radius: 22px;\n    align-items: stretch;\n  }\n\n  .view-results-button {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n}\n\n\n/* Selected allergen chips: allow longer labels like Soy/Soybeans to show */\n.selected-allergens,\n.selected-allergen-list,\n.selected-chips,\n#selected-allergens,\n#selected-chips {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center;\n  gap: 8px !important;\n  overflow: visible !important;\n  max-width: 100% !important;\n}\n\n.selected-allergen-chip,\n.selected-chip,\n.chip-selected,\n#selected-allergens .chip,\n#selected-chips .chip {\n  max-width: 100% !important;\n  min-width: fit-content;\n  width: auto !important;\n  white-space: normal !important;\n  overflow: visible !important;\n  text-overflow: clip !important;\n  overflow-wrap: anywhere;\n  word-break: normal;\n  flex: 0 1 auto !important;\n  line-height: 1.15;\n}\n\n.selected-allergen-chip span,\n.selected-chip span,\n.chip-selected span,\n#selected-allergens .chip span,\n#selected-chips .chip span {\n  white-space: normal !important;\n  overflow: visible !important;\n  text-overflow: clip !important;\n}\n\n@media (max-width: 520px) {\n  .selected-allergen-chip,\n  .selected-chip,\n  .chip-selected,\n  #selected-allergens .chip,\n  #selected-chips .chip {\n    font-size: 0.76rem;\n    padding: 8px 10px;\n  }\n}\n\n\n@media (max-width: 720px) {\n  .status-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n\n/* Data-driven cross contamination styling */\n.cross-card .result-count {\n  color: var(--caution-2, #ffe7a3);\n}\n\n.cross-card .item-badge {\n  color: #fff4cf;\n  background: rgba(242, 193, 78, 0.18);\n  border: 1px solid rgba(242, 193, 78, 0.46);\n}\n\n.caution-stat {\n  background:\n    radial-gradient(circle at 90% 0%, rgba(242, 193, 78, 0.34), transparent 10rem),\n    linear-gradient(160deg, rgba(242, 193, 78, 0.18), rgba(255, 255, 255, 0.045));\n}\n\n@media (min-width: 960px) {\n  .results-grid {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n}\n\n@media (max-width: 720px) {\n  .status-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n\n.priority-note {\n  margin: 8px 0 0;\n  color: var(--text-muted);\n  font-size: 0.82rem;\n  line-height: 1.45;\n}\n\n.priority-note strong {\n  color: #ffd1ca;\n}\n\n\n/* Clear All button: red reset styling */\n#clear-selection-button,\n.clear-all-button,\n#clear-all,\nbutton[data-action=\"clear-all\"],\n.selected-clear,\n.clear-selected,\n.clear-filters {\n  color: #fff7f5 !important;\n  background: linear-gradient(135deg, #c0392b, #8c1c13) !important;\n  border: 1px solid rgba(255, 205, 198, 0.58) !important;\n  box-shadow: 0 10px 24px rgba(140, 28, 19, 0.34) !important;\n}\n\n#clear-selection-button:hover,\n.clear-all-button:hover,\n#clear-all:hover,\nbutton[data-action=\"clear-all\"]:hover,\n.selected-clear:hover,\n.clear-selected:hover,\n.clear-filters:hover {\n  transform: translateY(-1px);\n  background: linear-gradient(135deg, #d34a3d, #9f2017) !important;\n  border-color: rgba(255, 226, 222, 0.78) !important;\n}\n\n#clear-selection-button:disabled,\n.clear-all-button:disabled,\n#clear-all:disabled,\n.selected-clear:disabled,\n.clear-selected:disabled,\n.clear-filters:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n  transform: none;\n}\n\n\n/* Optional menu item descriptions generated by AlerGen Builder */\n.item-copy {\n  display: grid;\n  gap: 4px;\n  min-width: 0;\n}\n\n.item-description {\n  display: block;\n  color: var(--muted);\n  font-size: 0.82rem;\n  line-height: 1.35;\n}\n";
const GUEST_SCRIPT_JS = "/* Generated by AlerGen Builder V1 */\nconst state = {\n  selectedAllergens: []\n};\n\nconst elements = {\n  buttons: document.getElementById(\"allergen-buttons\"),\n  selectedAllergen: document.getElementById(\"selected-allergen\"),\n  selectedNote: document.getElementById(\"selected-note\"),\n  itemTotal: document.getElementById(\"item-total\"),\n  reset: document.getElementById(\"reset-button\"),\n  clearSelection: document.getElementById(\"clear-selection-button\"),\n  selectedChips: document.getElementById(\"selected-chips\"),\n  containsCount: document.getElementById(\"contains-count\"),\n  crossCount: document.getElementById(\"cross-count\"),\n  freeCount: document.getElementById(\"free-count\"),\n  containsCountSmall: document.getElementById(\"contains-count-small\"),\n  crossCountSmall: document.getElementById(\"cross-count-small\"),\n  freeCountSmall: document.getElementById(\"free-count-small\"),\n  containsList: document.getElementById(\"contains-list\"),\n  crossList: document.getElementById(\"cross-list\"),\n  freeList: document.getElementById(\"free-list\"),\n  stickyResultsBar: document.getElementById(\"sticky-results-bar\"),\n  viewResultsButton: document.getElementById(\"view-results-button\"),\n  selectedCountLabel: document.getElementById(\"selected-count-label\")\n};\n\nfunction applyRestaurantBranding() {\n  const name = RESTAURANT_INFO?.name || \"Restaurant Name\";\n  document.title = `${name} Allergen Guide`;\n\n  document.querySelectorAll(\"[data-restaurant-name]\").forEach((node) => {\n    node.textContent = name;\n  });\n\n  const logoMark = document.querySelector(\".logo-mark\");\n  if (logoMark) logoMark.textContent = name.trim().charAt(0).toUpperCase() || \"A\";\n\n  const logo = document.querySelector(\".logo\");\n  if (logo) logo.setAttribute(\"aria-label\", `${name} Allergen Guide Home`);\n\n  const disclaimerText = document.getElementById(\"disclaimer-text\");\n  if (disclaimerText && RESTAURANT_INFO?.disclaimer) {\n    disclaimerText.textContent = RESTAURANT_INFO.disclaimer;\n  }\n}\n\nfunction init() {\n  applyRestaurantBranding();\n  elements.itemTotal.textContent = `${MENU_ITEMS.length} menu item${MENU_ITEMS.length === 1 ? \"\" : \"s\"}`;\n  renderButtons();\n  bindEvents();\n  render();\n}\n\nfunction renderButtons() {\n  elements.buttons.innerHTML = \"\";\n\n  ALLERGENS.forEach((allergen) => {\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.className = \"allergen-button\";\n    button.dataset.allergen = allergen;\n    button.setAttribute(\"aria-pressed\", \"false\");\n    button.textContent = allergen;\n    button.addEventListener(\"click\", () => {\n      toggleAllergen(allergen);\n      render();\n    });\n\n    elements.buttons.appendChild(button);\n  });\n}\n\nfunction bindEvents() {\n  elements.reset.addEventListener(\"click\", clearSelections);\n  elements.clearSelection.addEventListener(\"click\", clearSelections);\n\n  elements.viewResultsButton.addEventListener(\"click\", () => {\n    document.getElementById(\"results-heading\").scrollIntoView({ behavior: \"smooth\", block: \"start\" });\n  });\n}\n\nfunction toggleAllergen(allergen) {\n  if (state.selectedAllergens.includes(allergen)) {\n    state.selectedAllergens = state.selectedAllergens.filter((item) => item !== allergen);\n  } else {\n    state.selectedAllergens = [...state.selectedAllergens, allergen];\n  }\n}\n\nfunction getItemStatus(item, selected) {\n  if (!selected.length) return \"none\";\n\n  const containsDirectAllergen = selected.some((allergen) => (item.allergens || []).includes(allergen));\n  if (containsDirectAllergen) return \"contains\";\n\n  const hasCrossContaminationWarning = selected.some((allergen) =>\n    (item.crossContamination || []).includes(allergen)\n  );\n  if (hasCrossContaminationWarning) return \"cross\";\n\n  return \"clear\";\n}\n\nfunction render() {\n  updateActiveButtons();\n  updateStickyResultsBar();\n  renderSelectedChips();\n\n  const selected = state.selectedAllergens;\n  const selectedLabel = formatSelectedAllergens(selected);\n\n  const contains = selected.length\n    ? MENU_ITEMS.filter((item) => getItemStatus(item, selected) === \"contains\")\n    : [];\n\n  const cross = selected.length\n    ? MENU_ITEMS.filter((item) => getItemStatus(item, selected) === \"cross\")\n    : [];\n\n  const free = selected.length\n    ? MENU_ITEMS.filter((item) => getItemStatus(item, selected) === \"clear\")\n    : [];\n\n  elements.selectedAllergen.textContent = selectedLabel;\n\n  if (!selected.length) {\n    elements.selectedNote.textContent = \"Select one or more allergens to begin.\";\n  } else {\n    elements.selectedNote.textContent = `Showing ${selectedLabel} results`;\n  }\n\n  updateCount(elements.freeCount, free.length);\n  updateCount(elements.crossCount, cross.length);\n  updateCount(elements.containsCount, contains.length);\n\n  elements.freeCountSmall.textContent = free.length;\n  elements.crossCountSmall.textContent = cross.length;\n  elements.containsCountSmall.textContent = contains.length;\n\n  renderGroupedItems(\n    elements.freeList,\n    free,\n    \"Clear\",\n    selected.length ? \"No items are listed without the selected allergen(s).\" : \"Select one or more allergens to see items that do not contain them.\"\n  );\n\n  renderGroupedItems(\n    elements.crossList,\n    cross,\n    \"Cross Contamination\",\n    selected.length ? \"No items are marked for cross contamination with the selected allergen(s).\" : \"Select one or more allergens to see possible cross contamination items.\"\n  );\n\n  renderGroupedItems(\n    elements.containsList,\n    contains,\n    \"Contains\",\n    selected.length ? \"No items contain the selected allergen(s).\" : \"Select one or more allergens to see items that contain them.\"\n  );\n}\n\nfunction clearSelections() {\n  state.selectedAllergens = [];\n  render();\n}\n\nfunction removeAllergen(allergen) {\n  state.selectedAllergens = state.selectedAllergens.filter((item) => item !== allergen);\n  render();\n}\n\nfunction renderSelectedChips() {\n  elements.selectedChips.innerHTML = \"\";\n\n  if (!state.selectedAllergens.length) {\n    const empty = document.createElement(\"span\");\n    empty.className = \"empty-chip-message\";\n    empty.textContent = \"No allergens selected yet.\";\n    elements.selectedChips.appendChild(empty);\n    elements.clearSelection.disabled = true;\n    return;\n  }\n\n  elements.clearSelection.disabled = false;\n\n  state.selectedAllergens.forEach((allergen) => {\n    const chip = document.createElement(\"button\");\n    chip.type = \"button\";\n    chip.className = \"selected-chip\";\n    chip.setAttribute(\"aria-label\", `Remove ${allergen}`);\n    chip.innerHTML = `<span>${allergen}</span><strong aria-hidden=\"true\">\u00d7</strong>`;\n    chip.addEventListener(\"click\", () => removeAllergen(allergen));\n    elements.selectedChips.appendChild(chip);\n  });\n}\n\nfunction updateStickyResultsBar() {\n  const count = state.selectedAllergens.length;\n\n  if (!count) {\n    elements.stickyResultsBar.classList.remove(\"visible\");\n    elements.selectedCountLabel.textContent = \"No allergens selected\";\n    return;\n  }\n\n  elements.stickyResultsBar.classList.add(\"visible\");\n  elements.selectedCountLabel.textContent = `${count} allergen${count === 1 ? \"\" : \"s\"} selected`;\n}\n\nfunction updateActiveButtons() {\n  document.querySelectorAll(\".allergen-button\").forEach((button) => {\n    const active = state.selectedAllergens.includes(button.dataset.allergen);\n    button.classList.toggle(\"active\", active);\n    button.setAttribute(\"aria-pressed\", active ? \"true\" : \"false\");\n  });\n}\n\nfunction formatSelectedAllergens(selected) {\n  if (!selected.length) return \"None selected\";\n  if (selected.length <= 2) return selected.join(\" + \");\n  return `${selected.slice(0, 2).join(\" + \")} + ${selected.length - 2} more`;\n}\n\nfunction updateCount(element, count) {\n  element.textContent = count;\n}\n\nfunction renderGroupedItems(container, items, badgeText, emptyText) {\n  container.innerHTML = \"\";\n\n  if (!items.length) {\n    const empty = document.createElement(\"div\");\n    empty.className = \"empty-state\";\n    empty.textContent = emptyText;\n    container.appendChild(empty);\n    return;\n  }\n\n  const grouped = groupByCategory(items);\n\n  Object.keys(grouped).forEach((category) => {\n    const group = document.createElement(\"section\");\n    group.className = \"category-group\";\n    group.setAttribute(\"aria-label\", category);\n\n    const header = document.createElement(\"div\");\n    header.className = \"category-header\";\n\n    const title = document.createElement(\"h4\");\n    title.className = \"category-title\";\n    title.textContent = category;\n\n    const count = document.createElement(\"span\");\n    count.className = \"category-count\";\n    count.textContent = `${grouped[category].length} item${grouped[category].length === 1 ? \"\" : \"s\"}`;\n\n    const list = document.createElement(\"ul\");\n    list.className = \"item-list\";\n\n    grouped[category]\n      .slice()\n      .sort((a, b) => a.name.localeCompare(b.name))\n      .forEach((item) => {\n        const row = document.createElement(\"li\");\n        row.className = \"item-row\";\n\n        const itemCopy = document.createElement(\"span\");\n        itemCopy.className = \"item-copy\";\n\n        const name = document.createElement(\"span\");\n        name.className = \"item-name\";\n        name.textContent = item.name;\n        itemCopy.appendChild(name);\n\n        if (item.description) {\n          const description = document.createElement(\"span\");\n          description.className = \"item-description\";\n          description.textContent = item.description;\n          itemCopy.appendChild(description);\n        }\n\n        const badge = document.createElement(\"span\");\n        badge.className = \"item-badge\";\n        badge.textContent = badgeText;\n\n        row.appendChild(itemCopy);\n        row.appendChild(badge);\n        list.appendChild(row);\n      });\n\n    header.appendChild(title);\n    header.appendChild(count);\n    group.appendChild(header);\n    group.appendChild(list);\n    container.appendChild(group);\n  });\n}\n\nfunction groupByCategory(items) {\n  return items.reduce((acc, item) => {\n    if (!acc[item.category]) acc[item.category] = [];\n    acc[item.category].push(item);\n    return acc;\n  }, {});\n}\n\ninit();\n";

const STATUS_OPTIONS = ["Clear", "Cross Contamination", "Contains"];
const state = { sections: [] };

const el = (id) => document.getElementById(id);

function getAllergens() {
  return el("allergensInput").value.split(",").map(a => a.trim()).filter(Boolean);
}

function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

function emptyItem() {
  const statuses = {};
  getAllergens().forEach(a => statuses[a] = "Clear");
  return { name: "", description: "", statuses };
}

function addSection(name = "New Section") {
  state.sections.push({ name, items: [emptyItem()] });
  renderSections();
  refreshPreview();
}

function addItem(sectionIndex) {
  state.sections[sectionIndex].items.push(emptyItem());
  renderSections();
  refreshPreview();
}

function removeSection(sectionIndex) {
  state.sections.splice(sectionIndex, 1);
  renderSections();
  refreshPreview();
}

function removeItem(sectionIndex, itemIndex) {
  state.sections[sectionIndex].items.splice(itemIndex, 1);
  renderSections();
  refreshPreview();
}

function refreshAllergenColumns() {
  const allergens = getAllergens();
  state.sections.forEach(section => {
    section.items.forEach(item => {
      const next = {};
      allergens.forEach(a => next[a] = item.statuses?.[a] || "Clear");
      item.statuses = next;
    });
  });
  renderSections();
  refreshPreview();
  showToast("Allergen columns refreshed.");
}

function renderSections() {
  const allergens = getAllergens();
  const wrap = el("sectionsContainer");
  wrap.innerHTML = "";

  if (!state.sections.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = "No sections yet. Click Add Section to begin.";
    wrap.appendChild(p);
    return;
  }

  state.sections.forEach((section, sectionIndex) => {
    const card = document.createElement("section");
    card.className = "section-card";

    const head = document.createElement("div");
    head.className = "section-head";

    const input = document.createElement("input");
    input.value = section.name;
    input.placeholder = "Section name";
    input.addEventListener("input", e => {
      section.name = e.target.value;
      refreshPreview();
    });

    const add = document.createElement("button");
    add.className = "mini";
    add.textContent = "Add Item";
    add.addEventListener("click", () => addItem(sectionIndex));

    const remove = document.createElement("button");
    remove.className = "danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeSection(sectionIndex));

    head.append(input, add, remove);

    const tableWrap = document.createElement("div");
    tableWrap.className = "table-wrap";
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tr = document.createElement("tr");

    ["Item Name", "Description", ...allergens, ""].forEach(label => {
      const th = document.createElement("th");
      th.textContent = label;
      tr.appendChild(th);
    });

    thead.appendChild(tr);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    section.items.forEach((item, itemIndex) => {
      const row = document.createElement("tr");

      const nameTd = document.createElement("td");
      const nameInput = document.createElement("input");
      nameInput.value = item.name;
      nameInput.placeholder = "Menu item";
      nameInput.addEventListener("input", e => {
        item.name = e.target.value;
        refreshPreview();
      });
      nameTd.appendChild(nameInput);
      row.appendChild(nameTd);

      const descTd = document.createElement("td");
      const descInput = document.createElement("input");
      descInput.value = item.description || "";
      descInput.placeholder = "Optional description";
      descInput.addEventListener("input", e => {
        item.description = e.target.value;
        refreshPreview();
      });
      descTd.appendChild(descInput);
      row.appendChild(descTd);

      allergens.forEach(allergen => {
        const td = document.createElement("td");
        const select = document.createElement("select");
        STATUS_OPTIONS.forEach(status => {
          const option = document.createElement("option");
          option.value = status;
          option.textContent = status;
          select.appendChild(option);
        });
        select.value = item.statuses?.[allergen] || "Clear";
        select.addEventListener("change", e => {
          item.statuses[allergen] = e.target.value;
          refreshPreview();
        });
        td.appendChild(select);
        row.appendChild(td);
      });

      const actionTd = document.createElement("td");
      const del = document.createElement("button");
      del.className = "danger";
      del.textContent = "Delete";
      del.addEventListener("click", () => removeItem(sectionIndex, itemIndex));
      actionTd.appendChild(del);
      row.appendChild(actionTd);

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    card.append(head, tableWrap);
    wrap.appendChild(card);
  });
}

function buildData() {
  const allergens = getAllergens();
  const menuItems = [];

  state.sections.forEach(section => {
    section.items.forEach(item => {
      const name = item.name.trim();
      if (!name) return;

      const contains = [];
      const cross = [];

      allergens.forEach(allergen => {
        const status = item.statuses?.[allergen] || "Clear";
        if (status === "Contains") contains.push(allergen);
        if (status === "Cross Contamination") cross.push(allergen);
      });

      menuItems.push({
        category: section.name.trim() || "UNCATEGORIZED",
        name,
        description: item.description?.trim() || "",
        allergens: contains,
        crossContamination: cross
      });
    });
  });

  return {
    info: {
      name: el("restaurantName").value.trim() || "Restaurant Name",
      disclaimer: el("disclaimer").value.trim() || "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible."
    },
    allergens,
    menuItems
  };
}

function getMenuDataJs(data) {
  return `const RESTAURANT_INFO = ${JSON.stringify(data.info, null, 2)};

const ALLERGENS = ${JSON.stringify(data.allergens, null, 2)};

const MENU_ITEMS = ${JSON.stringify(data.menuItems, null, 2)};`;
}

function getReadme(data) {
  return `# ${data.info.name} Allergen Guide

This is a GitHub-ready static allergen website generated by AlerGen Builder V1.

## Files

- index.html
- styles.css
- script.js
- menu-data.js

## Publishing

Upload these files to a GitHub repository and enable GitHub Pages from the repository settings.

## Important

The restaurant is responsible for verifying the accuracy of all allergen information before guests use this website.`;
}

function buildPreviewHtml() {
  const data = buildData();
  return GUEST_INDEX_HTML
    .replace('<link rel="stylesheet" href="styles.css" />', `<style>${GUEST_STYLES_CSS}</style>`)
    .replace('<script src="menu-data.js"></script>
  <script src="script.js"></script>', `<script>${getMenuDataJs(data)}</script>
  <script>${GUEST_SCRIPT_JS}</script>`);
}

function refreshPreview() {
  el("previewFrame").srcdoc = buildPreviewHtml();
}

async function exportZip() {
  const data = buildData();

  if (!data.menuItems.length) {
    showToast("Add at least one menu item before exporting.");
    return;
  }

  const zip = new JSZip();
  zip.file("index.html", GUEST_INDEX_HTML);
  zip.file("styles.css", GUEST_STYLES_CSS);
  zip.file("script.js", GUEST_SCRIPT_JS);
  zip.file("menu-data.js", getMenuDataJs(data));
  zip.file("README.md", getReadme(data));

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = data.info.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "restaurant";
  a.href = url;
  a.download = `${slug}-allergen-guide.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Website ZIP exported.");
}

function loadSample() {
  el("restaurantName").value = "Sample Restaurant";
  el("allergensInput").value = "Wheat, Soy/Soybeans, Dairy, Tree Nuts, Peanuts, Shellfish, Fish, Eggs, Sesame, Allium, Gluten, Nightshade";
  state.sections = [
    {
      name: "Appetizers",
      items: [
        {
          name: "Sample Menu Item",
          description: "Optional item description shown on the guest website.",
          statuses: {
            "Wheat": "Cross Contamination", "Soy/Soybeans": "Contains", "Dairy": "Clear", "Tree Nuts": "Clear",
            "Peanuts": "Clear", "Shellfish": "Cross Contamination", "Fish": "Clear", "Eggs": "Clear",
            "Sesame": "Contains", "Allium": "Clear", "Gluten": "Cross Contamination", "Nightshade": "Clear"
          }
        }
      ]
    }
  ];
  renderSections();
  refreshPreview();
  showToast("Sample loaded.");
}

el("restaurantName").addEventListener("input", refreshPreview);
el("disclaimer").addEventListener("input", refreshPreview);
el("allergensInput").addEventListener("input", refreshPreview);
el("addSectionBtn").addEventListener("click", () => addSection());
el("refreshAllergensBtn").addEventListener("click", refreshAllergenColumns);
el("previewBtn").addEventListener("click", refreshPreview);
el("exportBtn").addEventListener("click", exportZip);
el("loadSampleBtn").addEventListener("click", loadSample);

// Start blank by default — no prefilled restaurant name, menu sections, or menu items.
state.sections = [];
renderSections();
refreshPreview();

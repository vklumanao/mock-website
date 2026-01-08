// Basic interactions for the test portfolio

document.addEventListener("DOMContentLoaded", () => {
  // Set year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  toggle &&
    toggle.addEventListener("click", () => {
      if (!nav) return;
      const isOpen =
        nav.style.display === "flex" || nav.style.display === "block";
      nav.style.display = isOpen ? "none" : "flex";
    });

  // Form submit (prevent real submit in test site)
  const form = document.getElementById("contact-form");
  form &&
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const payload = Object.fromEntries(data.entries());
      console.log("Contact form submitted (test site):", payload);
      alert("Thanks! This is a demo page — no message was actually sent.");
    });

  // Small helper used by some extraction tests: returns the page's HTML/CSS/JS snippets
  window.__getPageSourcesForTest = function () {
    // Note: this is a convenience for your extension — it returns keys with contents.
    const html = document.documentElement.outerHTML;
    let css = "";
    for (const sheet of document.styleSheets) {
      try {
        if (sheet && sheet.cssRules) {
          for (const r of sheet.cssRules) {
            css += r.cssText + "\n";
          }
        }
      } catch (err) {
        // cross-origin stylesheets may throw; skip those
      }
    }
    // inline scripts on the page
    const scripts = Array.from(document.scripts).map((s) =>
      s.src ? `// external: ${s.src}` : s.textContent
    );
    return { html, css, scripts };
  };

  // Log a small note so that extension tests can find this in console output
  console.info(
    "Test portfolio loaded — window.__getPageSourcesForTest() available."
  );
});

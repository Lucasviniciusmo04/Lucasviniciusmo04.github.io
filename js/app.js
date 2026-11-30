/**
 * Portfolio Application Logic (Vanilla JS)
 * - Dynamic rendering of About, Projects, Skills, and Project Details Modal
 * - Instant EN | PT language switching (defaults to EN)
 * - Clipboard email copy with fallback for local file:// protocol
 * - Accessible modal & mobile navigation
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Make sure data/projects.js is loaded before js/app.js.");
    return;
  }

  // Default language is English (EN) as required
  let currentLang = "en";
  let activeProjectId = null;
  let activeGalleryIndex = 0;
  let lastFocusedElement = null;
  let copyResetTimer = null;

  // DOM References
  const langButtons = document.querySelectorAll("[data-lang-btn]");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");
  const mobileLinks = document.querySelectorAll("[data-mobile-link]");

  const aboutContainer = document.getElementById("about-paragraphs");
  const projectsGrid = document.getElementById("projects-grid");
  const skillsGrid = document.getElementById("skills-grid");

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  const copyIconDefault = document.getElementById("copy-icon-default");
  const copyIconCheck = document.getElementById("copy-icon-check");

  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  /**
   * Safely escape HTML special characters
   */
  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /**
   * Resolve nested dot-path key from UI dictionary (e.g. "hero.headline")
   */
  function getNestedTranslation(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  /**
   * Update static elements annotated with [data-i18n]
   */
  function updateStaticTexts() {
    const dict = data.ui[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.metaTitle;

    const metaDesc = document.getElementById("meta-description");
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      // Keep "Copied!" / "Copiado!" text intact if copy feedback timer is active
      if (el === copyEmailLabel && copyResetTimer !== null) {
        el.textContent = dict.contact.copiedBtn;
        return;
      }
      const translated = getNestedTranslation(dict, key);
      if (typeof translated === "string") {
        el.textContent = translated;
      }
    });

    // Update active state on EN | PT buttons (desktop + mobile)
    langButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", String(isSelected));
      if (isSelected) {
        btn.classList.add("text-gray-100", "bg-edge/90");
        btn.classList.remove("text-gray-400", "hover:text-gray-200");
      } else {
        btn.classList.remove("text-gray-100", "bg-edge/90");
        btn.classList.add("text-gray-400", "hover:text-gray-200");
      }
    });
  }

  /**
   * Render About Me paragraphs
   */
  function renderAbout() {
    const paragraphs = data.ui[currentLang].about.paragraphs || [];
    aboutContainer.innerHTML = paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  /**
   * Build minimalist placeholder markup for project screenshot slot
   */
  function buildPlaceholderMarkup(categoryTag, hintText, extraClasses) {
    return `
      <div class="tech-grid-pattern w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${extraClasses || ""}">
        <div class="w-10 h-10 rounded-lg bg-surface/90 border border-edge flex items-center justify-center text-accent/80 mb-2.5">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
        </div>
        <span class="font-mono text-xs text-gray-300">${escapeHtml(categoryTag || "Project")}</span>
        <span class="mt-1 font-mono text-[11px] text-gray-500">${escapeHtml(hintText)}</span>
      </div>
    `;
  }

  /**
   * Render Featured Projects Grid dynamically from data/projects.js
   */
  function renderProjects() {
    const uiProjects = data.ui[currentLang].projects;

    projectsGrid.innerHTML = data.projects
      .map((project) => {
        const content = project[currentLang] || project.en;
        const hasImage = Boolean(project.image && project.image.trim() !== "");
        const hasGithub = Boolean(project.github && project.github.trim() !== "");
        const hasDemo = Boolean(project.demo && project.demo.trim() !== "");

        const stackBadges = (project.stack || [])
          .map(
            (tech) =>
              `<span class="px-2.5 py-1 rounded-md bg-recessed border border-edge font-mono text-[11px] text-gray-300">${escapeHtml(tech)}</span>`
          )
          .join("");

        const mediaContent = hasImage
          ? `
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(content.title)}"
              loading="lazy"
              data-project-img
              class="project-screenshot w-full h-full object-cover object-top"
            />
            ${buildPlaceholderMarkup(project.categoryTag, uiProjects.placeholderHint, "hidden")}
          `
          : buildPlaceholderMarkup(project.categoryTag, uiProjects.placeholderHint, "");

        return `
          <article class="project-card flex flex-col rounded-xl bg-surface border border-edge overflow-hidden">
            <!-- Screenshot / Minimalist Window Header -->
            <div
              class="border-b border-edge bg-recessed cursor-pointer group/media"
              data-open-modal="${escapeHtml(project.id)}"
              role="button"
              tabindex="0"
              aria-label="${escapeHtml(uiProjects.btnDetails)}: ${escapeHtml(content.title)}"
            >
              <div class="px-3.5 py-2 border-b border-edge/80 flex items-center justify-between bg-canvas/60">
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="w-2 h-2 rounded-full bg-gray-700"></span>
                  <span class="w-2 h-2 rounded-full bg-gray-700"></span>
                  <span class="w-2 h-2 rounded-full bg-gray-700"></span>
                </div>
                <span class="font-mono text-[11px] text-gray-500 truncate">${escapeHtml(project.categoryTag || "")}</span>
              </div>
              <div class="aspect-[16/9] w-full overflow-hidden relative bg-recessed">
                ${mediaContent}
              </div>
            </div>

            <!-- Card Content -->
            <div class="flex-1 flex flex-col p-5 sm:p-6">
              <h3 class="text-base sm:text-lg font-semibold text-gray-100 tracking-tight">
                ${escapeHtml(content.title)}
              </h3>

              <p class="mt-2 text-sm text-gray-400 leading-relaxed line-clamp-2-safe">
                ${escapeHtml(content.summary)}
              </p>

              <!-- Tech Stack Badges -->
              <div class="mt-4 flex flex-wrap gap-1.5">
                ${stackBadges}
              </div>

              <!-- Action Buttons -->
              <div class="mt-6 pt-4 border-t border-edge/70 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  data-open-modal="${escapeHtml(project.id)}"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-accent text-xs font-medium transition-colors"
                >
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  <span>${escapeHtml(uiProjects.btnDetails)}</span>
                </button>

                ${
                  hasGithub
                    ? `
                  <a
                    href="${escapeHtml(project.github)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-recessed hover:bg-gray-800/80 border border-edge hover:border-gray-700 text-gray-200 text-xs font-medium transition-colors"
                  >
                    <svg width="14" height="14" class="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>${escapeHtml(uiProjects.btnCode)}</span>
                  </a>
                `
                    : ""
                }

                ${
                  hasDemo
                    ? `
                  <a
                    href="${escapeHtml(project.demo)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-recessed hover:bg-gray-800/80 border border-edge hover:border-gray-700 text-gray-200 text-xs font-medium transition-colors"
                  >
                    <svg class="w-3.5 h-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                    <span>${escapeHtml(uiProjects.btnDemo)}</span>
                  </a>
                `
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Graceful fallback if an image path in data/projects.js hasn't been added to assets/ yet
    projectsGrid.querySelectorAll("img[data-project-img]").forEach((img) => {
      img.addEventListener("error", function () {
        img.classList.add("hidden");
        if (img.nextElementSibling) {
          img.nextElementSibling.classList.remove("hidden");
        }
      });
    });
  }

  /**
   * Render Technical Skills categories & badges (no percentages)
   */
  function renderSkills() {
    const categories = data.ui[currentLang].skills.categories || [];
    skillsGrid.innerHTML = categories
      .map((cat) => {
        const badges = (cat.items || [])
          .map(
            (skill) =>
              `<span class="px-3 py-1.5 rounded-lg bg-recessed border border-edge font-mono text-xs text-gray-200">${escapeHtml(skill)}</span>`
          )
          .join("");

        return `
          <div class="p-5 rounded-xl bg-surface border border-edge">
            <h3 class="font-mono text-xs uppercase tracking-wider text-gray-400 mb-3.5">
              ${escapeHtml(cat.name)}
            </h3>
            <div class="flex flex-wrap gap-2">
              ${badges}
            </div>
          </div>
        `;
      })
      .join("");
  }

  /**
   * Populate and render the Project Details Modal
   */
  function renderModalContent(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    const content = project[currentLang] || project.en;
    const uiModal = data.ui[currentLang].modal;
    const uiProjects = data.ui[currentLang].projects;

    modalCategory.textContent = project.categoryTag || "";
    modalTitle.textContent = content.title;

    const noteBlock = content.note
      ? `
        <div class="p-3.5 rounded-xl bg-sky-500/5 border border-sky-500/20 text-xs text-gray-300 flex items-start gap-2.5">
          <svg class="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          <span>${escapeHtml(content.note)}</span>
        </div>
      `
      : "";

    // Optional visual gallery (e.g. RPA Workflow snapshots) or single screenshot preview
    let mediaSection = "";
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      const safeIndex = Math.min(activeGalleryIndex, project.gallery.length - 1);
      const currentItem = project.gallery[safeIndex];
      const currentCaption = currentLang === "pt" ? currentItem.captionPt : currentItem.captionEn;

      const selectorPills = project.gallery
        .map((item, idx) => {
          const cap = currentLang === "pt" ? item.captionPt : item.captionEn;
          const activeClasses =
            idx === safeIndex
              ? "bg-sky-500/15 border-sky-500/40 text-accent"
              : "bg-recessed border-edge text-gray-400 hover:text-gray-200";
          return `
            <button
              type="button"
              data-gallery-idx="${idx}"
              class="px-2.5 py-1 rounded-md border font-mono text-[11px] transition-colors ${activeClasses}"
            >
              0${idx + 1}. ${escapeHtml(cap)}
            </button>
          `;
        })
        .join("");

      mediaSection = `
        <div>
          <h4 class="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2.5">${escapeHtml(uiModal.gallery)}</h4>
          <div class="rounded-xl overflow-hidden border border-edge bg-recessed">
            <img
              src="${escapeHtml(currentItem.src)}"
              alt="${escapeHtml(currentCaption)}"
              class="w-full max-h-72 object-contain bg-recessed"
            />
          </div>
          <div class="mt-2.5 flex flex-wrap gap-2">
            ${selectorPills}
          </div>
        </div>
      `;
    } else if (project.image && project.image.trim() !== "") {
      mediaSection = `
        <div class="rounded-xl overflow-hidden border border-edge bg-recessed">
          <img
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(content.title)}"
            data-modal-single-img
            class="w-full max-h-64 object-cover object-top"
          />
        </div>
      `;
    }

    const featuresItems = (content.features || [])
      .map(
        (feat) => `
          <li class="flex items-start gap-2.5">
            <span class="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" aria-hidden="true"></span>
            <span>${escapeHtml(feat)}</span>
          </li>
        `
      )
      .join("");

    const stackBadges = (project.stack || [])
      .map(
        (tech) =>
          `<span class="px-2.5 py-1 rounded-md bg-recessed border border-edge font-mono text-xs text-gray-300">${escapeHtml(tech)}</span>`
      )
      .join("");

    modalBody.innerHTML = `
      ${noteBlock}
      ${mediaSection}

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="p-4 rounded-xl bg-recessed/80 border border-edge">
          <h4 class="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
            ${escapeHtml(uiModal.problem)}
          </h4>
          <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
            ${escapeHtml(content.problem)}
          </p>
        </div>

        <div class="p-4 rounded-xl bg-recessed/80 border border-edge">
          <h4 class="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-1.5">
            ${escapeHtml(uiModal.solution)}
          </h4>
          <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
            ${escapeHtml(content.solution)}
          </p>
        </div>
      </div>

      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2.5">
          ${escapeHtml(uiModal.features)}
        </h4>
        <ul class="space-y-2 text-xs sm:text-sm text-gray-300">
          ${featuresItems}
        </ul>
      </div>

      <div>
        <h4 class="font-mono text-xs uppercase tracking-wider text-gray-400 mb-2">
          ${escapeHtml(uiModal.stack)}
        </h4>
        <div class="flex flex-wrap gap-1.5">
          ${stackBadges}
        </div>
      </div>
    `;

    // Hide broken single modal image gracefully if file missing
    const singleModalImg = modalBody.querySelector("img[data-modal-single-img]");
    if (singleModalImg) {
      singleModalImg.addEventListener("error", function () {
        if (singleModalImg.parentElement) {
          singleModalImg.parentElement.classList.add("hidden");
        }
      });
    }

    const hasGithub = Boolean(project.github && project.github.trim() !== "");
    const hasDemo = Boolean(project.demo && project.demo.trim() !== "");

    modalFooter.innerHTML = `
      <div class="flex flex-wrap items-center gap-2.5">
        ${
          hasGithub
            ? `
          <a
            href="${escapeHtml(project.github)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface hover:bg-gray-800 border border-edge text-gray-200 text-xs font-medium transition-colors"
          >
            <svg width="14" height="14" class="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>${escapeHtml(uiProjects.btnCode)}</span>
          </a>
        `
            : ""
        }
        ${
          hasDemo
            ? `
          <a
            href="${escapeHtml(project.demo)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors"
          >
            <span>${escapeHtml(uiProjects.btnDemo)}</span>
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        `
            : ""
        }
      </div>

      <button
        type="button"
        data-close-modal-footer
        class="px-3.5 py-2 rounded-lg bg-surface hover:bg-gray-800 border border-edge text-xs font-medium text-gray-300 hover:text-white transition-colors ml-auto"
      >
        ${escapeHtml(uiModal.close)}
      </button>
    `;
  }

  /**
   * Open Project Details Modal
   */
  function openModal(projectId) {
    lastFocusedElement = document.activeElement;
    activeProjectId = projectId;
    activeGalleryIndex = 0;

    renderModalContent(projectId);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  /**
   * Close Project Details Modal
   */
  function closeModal() {
    if (!activeProjectId) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeProjectId = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  /**
   * Render entire view for current language
   */
  function renderAll() {
    updateStaticTexts();
    renderAbout();
    renderProjects();
    renderSkills();
    if (activeProjectId) {
      renderModalContent(activeProjectId);
    }
  }

  /**
   * Set language ('en' or 'pt')
   */
  function setLanguage(lang) {
    if (lang !== "en" && lang !== "pt") return;
    if (lang === currentLang) return;
    currentLang = lang;
    renderAll();
  }

  /**
   * Copy email to clipboard (works on HTTPS and local file://)
   */
  function copyEmailToClipboard() {
    const email = data.profile.email;

    function showSuccessFeedback() {
      const dict = data.ui[currentLang];
      copyEmailLabel.textContent = dict.contact.copiedBtn;
      copyIconDefault.classList.add("hidden");
      copyIconCheck.classList.remove("hidden");
      copyEmailBtn.classList.add("border-emerald-500/40", "text-emerald-300");

      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyResetTimer = null;
        copyEmailLabel.textContent = data.ui[currentLang].contact.copyBtn;
        copyIconCheck.classList.add("hidden");
        copyIconDefault.classList.remove("hidden");
        copyEmailBtn.classList.remove("border-emerald-500/40", "text-emerald-300");
      }, 2000);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
        showSuccessFeedback();
      } catch (err) {
        window.location.href = "mailto:" + text;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    // Use synchronous execCommand on local file:// protocol so user-gesture context is preserved
    if (
      window.location.protocol !== "file:" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function" &&
      window.isSecureContext
    ) {
      navigator.clipboard.writeText(email).then(showSuccessFeedback).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  }

  /**
   * Mobile Menu toggle helpers
   */
  function toggleMobileMenu(forceClose) {
    const isCurrentlyOpen = !mobileMenu.classList.contains("hidden");
    const shouldClose = forceClose === true || isCurrentlyOpen;

    if (shouldClose) {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      menuIconOpen.classList.remove("hidden");
      menuIconClose.classList.add("hidden");
    } else {
      mobileMenu.classList.remove("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      menuIconOpen.classList.add("hidden");
      menuIconClose.classList.remove("hidden");
    }
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================

  // Language Switcher Buttons
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  // Mobile Menu Toggle
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileMenu(false));
  }
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  // Delegated click & keyboard events for Project Cards ("Details" button & screenshot header)
  projectsGrid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      openModal(trigger.getAttribute("data-open-modal"));
    }
  });

  projectsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest("[data-open-modal]");
      if (trigger && trigger.tagName !== "BUTTON") {
        e.preventDefault();
        openModal(trigger.getAttribute("data-open-modal"));
      }
    }
  });

  // Modal Close & Gallery Switcher Events
  modalCloseBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close-modal-footer]")) {
      closeModal();
      return;
    }
    const galleryBtn = e.target.closest("[data-gallery-idx]");
    if (galleryBtn && activeProjectId) {
      activeGalleryIndex = Number(galleryBtn.getAttribute("data-gallery-idx")) || 0;
      renderModalContent(activeProjectId);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeProjectId) {
      closeModal();
    }
  });

  // Copy Email Button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", copyEmailToClipboard);
  }

  // Initial Render (defaults to English)
  renderAll();
})();

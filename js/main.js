/**
 * Triple Double Analytics - GitHub Pages Script
 * Dynamic GitHub Releases sync, interactive stage, lightbox gallery, and FAQ accordion.
 */

const CONFIG = {
  githubUser: "boxlab-dev",
  githubRepo: "triple_double_analytics",
  defaultVersion: "v0.9.2",
  defaultApkName: "triple-double-v0.9.2-github.apk",
  defaultDate: "22 Νοε 2026",
  contactEmail: "support@boxlab.gr",

  get releasesPageUrl() {
    return `https://github.com/${this.githubUser}/${this.githubRepo}/releases`;
  },
  get latestDownloadUrl() {
    return `https://github.com/${this.githubUser}/${this.githubRepo}/releases/latest/download/${this.defaultApkName}`;
  },
  get repoUrl() {
    return `https://github.com/${this.githubUser}/${this.githubRepo}`;
  }
};

const SCREENS = [
  {
    id: "shotchart",
    label: "Shot Chart",
    badge: "01 • Χάρτης Σουτ",
    title: "Διαδραστικό Shot Chart",
    subtitle: "Κατανομή πόντων & ευστοχία ανά ζώνη στο παρκέ",
    src: "assets/screen_shotchart.jpg"
  },
  {
    id: "live",
    label: "Live Center",
    badge: "02 • Ζωντανοί Αγώνες",
    title: "Live Match Center",
    subtitle: "Ζωντανή εξέλιξη αγώνων & προσεχές πρόγραμμα Commercial League",
    src: "assets/screen_live.jpg"
  },
  {
    id: "comparison",
    label: "Σύγκριση H2H",
    badge: "03 • Head-to-Head",
    title: "Σύγκριση Παικτών & Ομάδων",
    subtitle: "Four Factors (Dean Oliver), ποσοστά ευστοχίας & A/TO",
    src: "assets/screen_comparison.jpg"
  },
  {
    id: "teamstats",
    label: "Team Analytics",
    badge: "04 • Προφίλ Ομάδας",
    title: "Αναλυτικά Στατιστικά Ομάδας",
    subtitle: "Πηγές πόντων (2P/3P/FT), ευστοχία & Four Factors",
    src: "assets/screen_team_stats.jpg"
  },
  {
    id: "standings",
    label: "Βαθμολογίες",
    badge: "05 • Κατάταξη",
    title: "Βαθμολογίες & Φόρμα",
    subtitle: "Κατάταξη ανά κατηγορία, διαφορά πόντων & σερί τελευταίων αγώνων",
    src: "assets/screen_standings.jpg"
  },
  {
    id: "results",
    label: "Αποτελέσματα",
    badge: "06 • Αγωνιστικές",
    title: "Πρόσφατα Αποτελέσματα",
    subtitle: "Όλα τα σκορ, γήπεδα και αγωνιστικές της λίγκας",
    src: "assets/screen_results.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initDownloadLinks();
  initMobileMenu();
  initHeroStage();
  initLightboxGallery();
  initFaqAccordion();
  syncLatestReleaseFromGithub();
});

/**
 * Populate fallback release URLs and version badges before the API call resolves.
 */
function initDownloadLinks() {
  document.querySelectorAll(".btn-download-apk").forEach((btn) => {
    btn.setAttribute("href", CONFIG.latestDownloadUrl);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll(".btn-view-releases").forEach((btn) => {
    btn.setAttribute("href", CONFIG.releasesPageUrl);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll(".btn-view-repo").forEach((btn) => {
    btn.setAttribute("href", CONFIG.repoUrl);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll(".badge-version-text").forEach((el) => {
    el.textContent = CONFIG.defaultVersion;
  });

  document.querySelectorAll(".apk-filename-text").forEach((el) => {
    el.textContent = CONFIG.defaultApkName;
  });

  document.querySelectorAll(".release-date-text").forEach((el) => {
    el.textContent = CONFIG.defaultDate;
  });
}

/**
 * Mobile drawer toggle.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    toggleBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Interactive 6-screen Hero Stage with pills, arrows, and gentle auto-rotation.
 */
function initHeroStage() {
  const stageImg = document.getElementById("heroStageImg");
  const stageBadge = document.getElementById("heroStageBadge");
  const stageCaption = document.getElementById("heroStageCaption");
  const tabBtns = document.querySelectorAll(".stage-tab-btn");
  const prevBtn = document.getElementById("stagePrevBtn");
  const nextBtn = document.getElementById("stageNextBtn");
  const stageWrapper = document.getElementById("heroStageWrapper");

  if (!stageImg || tabBtns.length === 0) return;

  let currentIndex = 0;
  let autoTimer = null;

  function renderScreen(index) {
    currentIndex = (index + SCREENS.length) % SCREENS.length;
    const item = SCREENS[currentIndex];

    stageImg.style.opacity = "0.25";
    setTimeout(() => {
      stageImg.src = item.src;
      stageImg.alt = `${item.title} - Triple Double Analytics`;
      stageImg.style.opacity = "1";
    }, 120);

    if (stageBadge) stageBadge.textContent = item.badge;
    if (stageCaption) stageCaption.textContent = item.subtitle;

    tabBtns.forEach((btn, idx) => {
      if (idx === currentIndex) {
        btn.classList.add("bg-[#03e5b7]", "text-slate-950", "font-bold", "shadow-md");
        btn.classList.remove("bg-slate-900/80", "text-slate-300", "hover:text-white", "border-slate-800");
      } else {
        btn.classList.remove("bg-[#03e5b7]", "text-slate-950", "font-bold", "shadow-md");
        btn.classList.add("bg-slate-900/80", "text-slate-300", "hover:text-white", "border-slate-800");
      }
    });
  }

  function resetAutoRotate() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      renderScreen(currentIndex + 1);
    }, 5500);
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      renderScreen(idx);
      resetAutoRotate();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      renderScreen(currentIndex - 1);
      resetAutoRotate();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      renderScreen(currentIndex + 1);
      resetAutoRotate();
    });
  }

  if (stageWrapper) {
    stageWrapper.addEventListener("mouseenter", () => {
      if (autoTimer) clearInterval(autoTimer);
    });
    stageWrapper.addEventListener("mouseleave", () => {
      resetAutoRotate();
    });
  }

  renderScreen(0);
  resetAutoRotate();
}

/**
 * Click-to-zoom Lightbox for the 6 preview cards.
 */
function initLightboxGallery() {
  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalTitle = document.getElementById("lightboxTitle");
  const modalDesc = document.getElementById("lightboxDesc");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const triggers = document.querySelectorAll("[data-lightbox-index]");

  if (!modal || !modalImg || triggers.length === 0) return;

  let activeIdx = 0;

  function showModal(idx) {
    activeIdx = (idx + SCREENS.length) % SCREENS.length;
    const item = SCREENS[activeIdx];
    modalImg.src = item.src;
    modalImg.alt = item.title;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalDesc) modalDesc.textContent = item.subtitle;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  triggers.forEach((el) => {
    el.addEventListener("click", () => {
      const idx = parseInt(el.getAttribute("data-lightbox-index"), 10) || 0;
      showModal(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (prevBtn) prevBtn.addEventListener("click", () => showModal(activeIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showModal(activeIdx + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showModal(activeIdx - 1);
    if (e.key === "ArrowRight") showModal(activeIdx + 1);
  });
}

/**
 * FAQ Accordion.
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");
    if (!header) return;

    header.addEventListener("click", () => {
      const wasActive = item.classList.contains("active");

      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
        }
      });

      item.classList.toggle("active", !wasActive);
    });
  });
}

/**
 * Format simple Markdown release notes safely into DOM nodes.
 */
function renderReleaseNotes(container, markdownText) {
  if (!container || !markdownText || !markdownText.trim()) return;

  const lines = markdownText.split(/\r?\n/);
  const fragment = document.createDocumentFragment();
  let listEl = null;

  const flushList = () => {
    if (listEl) {
      fragment.appendChild(listEl);
      listEl = null;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      return;
    }

    if (line.startsWith("#")) {
      flushList();
      const heading = document.createElement("h4");
      heading.className = "text-sm font-bold text-[#03e5b7] uppercase tracking-wider mt-3 mb-1.5";
      heading.textContent = line.replace(/^#+\s*/, "");
      fragment.appendChild(heading);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!listEl) {
        listEl = document.createElement("ul");
        listEl.className = "space-y-2 text-sm text-slate-300";
      }
      const li = document.createElement("li");
      li.className = "flex items-start gap-2.5";

      const dot = document.createElement("span");
      dot.className = "w-1.5 h-1.5 rounded-full bg-[#03e5b7] mt-2 flex-shrink-0";

      const textSpan = document.createElement("span");
      textSpan.textContent = line.slice(2).replace(/\*\*/g, "").replace(/`/g, "");

      li.appendChild(dot);
      li.appendChild(textSpan);
      listEl.appendChild(li);
      return;
    }

    flushList();
    const p = document.createElement("p");
    p.className = "text-sm text-slate-300 leading-relaxed";
    p.textContent = line.replace(/\*\*/g, "").replace(/`/g, "");
    fragment.appendChild(p);
  });

  flushList();

  if (fragment.childNodes.length > 0) {
    container.innerHTML = "";
    container.appendChild(fragment);
  }
}

/**
 * Sync latest release version, APK download URL, size, date, and release notes via GitHub API.
 */
async function syncLatestReleaseFromGithub() {
  try {
    const apiUrl = `https://api.github.com/repos/${CONFIG.githubUser}/${CONFIG.githubRepo}/releases/latest`;
    const response = await fetch(apiUrl, {
      headers: { Accept: "application/vnd.github.v3+json" }
    });

    if (!response.ok) return;

    const data = await response.json();

    if (data.tag_name) {
      const versionText = data.tag_name.startsWith("v") ? data.tag_name : `v${data.tag_name}`;
      document.querySelectorAll(".badge-version-text").forEach((el) => {
        el.textContent = versionText;
      });
    }

    if (data.published_at) {
      try {
        const formatted = new Intl.DateTimeFormat("el-GR", {
          day: "numeric",
          month: "short",
          year: "numeric"
        }).format(new Date(data.published_at));
        document.querySelectorAll(".release-date-text").forEach((el) => {
          el.textContent = formatted;
        });
      } catch (_) {
        // Keep fallback date
      }
    }

    const apkAsset = data.assets?.find((a) => a.name && a.name.toLowerCase().endsWith(".apk"));
    if (apkAsset && apkAsset.browser_download_url) {
      document.querySelectorAll(".btn-download-apk").forEach((btn) => {
        btn.setAttribute("href", apkAsset.browser_download_url);
      });

      document.querySelectorAll(".apk-filename-text").forEach((el) => {
        el.textContent = apkAsset.name;
      });

      if (apkAsset.size) {
        const mbSize = (apkAsset.size / (1024 * 1024)).toFixed(1);
        document.querySelectorAll(".apk-size-text").forEach((el) => {
          el.textContent = `~${mbSize} MB`;
        });
      }
    }

    if (data.body) {
      const notesContainer = document.getElementById("latestReleaseNotes");
      renderReleaseNotes(notesContainer, data.body);
    }
  } catch (err) {
    console.log("GitHub API release sync skipped/unavailable:", err);
  }
}

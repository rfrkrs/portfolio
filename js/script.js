document.addEventListener("DOMContentLoaded", () => {
  // Paste your final project repository URL between the quotes.
  const REPO_URL = "https://github.com/CharlesYbanez/restaurant-reservation-event-ticketing-system";

  const backToTop = document.querySelector(".back-to-top");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const filterButtons = document.querySelectorAll(".filter-btn");
  const activityGrid = document.getElementById("activityGrid");
  const modal = document.getElementById("activityModal");
  const modalImage = document.getElementById("modalImg");
  const modalPlaceholder = document.getElementById("modalPlaceholder");
  const modalTitle = document.getElementById("activityModalLabel");

  // To add proof pictures, list more paths in an activity's "images" array, e.g.
  // images: ["assets/images/tasks/quizzes/quiz-1.jpg", "assets/images/tasks/quizzes/quiz-1-2.png"],
  const activities = [
    {
      type: "quizzes",
      category: "Quiz",
      title: "Quiz #1",
      date: "August 25, 2026",
      dateIcon: "bi-calendar",
      score: "16 / 20",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/quiz-1.jpg"],
      icon: "bi-journal-text",
    },
    {
      type: "quizzes",
      category: "Quiz",
      title: "Quiz #2",
      date: "October 1, 2026",
      dateIcon: "bi-calendar",
      score: "20 / 20",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/quiz-2.png"],
      icon: "bi-journal-text",
    },
    {
      type: "quizzes",
      category: "Quiz",
      title: "Quiz #3",
      date: "October 1, 2026",
      dateIcon: "bi-calendar",
      score: "20 / 20",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/quiz-3.png"],
      icon: "bi-journal-text",
    },
    {
      type: "quizzes",
      category: "Quiz",
      title: "Quiz #4",
      date: "November 13, 2026",
      dateIcon: "bi-calendar",
      score: "20 / 20",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/quiz-4.png"],
      icon: "bi-journal-text",
    },
    {
      type: "quizzes",
      category: "Quiz",
      title: "Quiz #5",
      date: "November 13, 2026",
      dateIcon: "bi-calendar",
      score: "20 / 20",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/quiz-5.png"],
      icon: "bi-journal-text",
    },
    {
      type: "quizzes",
      category: "Quiz",
      title: "Long Quiz",
      date: "October 1, 2026",
      dateIcon: "bi-calendar",
      score: "45 / 45",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/quizzes/long-quiz.png"],
      icon: "bi-journal-text",
    },
    {
      type: "activities",
      category: "Activity",
      title: "Activity #1",
      date: "September 12, 2026",
      dateIcon: "bi-calendar",
      status: "Completed",
      statusClass: "status-completed",
      pdf: "assets/documents/activity-1.pdf",
      image: [],
      icon: "bi-journal-text",
    },
    {
      type: "activities",
      category: "Activity",
      title: "Activity #2",
      date: "September 12, 2026",
      dateIcon: "bi-calendar",
      status: "Completed",
      statusClass: "status-completed",
      pdf: "assets/documents/activity-2.pdf",
      image: [],
      icon: "bi-journal-text",
    },
    {
      type: "midterms",
      category: "Midterms",
      title: "Midterms",
      date: "October 6, 2026",
      dateIcon: "bi-calendar",
      score: "70 / 70 (63 + 10 = 70)",
      status: "Completed",
      statusClass: "status-completed",
      images: ["assets/images/tasks/midterms/midterms.jpg"],
      icon: "bi-journal-text",
    },
  ];

  const safeImageUrl = (imagePath) => (imagePath ? encodeURI(imagePath) : "");

  const getPdfCardMarkup = (activity) => {
    const { pdf, title, available, thumbnail } = activity;
    const fileName = pdf.split("/").pop();
    const media = thumbnail
      ? `<div class="activity-media pdf-thumb"><img src="${thumbnail}" alt="First page of ${title}" /></div>`
      : `<div class="activity-media activity-placeholder"><i class="bi bi-file-earmark-pdf"></i><span>PDF Document</span></div>`;

    return `
      <div class="col-md-6 col-lg-4 activity-item" data-type="${activity.type}">
        <article class="activity-card h-100">
          ${media}
          <div class="activity-content">
            <div class="activity-header">
              <span class="activity-category"><i class="bi ${activity.icon}"></i> ${activity.category}</span>
              <span class="activity-status ${activity.statusClass || (available ? "status-completed" : "status-pending")}">${activity.status || (available ? "Completed" : "Not Yet Available")}</span>
            </div>
            <h3>${title}</h3>
            <p class="activity-date"><i class="bi ${activity.dateIcon || "bi-file-earmark-pdf"}"></i> ${activity.date || "All activities in one PDF"}</p>
            ${available ? `
              <div class="doc-actions">
                <button type="button" class="btn btn-outline-accent btn-sm pdf-open" data-pdf="${pdf}" data-title="${title}"><i class="bi bi-eye"></i> View PDF</button>
                <a class="btn btn-accent btn-sm" href="${pdf}" download="${fileName}"><i class="bi bi-download"></i> Download PDF</a>
              </div>` : ""}
          </div>
        </article>
      </div>
    `;
  };

  const getActivityMediaMarkup = (activity) => {
    if (activity.images.length) {
      return `
        <div class="activity-media">
          <img src="${safeImageUrl(activity.images[0])}" alt="${activity.title} proof" />
        </div>
      `;
    }

    return `
      <div class="activity-media activity-placeholder">
        <i class="bi bi-image"></i>
        <span>Proof Not Yet Available</span>
      </div>
    `;
  };

  const renderActivities = (filter = "all") => {
    const visibleActivities = activities.filter(
      (activity) => filter === "all" || activity.type === filter,
    );

    activityGrid.innerHTML = visibleActivities
      .map((activity) => {
        if (activity.pdf) return getPdfCardMarkup(activity);

        const hasScore = Boolean(activity.score);
        const imageCount = activity.images.length;

        return `
          <div class="col-md-6 col-lg-4 activity-item" data-type="${activity.type}">
            <article class="activity-card h-100">
              ${getActivityMediaMarkup(activity)}

              <div class="activity-content">
                <div class="activity-header">
                  <span class="activity-category"><i class="bi ${activity.icon}"></i> ${activity.category}</span>
                  <span class="activity-status ${activity.statusClass}">${activity.status}</span>
                </div>

                <h3>${activity.title}</h3>
                <p class="activity-date"><i class="bi ${activity.dateIcon}"></i> ${activity.date}</p>

                ${hasScore ? `<strong class="activity-score">Score: ${activity.score}</strong>` : ""}

                ${imageCount ? `
                  <button
                    class="btn btn-outline-accent btn-sm activity-button"
                    data-bs-toggle="modal"
                    data-bs-target="#activityModal"
                    data-index="${activities.indexOf(activity)}"
                  >
                    <i class="bi bi-eye"></i> View Proof${imageCount > 1 ? ` (${imageCount})` : ""}
                  </button>
                ` : ""}
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  };

  window.addEventListener(
    "scroll",
    () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true },
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navbarNav");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
        }
      });
    },
    { rootMargin: "-35% 0px -55%", threshold: 0 },
  );
  sections.forEach((section) => sectionObserver.observe(section));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));
      renderActivities(filter);
    });
  });

  /* ---------- proof gallery ---------- */
  const galleryNav = document.getElementById("galleryNav");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");
  const galleryCounter = document.getElementById("galleryCounter");
  let gallery = { title: "", images: [], index: 0 };

  const showImage = (index) => {
    const total = gallery.images.length;
    gallery.index = (index + total) % total; // wraps around at both ends
    modalPlaceholder.hidden = true;
    modalImage.hidden = false;
    modalImage.alt = `${gallery.title} proof ${gallery.index + 1} of ${total}`;
    modalImage.src = safeImageUrl(gallery.images[gallery.index]);
    galleryCounter.textContent = `${gallery.index + 1} of ${total}`;
  };

  modalImage.addEventListener("error", () => {
    modalImage.hidden = true;
    modalPlaceholder.hidden = false;
  });

  modal.addEventListener("show.bs.modal", (event) => {
    const { qa, index } = event.relatedTarget.dataset;
    const activity = qa !== undefined ? qaPapers[qa] : activities[index];
    gallery = { title: activity.title, images: activity.images, index: 0 };
    modalTitle.textContent = activity.title;
    galleryNav.hidden = activity.images.length < 2;
    showImage(0);
  });

  const step = (direction) => {
    if (gallery.images.length > 1) showImage(gallery.index + direction);
  };
  galleryPrev.addEventListener("click", () => step(-1));
  galleryNext.addEventListener("click", () => step(1));

  // Escape is already handled by Bootstrap.
  modal.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // swipe on touch screens
  let touchStartX = 0;
  modalImage.addEventListener("touchstart", (e) => (touchStartX = e.changedTouches[0].clientX), { passive: true });
  modalImage.addEventListener("touchend", (e) => {
    const distance = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- PDF documents ---------- */
  const pdfModalElement = document.getElementById("pdfModal");
  const pdfBody = document.getElementById("pdfBody");
  const pdfTitle = document.getElementById("pdfModalLabel");
  const pdfDownload = document.getElementById("pdfDownload");

  // Phones and tablets can't scroll a PDF inside an iframe, so they use PDF.js,
  // which is only downloaded when someone actually opens a document.
  const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
  const useNativeViewer =
    navigator.pdfViewerEnabled !== false && !window.matchMedia("(pointer: coarse)").matches;

  let viewerSession = 0;
  let pdfTask = null;
  let pageObserver = null;
  let openPdf = null;

  const loadPdfJs = () =>
    new Promise((resolve, reject) => {
      if (window.pdfjsLib) return resolve();
      const script = document.createElement("script");
      script.src = `${PDFJS}pdf.min.js`;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("PDF.js failed to load"));
      };
      document.head.appendChild(script);
    });

  const renderWithPdfJs = async (url, session) => {
    pdfBody.innerHTML = `<p class="pdf-message">Loading document…</p>`;
    try {
      await loadPdfJs();
      if (session !== viewerSession) return;
      pdfjsLib.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.js`;
      pdfTask = pdfjsLib.getDocument({ url, isEvalSupported: false });
      const pdf = await pdfTask.promise;
      const firstView = (await pdf.getPage(1)).getViewport({ scale: 1 });
      if (session !== viewerSession) return;
      pdfBody.innerHTML = "";

      // Draw only the pages near the screen so long PDFs don't crash phones.
      pageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(async ({ target, isIntersecting }) => {
            if (!isIntersecting) return target.replaceChildren();
            if (target.firstChild) return;
            const canvas = document.createElement("canvas");
            target.appendChild(canvas);
            const page = await pdf.getPage(Number(target.dataset.page));
            const base = page.getViewport({ scale: 1 });
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            const view = page.getViewport({ scale: (target.clientWidth / base.width) * ratio });
            target.style.aspectRatio = `${base.width} / ${base.height}`;
            canvas.width = view.width;
            canvas.height = view.height;
            page.render({ canvasContext: canvas.getContext("2d"), viewport: view });
          });
        },
        { root: pdfBody, rootMargin: "400px 0px" },
      );

      for (let number = 1; number <= pdf.numPages; number++) {
        const holder = document.createElement("div");
        holder.className = "pdf-page";
        holder.dataset.page = number;
        holder.style.aspectRatio = `${firstView.width} / ${firstView.height}`;
        pdfBody.appendChild(holder);
        pageObserver.observe(holder);
      }
    } catch (error) {
      if (session !== viewerSession) return;
      pdfBody.innerHTML = `<p class="pdf-message">This document can't be displayed here. Use the Download PDF button below to read it.</p>`;
    }
  };

  pdfModalElement.addEventListener("shown.bs.modal", () => {
    const session = ++viewerSession;
    if (useNativeViewer) {
      const frame = document.createElement("iframe");
      frame.src = openPdf.url;
      frame.title = openPdf.title;
      pdfBody.replaceChildren(frame);
    } else {
      renderWithPdfJs(openPdf.url, session);
    }
  });

  pdfModalElement.addEventListener("hidden.bs.modal", () => {
    viewerSession++;
    pageObserver?.disconnect();
    pdfTask?.destroy();
    pageObserver = pdfTask = null;
    pdfBody.replaceChildren();
  });

  // Buttons are enabled only if the PDF exists, so visitors never hit a broken link.
  const pdfExists = async (url) => {
    if (location.protocol === "file:") return true; // can't check when opened from disk
    try {
      return (await fetch(url, { method: "HEAD", cache: "no-cache" })).ok;
    } catch (error) {
      return false;
    }
  };

  const openViewer = (url, title) => {
    openPdf = { url, title };
    pdfTitle.textContent = title;
    pdfDownload.href = url;
    pdfDownload.setAttribute("download", url.split("/").pop());
    bootstrap.Modal.getOrCreateInstance(pdfModalElement).show();
  };

  // Turns page 1 of a PDF into the card thumbnail. Falls back to the icon on failure.
  const makeThumbnail = async (url) => {
    await loadPdfJs();
    pdfjsLib.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.js`;
    const task = pdfjsLib.getDocument({ url, isEvalSupported: false });
    try {
      const page = await (await task.promise).getPage(1);
      const view = page.getViewport({ scale: 800 / page.getViewport({ scale: 1 }).width });
      const canvas = document.createElement("canvas");
      canvas.width = view.width;
      canvas.height = view.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport: view }).promise;
      return canvas.toDataURL("image/jpeg", 0.85);
    } finally {
      task.destroy();
    }
  };

  const refreshGrid = () =>
    renderActivities(document.querySelector(".filter-btn.active").dataset.filter);

  // PDF cards inside the activity grid
  activityGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".pdf-open");
    if (button) openViewer(button.dataset.pdf, button.dataset.title);
  });

  activities.filter((activity) => activity.pdf).forEach(async (activity) => {
    activity.available = await pdfExists(activity.pdf);
    if (!activity.available) return;
    refreshGrid();
    try {
      activity.thumbnail = await makeThumbnail(activity.pdf);
      refreshGrid();
    } catch (error) {
      console.warn("Thumbnail not created:", error.message);
    }
  });

  // Standalone document cards
  document.querySelectorAll(".doc-card").forEach(async (card) => {
    const url = card.dataset.pdf;
    const view = card.querySelector(".doc-view");
    const download = card.querySelector(".doc-download");
    const note = card.querySelector(".doc-note");

    if (!(await pdfExists(url))) {
      note.textContent = "Not yet uploaded.";
      return;
    }

    note.remove();
    view.disabled = false;
    download.href = url;
    download.setAttribute("download", url.split("/").pop());
    download.classList.remove("disabled");
    download.removeAttribute("aria-disabled");
    view.addEventListener("click", () => openViewer(url, card.dataset.title));
  });

  /* ---------- final project repository ---------- */
  if (REPO_URL) {
    const repoLink = document.getElementById("repoLink");
    repoLink.href = REPO_URL;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.classList.remove("disabled");
    repoLink.removeAttribute("aria-disabled");
    document.getElementById("repoNote").remove();
  }

  // Final project paperworks. "grid" says which section the card appears in.
  const qaPapers = [
    {
      grid: "qaGrid",
      title: "DIT Faculty Evaluation",
      caption: "Evaluation of our system by other DIT faculty members",
      score: "96 / 100",
      date: "December 3, 2026",
      images: [
        "assets/images/final-project/qa-evaluation-1.jpg",
        "assets/images/final-project/qa-evaluation-2.jpg",
        "assets/images/final-project/qa-testing-doc.jpg",
      ],
    },
    {
      grid: "presentationGrid",
      title: "Final Project Presentation",
      caption: "Final project presentation graded by Mr. Johneros Puyo",
      score: "97 / 100",
      date: "December 9, 2026",
      images: [
        "assets/images/final-project/presentation-1.jpg",
        "assets/images/final-project/presentation-2.jpg"
      ],
    },
  ];

  const getPaperMarkup = (paper, i) => `
      <div class="col-md-6 col-lg-4">
        <article class="activity-card h-100">
          <div class="activity-media">
            <img src="${paper.images[0]}" alt="${paper.title}" style="object-position: top"
                 onerror="this.parentElement.classList.add('activity-placeholder'); this.replaceWith('Photo not yet added')" />
          </div>
          <div class="activity-content">
            <h3>${paper.title}</h3>
            <p class="activity-date">${paper.caption}</p>
            <p class="activity-date"><i class="bi bi-calendar"></i> ${paper.date}</p>
            <strong class="activity-score">Score: ${paper.score}</strong>
            <button class="btn btn-outline-accent btn-sm activity-button" data-qa="${i}"
                    data-bs-toggle="modal" data-bs-target="#activityModal">
              <i class="bi bi-eye"></i> View (${paper.images.length})
            </button>
          </div>
        </article>
      </div>`;

  ["qaGrid", "presentationGrid"].forEach((id) => {
    const grid = document.getElementById(id);
    if (!grid) return;
    // "i" must stay the position in qaPapers, so map first and leave others blank.
    grid.innerHTML = qaPapers
      .map((paper, i) => (paper.grid === id ? getPaperMarkup(paper, i) : ""))
      .join("");
  });

  renderActivities();
});
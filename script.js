(() => {
  "use strict";

  const GITHUB_USER = "Akarsit-Dubeyy";
  const REPO_BASE = `https://github.com/${GITHUB_USER}/30-Days-Of-C`;

  const DAYS_DATA = [
    {
      day: 1,
      focus: "Loops, functions & recursion",
      summary: "Kicked off the 30-day sprint by building digit classifiers, a prime range finder, and recursive exponentiation.",
      files: [
        "Day-01/digit-classification.c",
        "Day-01/prime-range.c",
        "Day-01/recursive-power.c",
      ],
    },
    {
      day: 2,
      focus: "Number operations & recursion",
      summary: "Explored GCD & LCM fundamentals alongside recursive digit counting and recursive digit summation.",
      files: [
        "Day-02/gcd-lcm.c",
        "Day-02/recursive-digit-count.c",
        "Day-02/recursive-digit-sum.c",
      ],
    },
    {
      day: 3,
      focus: "Number properties & recursion",
      summary: "Built clean recursive solutions for reversing numbers, palindrome verification, and number property checks.",
      files: [
        "Day-03/number-properties.c",
        "Day-03/recursive-palindrome.c",
        "Day-03/recursive-reverse.c",
      ],
    },
    {
      day: 4,
      focus: "Number properties & recursive algorithms",
      summary: "Implemented perfect square detection plus recursive Euclidean GCD and LCM calculations.",
      files: [
        "Day-04/perfect-square.c",
        "Day-04/recursive-gcd.c",
        "Day-04/recursive-lcm.c",
      ],
    },
    {
      day: 5,
      focus: "Number conversions & Armstrong numbers",
      summary: "Converted between binary and decimal systems and built a custom Armstrong number range detector without math.h.",
      files: [
        "Day-05/armstrong-range.c",
        "Day-05/binary-to-decimal.c",
        "Day-05/decimal-to-binary.c",
      ],
    },
    {
      day: 6,
      focus: "Number properties & digit manipulation",
      summary: "Converted numbers to words and implemented range detectors for both perfect numbers and strong numbers.",
      files: [
        "Day-06/number-to-words.c",
        "Day-06/perfect-number-range.c",
        "Day-06/strong-number-range.c",
      ],
    },
  ];

  const BASE_PROJECTS = [
    {
      id: "30-days-of-c",
      title: "30 Days of C Programming",
      description:
        "Daily C programming practice covering fundamentals, logic building, and problem-solving — built with GCC, VS Code, and Git.",
      url: "https://github.com/Akarsit-Dubeyy/30-Days-Of-C",
      category: ["c-dsa", "open-source"],
      badges: [
        { text: "Featured Repo", tone: "accent" },
        { text: "Day 06 / 30", tone: "indigo" },
      ],
      tags: ["C", "GCC", "VS Code", "Recursion", "Git"],
      featured: true,
      stats: "18 C programs",
    },
    {
      id: "portfolio",
      title: "Portfolio-V1",
      description:
        "Zero-framework portfolio built with HTML, CSS & vanilla JS — pairing CS fundamentals with AI-assisted engineering workflows, live GitHub sync, and an in-browser C algorithm lab.",
      url: "https://github.com/Akarsit-Dubeyy/Portfolio-V1",
      category: ["web-ai", "open-source"],
      badges: [{ text: "AI-Assisted Build", tone: "accent" }],
      tags: ["HTML5", "CSS3", "Vanilla JS", "Cloudflare", "Responsive"],
      stats: "Live site",
    },
    {
      id: "profile-readme",
      title: "Akarsit-Dubeyy (Profile README)",
      description:
        "My GitHub profile hub documenting my BCA journey, tech stack badges, CS interests, and live contribution streak.",
      url: "https://github.com/Akarsit-Dubeyy/Akarsit-Dubeyy",
      category: ["open-source"],
      badges: [{ text: "GitHub Hub", tone: "indigo" }],
      tags: ["Markdown", "GitHub", "Open Source"],
      stats: "Profile repo",
    },
  ];

  let allProjects = [...BASE_PROJECTS];
  let activeFilter = "all";

  function formatPct(daysCount) {
    const raw = (daysCount / 30) * 100;
    return Number.isInteger(raw) ? `${raw}%` : `${raw.toFixed(1)}%`;
  }

  function getChallengeStats() {
    const completedDays = DAYS_DATA.length;
    const totalPrograms = DAYS_DATA.reduce((sum, d) => sum + d.files.length, 0);
    const pct = Math.min(100, (completedDays / 30) * 100);
    const pctLabel = formatPct(completedDays);
    const latestFiles = DAYS_DATA.slice()
      .reverse()
      .flatMap((d) => d.files)
      .slice(0, 4);
    return { completedDays, totalPrograms, pct, pctLabel, latestFiles };
  }

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );
  }

  const root = document.documentElement;
  const savedTheme = localStorage.getItem("akarsit-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("akarsit-theme", next);
    showToast(`Switched to ${next} mode`);
  }

  $("#themeToggle").addEventListener("click", toggleTheme);

  const mobileMenuBtn = $("#mobileMenuBtn");
  const siteNav = $("#siteNav");

  function closeMobileMenu() {
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("open");
  }

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("open", !isOpen);
  });

  $$("#siteNav a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (e) => {
    if (siteNav.classList.contains("open") && !siteNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && siteNav.classList.contains("open")) {
      closeMobileMenu();
    }
  });

  const scrollProgress = $("#scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    },
    { passive: true }
  );

  const cursorGlow = $("#cursorGlow");
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
    document.addEventListener("mouseleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }

  function initHeroCanvas() {
    const canvas = $("#heroCanvas");
    if (
      !canvas ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth <= 760
    ) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
      const count = Math.min(46, Math.floor(width / 28));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8,
      }));
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    function draw() {
      const isLight = root.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(70, 84, 214, 0.45)" : "rgba(196, 240, 66, 0.45)";
      const lineBase = isLight ? "70, 84, 214" : "124, 140, 255";

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineBase}, ${(1 - mdist / 140) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  initHeroCanvas();

  function renderProjects() {
    const grid = $("#projectsGrid");
    const items = allProjects.filter(
      (p) => activeFilter === "all" || p.category.includes(activeFilter)
    );

    if (!items.length) {
      grid.innerHTML = `<div class="project-card"><p class="project-desc">No items in this category yet — check back soon!</p></div>`;
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const badges = (p.badges || [])
          .map(
            (b) =>
              `<span class="badge ${
                b.tone === "accent"
                  ? "badge-accent"
                  : b.tone === "indigo"
                  ? "badge-indigo"
                  : ""
              }">${escapeHtml(b.text)}</span>`
          )
          .join("");

        const tags = (p.tags || [])
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("");

        const targetAttrs = p.internal
          ? ""
          : `target="_blank" rel="noopener noreferrer"`;

        if (p.featured && activeFilter === "all") {
          const stats = getChallengeStats();
          const previewRows = stats.latestFiles
            .map((file) => `<div><span>${escapeHtml(file)}</span><span>✓</span></div>`)
            .join("");
          return `
            <article class="project-card featured">
              <div>
                <div class="project-meta">${badges}</div>
                <h3 class="project-title">${escapeHtml(p.title)}</h3>
                <p class="project-desc">${escapeHtml(p.description)}</p>
                <div class="tag-row">${tags}</div>
                <div class="project-foot" style="margin-top:1.3rem">
                  <a class="project-link" href="${escapeHtml(p.url)}" ${targetAttrs}>Explore Repository &rarr;</a>
                  <span class="project-stats">${escapeHtml(p.stats)}</span>
                </div>
              </div>
              <div class="featured-preview font-mono">
                <div class="preview-head">
                  <span>30-Days-Of-C progress</span>
                  <span class="accent">${stats.pctLabel}</span>
                </div>
                <div class="preview-bar"><span style="width:${stats.pct.toFixed(1)}%"></span></div>
                <div class="preview-files">
                  ${previewRows}
                </div>
              </div>
            </article>
          `;
        }

        return `
          <article class="project-card ${p.isSlot ? "slot-card" : ""}">
            <div>
              <div class="project-meta">${badges}</div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-desc">${escapeHtml(p.description)}</p>
              <div class="tag-row">${tags}</div>
            </div>
            <div class="project-foot">
              <a class="project-link" href="${escapeHtml(p.url)}" ${targetAttrs}>
                ${p.internal ? "Open Lab &rarr;" : p.isSlot ? "View Repositories &rarr;" : "Open on GitHub &rarr;"}
              </a>
              <span class="project-stats">${escapeHtml(p.stats)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      $$(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      renderProjects();
    });
  });

  renderProjects();

  let selectedDay = DAYS_DATA.length;

  function updateChallengeUI() {
    const stats = getChallengeStats();
    const padded = String(stats.completedDays).padStart(2, "0");

    $("#completedDaysCount").textContent = padded;
    $("#completedDaysPct").textContent = stats.pctLabel;
    $("#progressBarFill").style.width = `${stats.pct.toFixed(1)}%`;
    const track = $("#progressBarTrack");
    if (track) track.setAttribute("aria-valuenow", String(Number(stats.pct.toFixed(1))));

    $("#statPrograms").textContent = String(stats.totalPrograms);
    $("#statProgress").textContent = stats.pctLabel;
    const challengeText = $("#challengeText");
    if (challengeText) challengeText.textContent = `"30-Days-Of-C (Day ${padded}/30)"`;

    const cmdDayBtn = $("#cmdDayBtn");
    if (cmdDayBtn) {
      cmdDayBtn.dataset.cmd = `day ${stats.completedDays}`;
      cmdDayBtn.textContent = `day ${stats.completedDays}`;
    }

    BASE_PROJECTS[0].badges[1].text = `Day ${padded} / 30`;
    BASE_PROJECTS[0].stats = `${stats.totalPrograms} C programs`;
  }

  function renderDayDetail(dayNum) {
    const card = $("#dayDetailCard");
    const info = DAYS_DATA.find((d) => d.day === dayNum);
    const label = String(dayNum).padStart(2, "0");

    if (info) {
      const filesHtml = info.files
        .map(
          (path) => `
          <a class="file-row" href="${REPO_BASE}/blob/main/${path}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(path)}</span>
            <span>&nearr;</span>
          </a>`
        )
        .join("");

      card.innerHTML = `
        <span class="badge badge-accent">Day ${label} &middot; Completed</span>
        <h3>${escapeHtml(info.focus)}</h3>
        <p>${escapeHtml(info.summary)}</p>
        <div class="file-list">${filesHtml}</div>
        <a class="btn btn-secondary" href="${REPO_BASE}/tree/main/Day-${label}" target="_blank" rel="noopener noreferrer">
          Open Day-${label} Folder &rarr;
        </a>
      `;
    } else if (dayNum === DAYS_DATA.length + 1) {
      card.innerHTML = `
        <span class="badge badge-indigo">Day ${label} &middot; Up Next</span>
        <h3>Next Commit Loading...</h3>
        <p>This slot is up next in the 30-day C journey. Follow the repository on GitHub to watch daily progress unfold.</p>
        <a class="btn btn-secondary" href="${REPO_BASE}" target="_blank" rel="noopener noreferrer">
          Watch on GitHub &rarr;
        </a>
      `;
    } else {
      card.innerHTML = `
        <span class="badge">Day ${label} &middot; Planned</span>
        <h3>Future Practice Day</h3>
        <p>Reserved for upcoming C fundamentals, pointers, arrays, strings, file handling, and DSA problems.</p>
        <a class="btn btn-ghost" href="${REPO_BASE}" target="_blank" rel="noopener noreferrer">
          See Full Challenge &rarr;
        </a>
      `;
    }
  }

  function renderDayGrid() {
    const grid = $("#dayGrid");
    const tiles = [];
    for (let d = 1; d <= 30; d++) {
      const isDone = d <= DAYS_DATA.length;
      const isNext = d === DAYS_DATA.length + 1;
      const isActive = d === selectedDay;
      const cls = ["day-tile"];
      if (isDone) cls.push("done");
      else if (isNext) cls.push("next");
      if (isActive) cls.push("active");

      tiles.push(
        `<button type="button" class="${cls.join(" ")}" data-day="${d}" aria-label="Day ${d}${isDone ? " completed" : ""}">
          <span>${String(d).padStart(2, "0")}</span>
        </button>`
      );
    }
    grid.innerHTML = tiles.join("");

    $$("#dayGrid .day-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDay = Number(btn.dataset.day);
        $$("#dayGrid .day-tile").forEach((t) =>
          t.classList.toggle("active", Number(t.dataset.day) === selectedDay)
        );
        renderDayDetail(selectedDay);
      });
    });

    renderDayDetail(selectedDay);
  }

  updateChallengeUI();
  renderDayGrid();

  const LAB_DEMOS = {
    armstrong: {
      title: "Armstrong Range Finder",
      desc: "Counts digits and raises each digit to that power — ported straight from Day-05/armstrong-range.c.",
      filename: "Day-05/armstrong-range.c",
      url: `${REPO_BASE}/blob/main/Day-05/armstrong-range.c`,
      code: `int countDigits(int number){
    int remainder, count = 0;

    while(number != 0){
        remainder = number % 10;
        count++;
        number = number / 10;
    }

    return count;
}

int armStrong(int number){
    int remainder = 0, sum = 0, i, pow = countDigits(number);

    while(number != 0){
        int arm = 1;
        remainder = number % 10;

        for(i = 1; i <= pow; i++){
            arm *= remainder;
        }

        sum += arm;
        number = number / 10;
    }

    return sum;
}

void isArmstrong(int first, int second){
    int i;

    for(i = first; i <= second; i++){
        if(armStrong(i) == i){
            printf("%d  ", i);
        }
    }
}`,
      renderControls() {
        return `
          <div class="input-row">
            <div class="field">
              <label for="armStart">First number</label>
              <input id="armStart" type="number" value="1" min="0" max="100000" />
            </div>
            <div class="field">
              <label for="armEnd">Second number</label>
              <input id="armEnd" type="number" value="500" min="0" max="100000" />
            </div>
            <button type="button" class="btn btn-primary" id="labRunBtn">Run</button>
          </div>
        `;
      },
      run() {
        const a = Math.max(0, Math.min(100000, parseInt($("#armStart").value, 10) || 0));
        const b = Math.max(a, Math.min(100000, parseInt($("#armEnd").value, 10) || 0));
        const found = [];
        for (let n = a; n <= b; n++) {
          const digits = n === 0 ? 1 : String(n).length;
          let temp = n;
          let sum = 0;
          if (n === 0) sum = 0;
          while (temp > 0) {
            sum += Math.pow(temp % 10, digits);
            temp = Math.floor(temp / 10);
          }
          if (sum === n) found.push(n);
        }
        const sample = found.find((x) => x >= 100) || found[0];
        let trace = `Checked ${b - a + 1} numbers in [${a}, ${b}].`;
        if (sample !== undefined) {
          const parts = String(sample)
            .split("")
            .map((d) => `${d}^${String(sample).length}`)
            .join(" + ");
          trace += `\nExample: ${parts} = ${sample}`;
        }
        return {
          result: found.length ? found.join("   ") : "No Armstrong numbers in this range",
          trace,
        };
      },
    },
    base: {
      title: "Binary ↔ Decimal Converter",
      desc: "Exact logic from Day-05/decimal-to-binary.c and Day-05/binary-to-decimal.c.",
      filename: "Day-05/decimal-to-binary.c",
      url: `${REPO_BASE}/blob/main/Day-05/decimal-to-binary.c`,
      code: `int decimalToBinary(int number){
    int binary = 0, place = 1, digit;

    while(number != 0){
        digit = number % 2;
        binary = binary + digit * place;
        place = place * 10;
        number = number / 2;
    }

    return binary;
}

int BinarytoDecimal(int number){
    int remainder = 0, decimal = 0, place = 1;

    while(number != 0){
        remainder = number % 10;
        decimal = decimal + remainder * place;
        place *= 2;
        number = number / 10;
    }

    return decimal;
}`,
      renderControls() {
        return `
          <div class="input-row">
            <div class="field">
              <label for="baseMode">Mode</label>
              <select id="baseMode">
                <option value="d2b">Decimal &rarr; Binary</option>
                <option value="b2d">Binary &rarr; Decimal</option>
              </select>
            </div>
            <div class="field">
              <label for="baseInput">Input value</label>
              <input id="baseInput" type="text" value="42" />
            </div>
            <button type="button" class="btn btn-primary" id="labRunBtn">Convert</button>
          </div>
        `;
      },
      run() {
        const mode = $("#baseMode").value;
        const raw = $("#baseInput").value.trim();
        if (mode === "d2b") {
          const n = parseInt(raw, 10);
          if (Number.isNaN(n) || n < 0) {
            return { result: "Enter a non-negative integer", trace: "Example: 42 -> 101010" };
          }
          const bin = n.toString(2);
          const steps = [];
          let t = n;
          if (t === 0) steps.push("0 / 2 = 0 rem 0");
          while (t > 0 && steps.length < 10) {
            steps.push(`${t} / 2 = ${Math.floor(t / 2)} rem ${t % 2}`);
            t = Math.floor(t / 2);
          }
          return {
            result: `${n}₁₀ = ${bin}₂`,
            trace: steps.join("\n"),
          };
        }
        if (!/^[01]+$/.test(raw)) {
          return { result: "Use only 0s and 1s", trace: "Example: 101010 -> 42" };
        }
        const dec = parseInt(raw, 2);
        const terms = raw
          .split("")
          .map((bit, i) => (bit === "1" ? `2^${raw.length - 1 - i}` : null))
          .filter(Boolean);
        return {
          result: `${raw}₂ = ${dec}₁₀`,
          trace: terms.length ? `Active bits: ${terms.join(" + ")} = ${dec}` : "Zero value",
        };
      },
    },
    primes: {
      title: "Prime Range Finder",
      desc: "Lists every prime number inside your chosen interval — exact code from Day-01/prime-range.c.",
      filename: "Day-01/prime-range.c",
      url: `${REPO_BASE}/blob/main/Day-01/prime-range.c`,
      code: `int isPrime(int number){
    int i;

    if(number == 2){
        return 1;
    }

    if(number < 2){
        return 0;
    }

    for(i = 2; i < number; i++){
        if(number % i == 0){
            return 0;
        }
    }

    return 1;
}

void printPrime(int starting, int ending){
    if(ending < starting){
        printf("Not Valid input!");
        return;
    }

    while(starting <= ending){
        if(isPrime(starting) == 1){
            printf("%d ", starting);
        }
        starting++;
    }

    return;
}`,
      renderControls() {
        return `
          <div class="input-row">
            <div class="field">
              <label for="primeStart">Start</label>
              <input id="primeStart" type="number" value="1" min="0" max="2000" />
            </div>
            <div class="field">
              <label for="primeEnd">End</label>
              <input id="primeEnd" type="number" value="100" min="0" max="2000" />
            </div>
            <button type="button" class="btn btn-primary" id="labRunBtn">Find Primes</button>
          </div>
        `;
      },
      run() {
        const start = Math.max(0, Math.min(2000, parseInt($("#primeStart").value, 10) || 0));
        const end = Math.max(start, Math.min(2000, parseInt($("#primeEnd").value, 10) || 0));
        const isPrime = (n) => {
          if (n <= 1) return false;
          for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
          return true;
        };
        const primes = [];
        for (let i = start; i <= end; i++) if (isPrime(i)) primes.push(i);
        return {
          result: primes.length ? primes.join(", ") : "No primes found",
          trace: `Found ${primes.length} prime numbers between ${start} and ${end}.`,
        };
      },
    },
    gcd: {
      title: "Recursive GCD & LCM",
      desc: "Exact recursive GCD & LCM functions from Day-04/recursive-gcd.c and Day-04/recursive-lcm.c.",
      filename: "Day-04/recursive-gcd.c",
      url: `${REPO_BASE}/blob/main/Day-04/recursive-gcd.c`,
      code: `int gcd(int first, int second){
    if(second == 0){
        return first;
    }

    return gcd(second, first%second);
}

int lcm(int first, int second){
    if(second == 0){
        return first;
    }

    return first * second / gcd(first, second);
}`,
      renderControls() {
        return `
          <div class="input-row">
            <div class="field">
              <label for="gcdA">Number A</label>
              <input id="gcdA" type="number" value="48" min="1" max="1000000" />
            </div>
            <div class="field">
              <label for="gcdB">Number B</label>
              <input id="gcdB" type="number" value="18" min="1" max="1000000" />
            </div>
            <button type="button" class="btn btn-primary" id="labRunBtn">Trace</button>
          </div>
        `;
      },
      run() {
        const a0 = Math.max(1, Math.abs(parseInt($("#gcdA").value, 10) || 1));
        const b0 = Math.max(1, Math.abs(parseInt($("#gcdB").value, 10) || 1));
        const steps = [];
        function gcd(a, b) {
          steps.push(`gcd(${a}, ${b})`);
          if (b === 0) return a;
          return gcd(b, a % b);
        }
        const g = gcd(a0, b0);
        const l = (a0 * b0) / g;
        return {
          result: `GCD = ${g}   |   LCM = ${l}`,
          trace: `Call trace:\n${steps.join(" -> ")} = ${g}`,
        };
      },
    },
    palindrome: {
      title: "Recursive Palindrome & Reverse",
      desc: "Exact recursive reverse and palindrome check from Day-03/recursive-palindrome.c.",
      filename: "Day-03/recursive-palindrome.c",
      url: `${REPO_BASE}/blob/main/Day-03/recursive-palindrome.c`,
      code: `int reverse(int number, int reversed){
    if(number == 0){
        return reversed;
    }

    reversed = reversed * 10 + number % 10;

    return reverse(number / 10, reversed);
}

int pallindrome(int number){
    if(reverse(number, 0) == number){
        return 1;
    }
    else{
        return 0;
    }
}`,
      renderControls() {
        return `
          <div class="input-row">
            <div class="field">
              <label for="palNum">Enter integer</label>
              <input id="palNum" type="number" value="12321" min="0" />
            </div>
            <button type="button" class="btn btn-primary" id="labRunBtn">Check</button>
          </div>
        `;
      },
      run() {
        const n = Math.max(0, Math.abs(parseInt($("#palNum").value, 10) || 0));
        const steps = [];
        function rev(val, acc) {
          steps.push(`reverse(${val}, ${acc})`);
          if (val === 0) return acc;
          return rev(Math.floor(val / 10), acc * 10 + (val % 10));
        }
        const reversed = rev(n, 0);
        const isPal = n === reversed;
        return {
          result: isPal ? `${n} is a Palindrome ✓` : `${n} ≠ ${reversed} (Not a palindrome)`,
          trace: steps.slice(0, 12).join("\n"),
        };
      },
    },
  };

  let currentDemoKey = "armstrong";

  function executeLab() {
    const demo = LAB_DEMOS[currentDemoKey];
    const out = demo.run();
    $("#labOutput").innerHTML = `
      <div class="out-label">Output</div>
      <div class="out-result">${escapeHtml(out.result)}</div>
      <div class="out-trace">${escapeHtml(out.trace)}</div>
    `;
  }

  function loadLabDemo(key) {
    currentDemoKey = key;
    const demo = LAB_DEMOS[key];
    $("#labTitle").textContent = demo.title;
    $("#labDesc").textContent = demo.desc;
    $("#labCodeFilename").textContent = demo.filename;
    $("#labRepoLink").href = demo.url;
    $("#labCodeBlock").textContent = demo.code;
    $("#labControls").innerHTML = demo.renderControls();

    $$(".lab-tab").forEach((t) => {
      const active = t.dataset.demo === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    $("#labRunBtn").addEventListener("click", executeLab);
    $$("#labControls input, #labControls select").forEach((el) => {
      el.addEventListener("change", executeLab);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter") executeLab();
      });
    });

    executeLab();
  }

  $$(".lab-tab").forEach((tab) => {
    tab.addEventListener("click", () => loadLabDemo(tab.dataset.demo));
  });

  const labCodePanel = $("#labCodePanel");
  const toggleCodeBtn = $("#toggleCodeBtn");
  if (toggleCodeBtn && labCodePanel) {
    toggleCodeBtn.addEventListener("click", () => {
      const open = labCodePanel.classList.toggle("open");
      toggleCodeBtn.setAttribute("aria-expanded", String(open));
      toggleCodeBtn.textContent = open ? "Hide code" : "Show code";
    });
  }

  $("#copyCodeBtn").addEventListener("click", () => {
    const text = $("#labCodeBlock").textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast("C snippet copied!"));
    } else {
      showToast("Copy unsupported in this browser");
    }
  });

  loadLabDemo("armstrong");

  const cmdOverlay = $("#cmdOverlay");
  const cmdInput = $("#cmdInput");
  const cmdOutput = $("#cmdOutput");

  function openCmd() {
    cmdOverlay.hidden = false;
    cmdOverlay.setAttribute("aria-hidden", "false");
    setTimeout(() => cmdInput.focus(), 20);
  }

  function closeCmd() {
    cmdOverlay.hidden = true;
    cmdOverlay.setAttribute("aria-hidden", "true");
  }

  function appendCmd(html, cls = "") {
    const div = document.createElement("div");
    div.className = `cmd-line ${cls}`;
    div.innerHTML = html;
    cmdOutput.appendChild(div);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendCmd(`&gt; ${escapeHtml(raw)}`, "user");

    if (cmd === "clear") {
      cmdOutput.innerHTML = "";
      return;
    }
    if (cmd === "help") {
      appendCmd(
        `Commands: <strong>whoami</strong>, <strong>repos</strong>, <strong>day 1..${DAYS_DATA.length}</strong>, <strong>lab</strong>, <strong>theme</strong>, <strong>github</strong>, <strong>clear</strong>`
      );
      return;
    }
    if (cmd === "whoami") {
      appendCmd(
        "Akarsit Dubey (@Akarsit-Dubeyy) — BCA student in Uttar Pradesh, India. Learning C, DSA, OS, HTML/CSS/JS & open-source workflows."
      );
      return;
    }
    if (cmd === "repos") {
      const list = allProjects
        .filter((p) => !p.isSlot && !p.internal)
        .map((p) => `• <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a>`)
        .join("<br>");
      appendCmd(list || "Check github.com/Akarsit-Dubeyy?tab=repositories");
      return;
    }
    if (cmd.startsWith("day")) {
      const n = parseInt(cmd.replace(/\D+/g, ""), 10) || DAYS_DATA.length;
      const d = DAYS_DATA.find((x) => x.day === n);
      if (d) {
        appendCmd(
          `Day ${String(d.day).padStart(2, "0")}: <strong>${escapeHtml(d.focus)}</strong><br>${d.files
            .map((f) => `• <a href="${REPO_BASE}/blob/main/${f}" target="_blank" rel="noopener noreferrer">${escapeHtml(f)}</a>`)
            .join("<br>")}`
        );
      } else {
        appendCmd(`Day ${n} isn't pushed yet. Latest completed: Day ${String(DAYS_DATA.length).padStart(2, "0")} / 30.`);
      }
      return;
    }
    if (cmd === "lab") {
      closeCmd();
      document.getElementById("lab").scrollIntoView({ behavior: "smooth" });
      showToast("Jumped to Interactive Lab!");
      return;
    }
    if (cmd === "theme") {
      toggleTheme();
      appendCmd(`Theme switched to <strong>${root.getAttribute("data-theme")}</strong>.`);
      return;
    }
    if (cmd === "github") {
      window.open(`https://github.com/${GITHUB_USER}`, "_blank", "noopener,noreferrer");
      appendCmd(`Opened <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener noreferrer">github.com/${GITHUB_USER}</a>`);
      return;
    }
    appendCmd(`Unknown command: <code>${escapeHtml(cmd)}</code>. Try <strong>help</strong>.`, "muted");
  }

  $("#cmdTrigger").addEventListener("click", openCmd);
  $("#cmdClose").addEventListener("click", closeCmd);
  cmdOverlay.addEventListener("click", (e) => {
    if (e.target === cmdOverlay) closeCmd();
  });

  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      runCommand(cmdInput.value);
      cmdInput.value = "";
    }
  });

  $$("#cmdSuggestions button").forEach((btn) => {
    btn.addEventListener("click", () => {
      runCommand(btn.dataset.cmd);
      cmdInput.focus();
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdOverlay.hidden) openCmd();
      else closeCmd();
    } else if (e.key === "Escape" && !cmdOverlay.hidden) {
      closeCmd();
    }
  });

  $("#copyHandleBtn").addEventListener("click", () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("@Akarsit-Dubeyy").then(() =>
        showToast("Copied @Akarsit-Dubeyy!")
      );
    } else {
      showToast("@Akarsit-Dubeyy");
    }
  });

  $("#yearNow").textContent = String(new Date().getFullYear());

  const ghAvatar = $("#ghAvatar");
  if (ghAvatar) {
    ghAvatar.addEventListener("error", () => {
      ghAvatar.style.display = "none";
    });
  }

  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  async function syncGitHub() {
    try {
      const [userRes, reposRes, treeRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
        fetch(`https://api.github.com/repos/${GITHUB_USER}/30-Days-Of-C/git/trees/main?recursive=1`),
      ]);
      if (!userRes.ok || !reposRes.ok) return;

      const user = await userRes.json();
      const repos = await reposRes.json();

      if (user.name) $("#ghName").textContent = user.name;
      if (user.location) $("#ghLocation").textContent = user.location;
      if (typeof user.public_repos === "number") {
        $("#statRepos").textContent = String(user.public_repos);
      }

      if (treeRes.ok) {
        const treeData = await treeRes.json();
        const grouped = new Map();
        (Array.isArray(treeData.tree) ? treeData.tree : []).forEach((item) => {
          if (item.type !== "blob") return;
          const match = /^Day-(\d+)\/.+\.c$/i.exec(item.path);
          if (!match) return;
          const dayNum = Number(match[1]);
          if (!grouped.has(dayNum)) grouped.set(dayNum, []);
          grouped.get(dayNum).push(item.path);
        });

        if (grouped.size > 0) {
          Array.from(grouped.keys())
            .sort((a, b) => a - b)
            .forEach((dayNum) => {
              const files = grouped.get(dayNum).sort();
              const existing = DAYS_DATA.find((d) => d.day === dayNum);
              if (existing) {
                existing.files = files;
              } else {
                DAYS_DATA.push({
                  day: dayNum,
                  focus: "Daily C practice",
                  summary: "Synced automatically from the 30-Days-Of-C repository on GitHub.",
                  files,
                });
              }
            });
          DAYS_DATA.sort((a, b) => a.day - b.day);
          selectedDay = DAYS_DATA[DAYS_DATA.length - 1].day;
          updateChallengeUI();
          renderDayGrid();
        }
      }

      const knownUrls = new Set(BASE_PROJECTS.map((p) => p.url.toLowerCase()));
      const extraRepos = (Array.isArray(repos) ? repos : [])
        .filter((r) => !r.fork && !knownUrls.has(String(r.html_url).toLowerCase()))
        .map((r) => ({
          id: `gh-${r.name}`,
          title: r.name,
          description: r.description || "Public repository on GitHub.",
          url: r.html_url,
          category: [r.language === "C" ? "c-dsa" : "web-ai", "open-source"],
          badges: [{ text: r.language || "GitHub", tone: "indigo" }],
          tags: [r.language || "Code", ...(r.topics || []).slice(0, 3)],
          stats: `★ ${r.stargazers_count || 0}`,
        }));

      allProjects = extraRepos.length
        ? [BASE_PROJECTS[0], ...extraRepos, ...BASE_PROJECTS.slice(1)]
        : [...BASE_PROJECTS];
      renderProjects();

      const badge = $("#syncBadge");
      badge.textContent = "live";
      badge.classList.add("live");
    } catch {
    }
  }

  syncGitHub();
})();


const PAGE_NAMES = {
  home: "Home",
  notes: "Learning Notes",
  chapter: "Algorithm Chapter",
  lab: "Interactive Lab",
  about: "About",
}

const CHAPTERS = {
  foundations: {
    title: "Reinforcement Learning Foundations",
    category: "PART I · FOUNDATIONS & VALUE FUNCTIONS",
    description: "Agent, Environment, State, Action, Reward, Trajectory, Return, Episode and the Markov Decision Process.",
    pages: "ORIGINAL NOTES · PAGES 1–10",
    url: "./pages/foundations.html",
  },
  mdp: {
    title: "Markov Decision Process",
    category: "PART I · FOUNDATIONS & VALUE FUNCTIONS",
    description: "State Space, Action Space, Reward, transition probability and the Markov property.",
    pages: "ORIGINAL NOTES · PAGES 1–10",
    url: "./pages/foundations.html",
  },
  bellman: {
    title: "Bellman Equations",
    category: "PART I · VALUE FUNCTION THEORY",
    description: "State Value, Action Value, Bellman Expectation Equation and the recursive structure of value functions.",
    pages: "ORIGINAL NOTES · PAGES 11–24",
    url: "./pages/bellman.html",
  },
  "bellman-optimality": {
    title: "Bellman Optimality Equation",
    category: "PART I · VALUE FUNCTION THEORY",
    description: "Optimal State Value, Optimal Action Value, greedy policies and the possibility of multiple optimal policies.",
    pages: "ORIGINAL NOTES · PAGES 25–30",
  },
  "dynamic-programming": {
    title: "Dynamic Programming",
    category: "PART II · MODEL-BASED PLANNING",
    description: "Policy Evaluation, Policy Improvement, Policy Iteration, Value Iteration and Generalized Policy Iteration.",
    pages: "ORIGINAL NOTES · PAGES 31–40",
    url: "./pages/dynamic-programming.html",
  },
  "monte-carlo": {
    title: "Monte Carlo Methods",
    category: "PART III · MODEL-FREE LEARNING",
    description: "MC Basic, Exploring Starts, First Visit, Every Visit and epsilon-greedy policy improvement.",
    pages: "ORIGINAL NOTES · PAGES 41–46",
    url: "./pages/monte-carlo.html",
  },
  optimization: {
    title: "Optimization Foundations",
    category: "SUPPORTING MATHEMATICS · P. 47–57",
    description: "Stochastic Approximation, Robbins–Monro, Gradient Descent, BGD, SGD and Mini-batch methods.",
    pages: "ORIGINAL NOTES · PAGES 47–57",
    url: "./pages/optimization.html",
  },
  "td-learning": {
    title: "Temporal-Difference Learning",
    category: "PART IV · TEMPORAL-DIFFERENCE LEARNING",
    description: "Robbins–Monro connection, TD(0), TD Error, convergence, SARSA, Expected SARSA, n-step SARSA and Q-Learning.",
    pages: "ORIGINAL NOTES · PAGES 58–81",
    url: "./pages/td-learning.html",
  },
  "function-approximation": {
    title: "Function Approximation",
    category: "PART V · FUNCTION APPROXIMATION",
    description: "Moving beyond tabular representations toward feature-based, linear and neural function approximation.",
    pages: "ORIGINAL NOTES · PAGES 82–90",
    url: "./pages/function-approximation.html",
  },
  dqn: {
    title: "Deep Q-Network",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Q-Network, Bellman target, Target Network and Experience Replay.",
    pages: "ORIGINAL NOTES · PAGES 91–93",
    url: "./pages/dqn.html",
  },
  "double-dqn": {
    title: "Double DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Maximization overestimation and the separation of online action selection from target evaluation.",
    pages: "ORIGINAL NOTES · PAGES 94–95",
    url: "./pages/double-dqn.html",
  },
  "dueling-dqn": {
    title: "Dueling DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Shared feature extraction, Value and Advantage streams, and Q-value aggregation.",
    pages: "ORIGINAL NOTES · PAGES 96–99",
    url: "./pages/dueling-dqn.html",
  },
  "noisy-dqn": {
    title: "NoisyNet DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Parameter noise, trainable noise scales and network-driven exploration.",
    pages: "ORIGINAL NOTES · PAGE 99",
    url: "./pages/noisy-dqn.html",
  },
  "prioritized-replay": {
    title: "Prioritized Experience Replay",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "TD-error priorities, non-uniform replay probabilities and importance-sampling correction.",
    pages: "ORIGINAL NOTES · PAGE 100",
    url: "./pages/prioritized-replay.html",
  },
  "categorical-dqn": {
    title: "Categorical DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Distributional value learning, fixed atoms, probability outputs and Bellman projection.",
    pages: "ORIGINAL NOTES · PAGES 101–102",
    url: "./pages/categorical-dqn.html",
  },
  "n-step-return": {
    title: "N-step Return for DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "Multi-step reward accumulation followed by a DQN bootstrap target.",
    pages: "ORIGINAL NOTES · PAGES 74 AND 103",
    url: "./pages/n-step-dqn.html",
  },
  "rainbow-dqn": {
    title: "Rainbow DQN",
    category: "PART VI · DEEP VALUE-BASED LEARNING",
    description: "A combination of Double, Dueling, NoisyNet, PER, Distributional and N-step improvements.",
    pages: "ORIGINAL NOTES · PAGE 103",
    url: "./pages/rainbow-dqn.html",
  },
  "policy-gradient": {
    title: "Policy Gradient & REINFORCE",
    category: "PART VII · POLICY GRADIENT",
    description: "Policy Function Approximation, Objective Function, Policy Gradient Theorem, REINFORCE, Baseline and Importance Sampling.",
    pages: "ORIGINAL NOTES · PAGES 104–117",
    url: "./pages/policy-gradient.html",
  },
  "actor-critic": {
    title: "Actor-Critic Methods",
    category: "PART VIII · ACTOR-CRITIC",
    description: "Actor, Critic, QAC, A2C, Advantage and off-policy Actor-Critic methods.",
    pages: "ORIGINAL NOTES · PAGES 118–127",
    url: "./pages/actor-critic.html",
  },
  ddpg: {
    title: "Deterministic Policy Gradient & DDPG",
    category: "PART IX · CONTINUOUS CONTROL",
    description: "Deterministic Policy Gradient, continuous-action Actor-Critic, exploration noise and target networks.",
    pages: "ORIGINAL NOTES · PAGES 128–135",
    url: "./pages/ddpg.html",
  },
  td3: {
    title: "Twin Delayed Deep Deterministic Policy Gradient",
    category: "PART IX · CONTINUOUS CONTROL",
    description: "Twin Critics, delayed policy updates and target policy smoothing.",
    pages: "ORIGINAL NOTES · PAGES 134–136",
    url: "./pages/td3.html",
  },
  "policy-optimization": {
    title: "Policy Optimization: TRPO → PPO",
    category: "PART X · POLICY OPTIMIZATION",
    description: "From TRPO's KL-constrained Trust Region, Natural Gradient and Line Search to PPO's GAE, Importance Sampling, clipped objective, Actor-Critic loss and entropy regularization.",
    pages: "TRPO SUPPLEMENT · PAGES 152–161 | PPO ORIGINAL NOTES · PAGES 137–151",
    url: "./pages/trpo.html",
  },
  sac: {
    title: "Soft Actor-Critic",
    category: "SUPPLEMENT · OFF-POLICY STOCHASTIC CONTROL",
    description: "Maximum Entropy, stochastic Actor, twin Q-functions, off-policy replay and temperature adjustment.",
    pages: "PAGES 162–173",
    url: "./pages/sac.html",
  },
}

const LAB_META = {
  bellman: {
    title: "Bellman Equation Explorer",
    subtitle: "Explore the recursive structure of the state value function.",
  },
  returns: {
    title: "Return & Discount Explorer",
    subtitle: "Explore how the discount factor changes the contribution of future rewards.",
  },
  gridworld: { title: "GridWorld · Value Iteration & Policy Iteration", subtitle: "Compare Bellman backups with alternating Policy Evaluation and Improvement." },
  mctd: { title: "Monte Carlo vs Temporal Difference", subtitle: "Compare a complete sampled Return with a one-step bootstrapped TD Target." },
  "sarsa-q": { title: "SARSA vs Q-Learning", subtitle: "Change the selected next action and compare On-policy and Off-policy TD targets." },
  gae: { title: "Generalized Advantage Estimation", subtitle: "Adjust λ and inspect how weighted TD residuals form Advantage." },
  "ppo-clip": { title: "PPO-Clip Playground", subtitle: "Inspect raw and clipped surrogate terms for positive and negative Advantage." },
}

// --------------------------------------------------
// PAGE NAVIGATION
// --------------------------------------------------

const pageSections = document.querySelectorAll("[data-page-section]")
const navButtons = document.querySelectorAll(
  ".top-nav-link, .mobile-navigation button",
)
const currentMobileNavigation = document.getElementById("mobileNavigation")

function showPage(pageName, updateAddress = true) {
  if (!PAGE_NAMES[pageName]) return

  pageSections.forEach((section) => {
    section.classList.toggle(
      "active",
      section.dataset.pageSection === pageName,
    )
  })

  navButtons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName,
    )
  })

  if (updateAddress) {
    const hash = pageName === "home" ? "" : `#${pageName}`

    try {
      history.replaceState(
        null,
        "",
        `${location.pathname}${hash}`,
      )
    } catch (error) {
      console.warn("Could not update address:", error)
    }
  }

  currentMobileNavigation?.classList.remove("open")

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })

  document.title = `${PAGE_NAMES[pageName]} | RL Insight Lab`
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page)
  })
})

document.querySelectorAll("[data-open-page]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.openPage)
  })
})

// --------------------------------------------------
// INTERACTIVE STAR MAP · INLINE NODE DETAILS
// --------------------------------------------------

const starMap = document.getElementById("rlStarMap");

if (starMap) {
  const stage = starMap.querySelector(".star-map-stage");
  const starButtons = Array.from(starMap.querySelectorAll("[data-map-star]"));
  const detail = document.getElementById("rlStarDetail");
  const detailKicker = document.getElementById("rlStarDetailKicker");
  const detailTitle = document.getElementById("rlStarDetailTitle");
  const detailDescription = document.getElementById("rlStarDetailDescription");
  const detailTopics = document.getElementById("rlStarDetailTopics");
  const detailPages = document.getElementById("rlStarDetailPages");
  const detailClose = document.getElementById("rlStarDetailClose");
  const openChapterButton = document.getElementById("rlMapOpenChapter");
  let selectedStar = null;

  function closeStarDetail() {
    selectedStar = null;
    detail?.setAttribute("hidden", "");
    detail?.classList.remove("is-visible");
    starButtons.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-expanded", "false");
    });
  }

  function positionStarDetail(star) {
    if (!stage || !detail || !star) return;

    const stageRect = stage.getBoundingClientRect();
    const starRect = star.getBoundingClientRect();
    const panelWidth = detail.offsetWidth;
    const panelHeight = detail.offsetHeight;
    const centerX = starRect.left - stageRect.left + starRect.width / 2;
    const left = Math.max(12, Math.min(stage.clientWidth - panelWidth - 12, centerX - panelWidth / 2));

    let top = starRect.bottom - stageRect.top + 8;
    if (top + panelHeight > stage.clientHeight - 10) {
      top = starRect.top - stageRect.top - panelHeight - 8;
    }
    top = Math.max(12, Math.min(stage.clientHeight - panelHeight - 12, top));

    detail.style.left = left + "px";
    detail.style.top = top + "px";
  }

  function openStarDetail(star) {
    if (!detail || !stage) return;

    selectedStar = star;
    starButtons.forEach((item) => {
      const active = item === star;
      item.classList.toggle("is-selected", active);
      item.setAttribute("aria-expanded", active ? "true" : "false");
    });

    if (detailKicker) detailKicker.textContent = "KNOWLEDGE NODE";
    if (detailTitle) detailTitle.textContent = star.dataset.mapTitle || star.querySelector(".map-star-title")?.textContent || "";
    if (detailDescription) detailDescription.textContent = star.dataset.mapDescription || "";
    if (detailPages) detailPages.textContent = star.dataset.mapPages || "";
    if (detailTopics) {
      detailTopics.replaceChildren();
      (star.dataset.mapTopics || "").split("|").filter(Boolean).forEach((topic) => {
        const tag = document.createElement("span");
        tag.textContent = topic;
        detailTopics.appendChild(tag);
      });
    }
    if (openChapterButton) openChapterButton.dataset.openNotes = star.dataset.mapTarget || "foundations";

    detail.style.setProperty("--detail-accent", getComputedStyle(star).getPropertyValue("--star-color").trim() || "#e7c27f");
    detail.hidden = false;
    detail.classList.remove("is-visible");
    positionStarDetail(star);
    requestAnimationFrame(() => detail.classList.add("is-visible"));
  }

  starButtons.forEach((star) => {
    star.addEventListener("click", () => {
      if (selectedStar === star) {
        closeStarDetail();
      } else {
        openStarDetail(star);
      }
    });
  });

  detailClose?.addEventListener("click", closeStarDetail);

  stage?.addEventListener("click", (event) => {
    if (event.target.closest(".map-star") || event.target.closest(".star-inline-detail")) return;
    closeStarDetail();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && selectedStar) closeStarDetail();
  });

  window.addEventListener("resize", () => {
    if (selectedStar) positionStarDetail(selectedStar);
  });
}

// Homepage algorithm previews
document.querySelectorAll("[data-open-notes]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage("notes")

    const key = button.dataset.openNotes
    const target = document.querySelector(
      `[data-open-chapter="${key}"]`,
    )

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })

      const row = target.closest(".note-row")
      row?.classList.add("note-row-highlight")

      window.setTimeout(() => {
        row?.classList.remove("note-row-highlight")
      }, 1400)
    }
  })
})

// --------------------------------------------------
// MOBILE NAVIGATION
// --------------------------------------------------

const menuToggle = document.getElementById("menuToggle")

menuToggle?.addEventListener("click", () => {
  currentMobileNavigation?.classList.toggle("open")
})

// --------------------------------------------------
// THEME
// --------------------------------------------------

const THEME_KEY = "rl-insight-lab-theme"
const themeToggle = document.getElementById("themeToggle")

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark")

  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☾" : "◐"
    themeToggle.title =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  }
}

let savedTheme = "light"

try {
  savedTheme = localStorage.getItem(THEME_KEY) || "light"
} catch (error) {
  console.warn("Could not load theme:", error)
}

applyTheme(savedTheme)

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark")
    ? "light"
    : "dark"

  applyTheme(nextTheme)

  try {
    localStorage.setItem(THEME_KEY, nextTheme)
  } catch (error) {
    console.warn("Could not save theme:", error)
  }
})

// --------------------------------------------------
// ALGORITHM CHAPTERS
// --------------------------------------------------

const chapterTitle = document.getElementById("chapterTitle")
const chapterCategory = document.getElementById("chapterCategory")
const chapterDescription = document.getElementById("chapterDescription")
const chapterPages = document.getElementById("chapterPages")

function openChapter(chapterId) {
  const chapter = CHAPTERS[chapterId]

  if (!chapter) {
    console.warn(`Chapter "${chapterId}" is not registered.`)
    return
  }

  // Bellman now opens a complete independent article
  if (chapter.url) {
    window.location.href = chapter.url
    return
  }

  if (chapterTitle) chapterTitle.textContent = chapter.title
  if (chapterCategory) chapterCategory.textContent = chapter.category
  if (chapterDescription) {
    chapterDescription.textContent = chapter.description
  }
  if (chapterPages) chapterPages.textContent = chapter.pages

  showPage("chapter")
}

document.querySelectorAll("[data-open-chapter]").forEach((button) => {
  button.addEventListener("click", () => {
    openChapter(button.dataset.openChapter)
  })
})

// --------------------------------------------------
// LEARNING NOTES FILTER
// --------------------------------------------------

const noteRows = [...document.querySelectorAll(".note-row")]
const noteGroups = [...document.querySelectorAll(".notes-group")]
const filterButtons = document.querySelectorAll("[data-note-filter]")
const notesEmpty = document.getElementById("notesEmpty")
const notesCount = document.getElementById("notesCount")

let currentFilter = "all"
let currentSearch = ""

function filterNotes() {
  let visibleCount = 0

  noteRows.forEach((row) => {
    const category = row.dataset.category || ""
    const keywords = row.dataset.keywords || ""
    const text = `${keywords} ${row.innerText}`.toLowerCase()

    const matchesFilter =
      currentFilter === "all" || category === currentFilter

    const matchesSearch =
      !currentSearch || text.includes(currentSearch)

    const visible = matchesFilter && matchesSearch
    row.hidden = !visible

    if (visible) visibleCount++
  })

  noteGroups.forEach((group) => {
    const hasVisibleRows = [...group.querySelectorAll(".note-row")]
      .some((row) => !row.hidden)

    group.hidden = !hasVisibleRows
  })

  if (notesEmpty) {
    notesEmpty.hidden = visibleCount !== 0
  }

  if (notesCount) {
    notesCount.textContent =
      `${visibleCount} ${visibleCount === 1 ? "chapter" : "chapters"}`
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.noteFilter || "all"

    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button)
    })

    filterNotes()
  })
})

// --------------------------------------------------
// GLOBAL SEARCH
// --------------------------------------------------

const globalSearch = document.getElementById("globalSearch")

function runGlobalSearch(query) {
  currentSearch = query.trim().toLowerCase()
  currentFilter = "all"

  filterButtons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.noteFilter === "all",
    )
  })

  showPage("notes")
  filterNotes()
}

globalSearch?.addEventListener("input", (event) => {
  runGlobalSearch(event.target.value)
})

globalSearch?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const firstVisible = noteRows.find((row) => !row.hidden)
    const chapterButton =
      firstVisible?.querySelector("[data-open-chapter]")

    if (chapterButton) {
      openChapter(chapterButton.dataset.openChapter)
    }
  }

  if (event.key === "Escape") {
    globalSearch.value = ""
    currentSearch = ""
    filterNotes()
    globalSearch.blur()
  }
})

document.addEventListener("keydown", (event) => {
  const target = event.target

  const isTyping =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target?.isContentEditable

  if (event.key === "/" && !isTyping) {
    event.preventDefault()
    globalSearch?.focus()
  }
})

// --------------------------------------------------
// INTERACTIVE LAB TABS
// --------------------------------------------------

const activeLabTitle = document.getElementById("activeLabTitle")
const activeLabSubtitle = document.getElementById("activeLabSubtitle")

function selectLab(labName) {
  if (!LAB_META[labName]) return

  document.querySelectorAll("[data-lab-tab]").forEach((card) => {
    card.classList.toggle(
      "active",
      card.dataset.labTab === labName,
    )
  })

  document.querySelectorAll("[data-lab-panel]").forEach((panel) => {
    panel.classList.toggle(
      "active",
      panel.dataset.labPanel === labName,
    )
  })

  if (activeLabTitle) {
    activeLabTitle.textContent = LAB_META[labName].title
  }

  if (activeLabSubtitle) {
    activeLabSubtitle.textContent = LAB_META[labName].subtitle
  }
}

document.querySelectorAll("[data-lab-tab]").forEach((card) => {
  card.addEventListener("click", () => {
    selectLab(card.dataset.labTab)
  })
})

// --------------------------------------------------
// BELLMAN EQUATION EXPLORER
// --------------------------------------------------

const rewardSlider = document.getElementById("rewardSlider")
const gammaSlider = document.getElementById("gammaSlider")
const futureSlider = document.getElementById("futureSlider")
const resetBellman = document.getElementById("resetBellman")

function formatNumber(value, digits = 2) {
  return Number(value).toFixed(digits)
}

function updateBellman() {
  if (!rewardSlider || !gammaSlider || !futureSlider) return

  const reward = Number(rewardSlider.value)
  const gamma = Number(gammaSlider.value)
  const futureValue = Number(futureSlider.value)

  const discountedFuture = gamma * futureValue
  const currentValue = reward + discountedFuture

  const values = {
    rewardOutput: formatNumber(reward),
    gammaOutput: formatNumber(gamma),
    futureOutput: formatNumber(futureValue),
    formulaReward: formatNumber(reward),
    formulaGamma: formatNumber(gamma),
    formulaFuture: formatNumber(futureValue),
    bellmanResult: formatNumber(currentValue, 3),
    rewardContribution: formatNumber(reward, 3),
    futureContribution: formatNumber(discountedFuture, 3),
  }

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id)
    if (element) element.textContent = value
  })

  const insight = document.getElementById("bellmanInsight")
  if (!insight) return

  if (Math.abs(futureValue) < 0.000001) {
    insight.textContent =
      "The next state's value is zero, so the current value equals the immediate reward."
  } else if (gamma === 0) {
    insight.textContent =
      "With γ = 0, future value is completely ignored. Only the immediate reward contributes to the current value."
  } else if (discountedFuture > 0) {
    insight.textContent =
      "The discounted future value is positive, so it increases the current state's value beyond the immediate reward."
  } else {
    insight.textContent =
      "The discounted future value is negative, so it reduces the current state's value."
  }
}

;[rewardSlider, gammaSlider, futureSlider].forEach((slider) => {
  slider?.addEventListener("input", updateBellman)
})

resetBellman?.addEventListener("click", () => {
  rewardSlider.value = "1"
  gammaSlider.value = "0.9"
  futureSlider.value = "5"
  updateBellman()
})

updateBellman()

// --------------------------------------------------
// RETURN & DISCOUNT EXPLORER
// --------------------------------------------------

const returnGammaSlider = document.getElementById("returnGammaSlider")

function updateReturn() {
  if (!returnGammaSlider) return

  const gamma = Number(returnGammaSlider.value)

  const terms = Array.from(
    { length: 5 },
    (_, index) => Math.pow(gamma, index),
  )

  const total = terms.reduce((sum, value) => sum + value, 0)

  const gammaOutput = document.getElementById("returnGammaOutput")
  const formula = document.getElementById("returnFormula")
  const result = document.getElementById("returnResult")
  const insight = document.getElementById("returnInsight")

  if (gammaOutput) {
    gammaOutput.textContent = formatNumber(gamma)
  }

  if (formula) {
    formula.textContent = terms
      .map((value) => formatNumber(value, 3))
      .join(" + ")
  }

  if (result) {
    result.textContent = formatNumber(total, 3)
  }

  if (!insight) return

  if (gamma === 0) {
    insight.textContent =
      "When γ = 0, only the first reward contributes to the return. All future rewards are ignored."
  } else if (gamma > 0.8) {
    insight.textContent =
      "A relatively large γ preserves more of the future rewards. The agent places greater weight on long-term outcomes."
  } else if (gamma < 0.3) {
    insight.textContent =
      "A small γ strongly discounts future rewards. The return is dominated by rewards received earlier."
  } else {
    insight.textContent =
      "The discount factor controls how rapidly future rewards lose their contribution to the current return."
  }
}

returnGammaSlider?.addEventListener("input", updateReturn)
updateReturn()

// --------------------------------------------------
// HASH ROUTING
// --------------------------------------------------

function loadPageFromHash() {
  const requestedPage = location.hash.replace("#", "")
  const initialPage = PAGE_NAMES[requestedPage] ? requestedPage : "home"

  showPage(initialPage, false)
}

loadPageFromHash()
window.addEventListener("hashchange", loadPageFromHash)

// --------------------------------------------------
// INITIALIZATION
// --------------------------------------------------

filterNotes()
console.log("RL Insight Lab initialized.")

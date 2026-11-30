
const THEME_KEY = "rl-insight-lab-theme"

// --------------------------------------------------
// THEME
// --------------------------------------------------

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
  console.warn("Could not read theme preference:", error)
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
    console.warn("Could not save theme preference:", error)
  }
})

// --------------------------------------------------
// ARTICLE TABLE OF CONTENTS
// --------------------------------------------------

const tocLinks = [...document.querySelectorAll(".toc-link")]

const articleSections = tocLinks
  .map((link) => {
    const id = link.getAttribute("href")?.slice(1)
    return id ? document.getElementById(id) : null
  })
  .filter(Boolean)

function setActiveToc(sectionId) {
  tocLinks.forEach((link) => {
    const targetId = link.getAttribute("href")?.slice(1)
    link.classList.toggle("active", targetId === sectionId)
  })
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => {
          return a.boundingClientRect.top - b.boundingClientRect.top
        })

      if (visibleEntries.length > 0) {
        setActiveToc(visibleEntries[0].target.id)
      }
    },
    {
      rootMargin: "-17% 0px -68% 0px",
      threshold: 0,
    },
  )

  articleSections.forEach((section) => observer.observe(section))
}

// Smooth scrolling for article navigation
tocLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href")?.slice(1)
    const target = id ? document.getElementById(id) : null

    if (!target) return

    event.preventDefault()

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

    history.replaceState(null, "", `#${id}`)
    setActiveToc(id)
  })
})

// --------------------------------------------------
// BELLMAN ONE-STEP PLAYGROUND
// V(s) = R + gamma * V(s')
// --------------------------------------------------

const rSlider = document.getElementById("rSlider")
const gSlider = document.getElementById("gSlider")
const vSlider = document.getElementById("vSlider")
const playReset = document.getElementById("playReset")

function formatNumber(value, digits = 2) {
  return Number(value).toFixed(digits)
}

function updateBellmanPlayground() {
  if (!rSlider || !gSlider || !vSlider) return

  const reward = Number(rSlider.value)
  const gamma = Number(gSlider.value)
  const nextValue = Number(vSlider.value)

  const discountedFuture = gamma * nextValue
  const currentValue = reward + discountedFuture

  const updates = {
    rOutput: formatNumber(reward),
    gOutput: formatNumber(gamma),
    vOutput: formatNumber(nextValue),

    showR: formatNumber(reward),
    showG: formatNumber(gamma),
    showV: formatNumber(nextValue),

    vResult: formatNumber(currentValue, 3),
    rContribution: formatNumber(reward, 3),
    futureContribution: formatNumber(discountedFuture, 3),
  }

  Object.entries(updates).forEach(([id, value]) => {
    const element = document.getElementById(id)
    if (element) element.textContent = value
  })

  const insight = document.getElementById("liveInsight")
  if (!insight) return

  if (gamma === 0) {
    insight.textContent =
      "When γ = 0, the future state has no contribution. The current state value equals the immediate reward."
  } else if (Math.abs(nextValue) < 0.000001) {
    insight.textContent =
      "The next state's value is zero, so the current state value is determined entirely by the immediate reward."
  } else if (discountedFuture > 0) {
    insight.textContent =
      "The discounted future value is positive and increases the current state value beyond the immediate reward."
  } else {
    insight.textContent =
      "The discounted future value is negative and reduces the current state value."
  }
}

;[rSlider, gSlider, vSlider].forEach((slider) => {
  slider?.addEventListener("input", updateBellmanPlayground)
})

playReset?.addEventListener("click", () => {
  rSlider.value = "1"
  gSlider.value = "0.9"
  vSlider.value = "5"

  updateBellmanPlayground()
})

updateBellmanPlayground()

// --------------------------------------------------
// SELF CHECK
// --------------------------------------------------

const answerButtons = document.querySelectorAll("[data-answer]")

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answerId = button.dataset.answer
    const answer = answerId
      ? document.getElementById(answerId)
      : null

    if (!answer) return

    const willOpen = answer.hidden

    answer.hidden = !willOpen
    button.innerHTML = willOpen
      ? "Hide answer <span>−</span>"
      : "Reveal answer <span>＋</span>"
  })
})

console.log("Bellman chapter initialized successfully.")

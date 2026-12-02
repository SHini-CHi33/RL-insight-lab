# RL Insight Lab

**An Interactive Reinforcement Learning Notebook & Algorithm Visualization Platform**

> From handwritten derivations to interactive understanding.

<p align="center">
  <a href="https://shini-chi33.github.io/RL-insight-lab/">
    <img src="assets/readme-homepage.png" alt="RL Insight Lab homepage preview" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://shini-chi33.github.io/RL-insight-lab/">Open the Learning Platform</a>
  ·
  <a href="https://github.com/SHini-CHi33/rl-insight-lab">GitHub Repository</a>
  ·
  <a href="https://github.com/SHini-CHi33/rl-insight-lab/pulls">Development & Discussions</a>
</p>

RL Insight Lab is a personal learning and visualization project that turns a handwritten reinforcement learning notebook into a structured, bilingual learning path with browser-based experiments. It is designed to make the **mechanics behind an algorithm observable** — not just present formulas and summaries.

## What makes it different?

- **Traceable learning structure:** concepts are organized around the page sequence of an 173-page handwritten notebook, preserving the original learning progression and mathematical reasoning.
- **Independent algorithm chapters:** major methods are presented as standalone chapters. The DQN family, for example, separates DQN, Double DQN, Dueling DQN, NoisyNet, Prioritized Experience Replay, Categorical DQN, N-step Return, and Rainbow DQN.
- **Interactive computation:** experiments expose parameters, intermediate calculations, algorithm updates, and the resulting state or objective changes.
- **Math-first visualization:** Bellman operators, value-vector transformations, policy updates, probability ratios, and network architectures are rendered as equations and diagrams.
- **Bilingual interface:** Chinese and English modes are supported, with the Chinese interface retaining standard English technical terms where appropriate.

## Interactive Lab

The Interactive Lab contains eight browser-based experiment spaces: two foundational explorers and six focused algorithm labs.

| Experiment | What can be explored |
|---|---|
| **Bellman Equation Explorer** | Adjust immediate reward, discount factor, and next-state value to inspect a Bellman backup and its immediate / discounted-future contributions. |
| **Return & Discount Explorer** | Change a reward sequence and discount factor to see how each future reward contributes to the discounted Return. |
| **GridWorld Planning** | Compare Value Iteration, Policy Iteration, and Truncated Policy Iteration. Inspect Bellman backups, state-value vectors, greedy policy changes, and the effect of the truncated evaluation sweep count. |
| **Monte Carlo vs TD(0)** | Compare full-return estimation with one-step bootstrapping; sample complete episodes, track state-action visits, switch First-Visit / Every-Visit estimation, and inspect ε-greedy policy improvement. |
| **SARSA vs Q-Learning** | Contrast on-policy and off-policy action-value updates, including the role of the next action and the maximum next-state value. |
| **DQN & Double DQN** | Inspect online action selection, target-network evaluation, and the construction of the TD target. |
| **Generalized Advantage Estimation** | Adjust discount and trace parameters to see how TD residuals contribute to the estimated advantage. |
| **PPO-Clip** | Change the probability ratio, advantage, and clipping range to observe the clipped surrogate objective, including positive- and negative-advantage cases. |

## Learning Notes

The home page currently organizes 23 learning entries across the main reinforcement learning path and supporting mathematical material.

| Area | Topics |
|---|---|
| Foundations & Value Functions | MDPs, returns, state values, action values, Bellman equations |
| Model-Based Planning | Policy evaluation and improvement, Value Iteration, Policy Iteration, Generalized Policy Iteration |
| Monte Carlo Learning | Monte Carlo prediction, control, and exploration |
| Optimization Foundations | Stochastic approximation, Robbins–Monro, GD, BGD, SGD, Mini-batch SGD |
| Temporal-Difference Learning | TD(0), SARSA, Expected SARSA, n-step SARSA, Q-Learning |
| Function Approximation | Value-function approximation and parameterized representations |
| Deep Value-Based Learning | DQN and its independent extensions |
| Policy-Based Learning | Policy Gradient, REINFORCE, Actor-Critic, continuous control |
| Policy Optimization | PPO and TRPO, with SAC presented as supplementary material |

The chapter pages are being expanded progressively. The page references are retained so readers can trace the web notes back to the handwritten source.

## DQN Family: separate chapters, not one compressed overview

The DQN section is organized as eight independent learning entries:

1. Deep Q-Network (DQN)
2. Double DQN
3. Dueling DQN
4. NoisyNet DQN
5. Prioritized Experience Replay (PER)
6. Categorical DQN
7. N-step Return for DQN
8. Rainbow DQN

Important architecture and mechanism diagrams are included where they explain the algorithm — for example, the shared feature extractor and the separate Value / Advantage streams in Dueling DQN.

## Technology

- **Core:** HTML5, CSS3, JavaScript (ES modules)
- **Mathematics:** MathJax
- **Diagrams:** SVG
- **Deployment target:** GitHub Pages
- **Internationalization:** custom Chinese / English language switching

No front-end framework or build step is required for the static site.

## Run locally

Clone the repository and start a local static server from the project root:

```bash
git clone https://github.com/SHini-CHi33/rl-insight-lab.git
cd rl-insight-lab
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

The page loads MathJax from jsDelivr, so an internet connection is required for mathematical typesetting unless the dependency is served locally.

## Project Structure

```text
.
├── index.html                 # Home, learning notes, and interactive lab
├── css/
│   ├── style.css              # Main visual system
│   ├── enhancements.css       # Chapter and lab-specific refinements
│   └── bellman.css            # Article / equation styles
├── js/
│   ├── app.js                 # Navigation and chapter registry
│   ├── i18n.js                # Chinese / English interface
│   └── lab-experiments.js     # Interactive experiment implementations
└── pages/
    ├── foundations.html
    ├── bellman.html
    ├── dynamic-programming.html
    ├── monte-carlo.html
    ├── optimization.html
    ├── td-learning.html
    ├── function-approximation.html
    ├── dqn.html
    └── ...                    # Independent DQN variants and supplements
```

## Development Roadmap

The core learning path and six primary interactive experiments are in place. The Monte Carlo lab now includes complete-episode sampling, state-action visit tracking, First-Visit / Every-Visit estimation, Exploring Starts, and ε-greedy policy improvement.

The next development cycle focuses on:

- A page-by-page fidelity audit of mathematical derivations, examples, and annotations against the handwritten notebook.
- Additional experiments for high-value derivations that are not yet directly observable in the current six labs.
- Improving documentation, screenshots, accessibility, and responsive behavior.

## Author

**Songwen Tian (田淞文)**  
Master's Student in Applied Mathematics, School of Mathematics and Statistics, Xi'an Jiaotong University

- [Personal Website](https://shini-chi33.github.io/)
- [GitHub](https://github.com/SHini-CHi33)

---

*RL Insight Lab is an independently maintained learning platform. It is not an official implementation or product of any reinforcement learning framework or robotics vendor.*

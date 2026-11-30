const LANGUAGE_KEY = "rl-insight-lab-language";

const EN_TO_ZH = {
  "RL Insight Lab | Reinforcement Learning Notebook": "RL Insight Lab | 强化学习学习笔记",
  "Explore": "探索",
  "SUPPLEMENTARY MATERIAL · NO ORIGINAL PDF PAGES": "补充材料 · 无原始 PDF 页码",
  "SUPPLEMENTARY EXTENSION · NOT IN ORIGINAL NOTES": "补充拓展 · 原始笔记未包含",
  "Original chapter groups and page references follow the handwritten notebook. SAC is a separately labeled supplementary extension, not part of the scanned notes.": "原始章节分组与页码遵循手写笔记。SAC 被单独标记为补充拓展，不属于扫描笔记原文。",
  "Read supporting notes ↗": "阅读支撑性笔记 ↗",
  "Stochastic Approximation · Robbins–Monro · Gradient Descent · BGD · SGD · Mini-batch. These tools support later function approximation; they are not classified as a standalone model-free RL algorithm.": "Stochastic Approximation、Robbins–Monro、Gradient Descent、BGD、SGD 与 Mini-batch。这些工具支撑后续 Function Approximation，不单独归类为 Model-Free RL 算法。",
  "SUPPORTING MATHEMATICS · ORIGINAL NOTEBOOK SEQUENCE": "支撑性数学工具 · 原始笔记顺序",
  "Optimization Foundations · P. 47–57": "Optimization Foundations · 第 47–57 页",
  "NO ORIGINAL PDF PAGES": "无对应原始 PDF 页码",
  "Beyond the Original Notebook": "原始笔记之外的拓展",
  "SUPPLEMENTARY EXTENSION": "补充拓展",
  "PART VII · ACTOR-CRITIC": "第七部分 · Actor–Critic",
  "PART IV · FUNCTION APPROXIMATION": "第四部分 · 函数逼近",
  "Extensions": "补充拓展",
  "Deep Value-Based": "深度价值学习",
  "Optimization": "优化基础",
  "Planning": "规划方法",
  "16 original chapters + 1 extension": "16 个原笔记章节 + 1 个补充拓展",
  "Maximum Entropy · Off-policy · Stochastic Actor": "Maximum Entropy · Off-policy · Stochastic Actor",
  "GAE · Importance Sampling · Clipped Objective": "GAE · Importance Sampling · Clipped Objective",
  "Deterministic Policy Gradient · DDPG · TD3": "Deterministic Policy Gradient · DDPG · TD3",
  "Continuous Control": "连续控制",
  "Actor · Critic · QAC · A2C · Advantage": "Actor · Critic · QAC · A2C · Advantage",
  "Actor-Critic": "Actor-Critic",
  "Policy Parameterization · REINFORCE · Baseline": "Policy Parameterization · REINFORCE · Baseline",
  "Policy Gradient": "策略梯度",
  "DQN · Double DQN · Dueling DQN · PER": "DQN · Double DQN · Dueling DQN · PER",
  "Deep Value-Based Learning": "Deep Value-Based Learning",
  "Monte Carlo · Temporal Difference · Bootstrapping": "Monte Carlo · Temporal Difference · Bootstrapping",
  "Model-Free Learning": "Model-Free Learning",
  "Expectation Equation · Optimality · Value Relationships": "Expectation Equation · Optimality · Value Relationships",
  "Value Functions & Bellman": "Value Function 与 Bellman",
  "Open a chapter from the map, or browse its original handwritten-note pages.": "可以从知识地图进入章节，也可以按原始手写笔记页码浏览。",
  "Choose a learning family": "选择一个学习家族",
  "PPO is a separate policy-optimization branch, not a continuous-control chapter.": "PPO 是独立的策略优化分支，不属于连续控制章节。",
  "GAE, Importance Sampling, Probability Ratio, Old / New Policy and PPO-Clip.": "GAE、Importance Sampling、Probability Ratio、Old / New Policy 与 PPO-Clip。",
  "Control policy updates with a clipped objective": "通过 Clipped Objective 控制策略更新",
  "PART IX · PROXIMAL POLICY OPTIMIZATION": "第九部分 · Proximal Policy Optimization",
  "Deterministic Policy Gradient, DDPG and TD3, with twin critics and target-policy smoothing.": "Deterministic Policy Gradient、DDPG 与 TD3，以及 Twin Critics 和 Target Policy Smoothing。",
  "Learn deterministic continuous actions": "学习确定性的连续动作",
  "PART VIII · CONTINUOUS CONTROL": "第八部分 · 连续控制",
  "Actor and Critic roles, QAC, A2C, Advantage and off-policy Actor-Critic.": "Actor 与 Critic 的分工、QAC、A2C、Advantage 与 Off-policy Actor-Critic。",
  "Separate Policy improvement from value evaluation": "将 Policy 改进与价值评估分开",
  "PART VII · ACTOR–CRITIC": "第七部分 · Actor–Critic",
  "Policy Function Approximation, Policy Gradient, REINFORCE and Baseline.": "Policy Function Approximation、Policy Gradient、REINFORCE 与 Baseline。",
  "PART VI · POLICY GRADIENT": "第六部分 · 策略梯度",
  "PART V · DEEP VALUE-BASED LEARNING": "第五部分 · 深度价值学习",
  "Value Approximation": "Value Approximation",
  "Linear Features": "Linear Features",
  "BGD / SGD": "BGD / SGD",
  "Optimization foundations support parameter learning; Function Approximation extends value estimation beyond tabular states.": "Optimization Foundations 为参数学习提供工具；Function Approximation 则把 Value Estimation 扩展到 Tabular State 之外。",
  "Replace tables with trainable representations": "用可训练的表示取代查表",
  "PART IV · OPTIMIZATION & FUNCTION APPROXIMATION": "第四部分 · 优化与函数逼近",
  "Monte Carlo and Temporal-Difference Learning are two distinct routes inside the same model-free family.": "Monte Carlo 与 Temporal-Difference Learning 是同一个 Model-Free 家族中的两条不同路线。",
  "Learn from sampled experience": "从采样经验中学习",
  "PART III · MODEL-FREE LEARNING": "第三部分 · 无模型学习",
  "Plan with an explicit environment model": "使用明确的环境模型进行规划",
  "PART II · MODEL-BASED PLANNING": "第二部分 · 基于模型的规划",
  "Action Value": "Action Value",
  "State Value": "State Value",
  "Basic Concepts, Markov Decision Process, Bellman Expectation and Bellman Optimality.": "基本概念、Markov Decision Process、Bellman Expectation 与 Bellman Optimality。",
  "Define the problem and measure value": "定义问题并衡量价值",
  "PART I · FOUNDATIONS & VALUE FUNCTIONS": "第一部分 · 基础概念与价值函数",
  "The material is organized by learning families — not by forcing unrelated algorithms into the same Part.": "按照算法所属的学习家族组织内容，不再把彼此无关的方法强行放进同一个 Part。",
  "New extension": "新增拓展",
  "Supporting mathematical tools": "支撑数学工具",
  "Original handwritten notes": "原始手写笔记",
  "Explore SAC ↗": "探索 SAC ↗",
  "Not included in the scanned handwritten notes · Added as a new learning chapter": "原始扫描笔记未包含此算法 · 作为新增学习章节补充",
  "Connects off-policy Actor-Critic and continuous control through maximum-entropy reinforcement learning.": "通过 Maximum-Entropy Reinforcement Learning，将 Off-policy Actor-Critic 与 Continuous Control 联系起来。",
  "Soft Actor-Critic (SAC)": "Soft Actor-Critic (SAC)",
  "BEYOND THE ORIGINAL NOTEBOOK · SUPPLEMENTARY EXTENSION": "超出原始手写笔记 · 补充拓展",
  "PPO is not grouped under DDPG / TD3 continuous-control methods": "PPO 不归入 DDPG / TD3 的 Continuous Control 分支",
  "GAE · Old / New Policy · Importance Sampling · PPO-Clip · Losses": "GAE · Old / New Policy · Importance Sampling · PPO-Clip · Losses",
  "A separate policy-optimization family: constrain policy updates with a probability ratio and clipped objective.": "这是独立的 Policy Optimization 方法：通过 Probability Ratio 与 Clipped Objective 限制策略更新幅度。",
  "Proximal Policy Optimization": "Proximal Policy Optimization",
  "POLICY OPTIMIZATION · OWN TRACK": "独立的策略优化分支",
  "Twin Critics · Delayed Policy Update · Target Policy Smoothing": "Twin Critics · Delayed Policy Update · Target Policy Smoothing",
  "Deterministic Policy Gradient · DDPG": "Deterministic Policy Gradient · DDPG",
  "Make the Actor output continuous actions, then address critic bias and unstable updates.": "让 Actor 输出连续动作，并进一步处理 Critic 的估计偏差与更新不稳定问题。",
  "Deterministic Policy & Continuous Actions": "确定性策略与连续动作",
  "CONTINUOUS CONTROL": "连续控制",
  "Actor · Critic · Advantage · A2C · On-policy / Off-policy Actor-Critic": "Actor · Critic · Advantage · A2C · On-policy / Off-policy Actor-Critic",
  "Separate the roles: Actor improves the Policy; Critic evaluates states or state-action pairs.": "明确分工：Actor 负责改进 Policy；Critic 负责评估 State 或 State–Action Pair。",
  "Actor-Critic Methods": "Actor-Critic 方法",
  "ACTOR–CRITIC": "Actor–Critic",
  "Policy Gradient · REINFORCE · Baseline · Importance Sampling": "Policy Gradient · REINFORCE · Baseline · Importance Sampling",
  "Parameterize the Policy itself and use the Policy Gradient to improve expected performance.": "直接对 Policy 参数化，并利用 Policy Gradient 提高期望表现。",
  "Optimize the Policy Directly": "直接优化 Policy",
  "POLICY GRADIENT": "策略梯度",
  "DQN · Double DQN · Dueling DQN · Noisy DQN · PER · Rainbow": "DQN · Double DQN · Dueling DQN · Noisy DQN · PER · Rainbow",
  "Represent Action Value with a neural network and stabilize learning with replay and target networks.": "使用神经网络表示 Action Value，并通过 Experience Replay 与 Target Network 稳定学习。",
  "Deep Q-Network": "Deep Q-Network",
  "DEEP VALUE-BASED LEARNING": "深度价值学习",
  "Optimization is a supporting mathematical tool, not a model-free RL algorithm family": "Optimization 是支撑后续方法的数学工具，而不是一个 Model-Free RL 算法家族",
  "Function Approximation · Linear Features · Value Estimation": "Function Approximation · Linear Features · Value Estimation",
  "Stochastic Approximation · Robbins–Monro · Gradient Descent · BGD · SGD · Mini-batch": "Stochastic Approximation · Robbins–Monro · Gradient Descent · BGD · SGD · Mini-batch",
  "Move beyond a lookup table: optimize parameters and represent value functions with features or neural networks.": "从查表走向参数化表示：通过优化参数，并使用特征或神经网络表示 Value Function。",
  "Optimization & Function Approximation": "优化与函数逼近",
  "MATHEMATICAL TOOLKIT": "数学工具",
  "Two complementary routes: complete sampled Return vs. one-step bootstrapping": "两条互补路线：完整 Episode 的采样 Return，与单步 Bootstrapping",
  "TD Target · TD Error · Bootstrapping · SARSA · Q-Learning": "TD Target · TD Error · Bootstrapping · SARSA · Q-Learning",
  "Temporal-Difference Learning": "Temporal-Difference Learning",
  "Episode Return · First-Visit · Every-Visit · Exploring Starts": "Episode Return · First-Visit · Every-Visit · Exploring Starts",
  "Estimate value directly from sampled interaction, without requiring the environment model.": "不依赖环境模型，直接利用交互采样得到的经验估计价值。",
  "Learn from Experience": "从经验中学习",
  "MODEL-FREE LEARNING": "无模型学习",
  "Model-based planning · Requires transition and reward model": "Model-based Planning · 需要状态转移与 Reward 模型",
  "Policy Evaluation · Policy Improvement · Policy Iteration · Value Iteration · GPI": "Policy Evaluation · Policy Improvement · Policy Iteration · Value Iteration · GPI",
  "Use the known MDP model to evaluate and improve a Policy through repeated backups.": "利用已知的 MDP 模型，通过反复 Backup 完成 Policy Evaluation 与 Policy Improvement。",
  "Dynamic Programming": "Dynamic Programming",
  "MODEL-BASED": "基于模型",
  "Optimal Value · Greedy Policy · Multiple Optimal Policies": "Optimal Value · Greedy Policy · 多个最优策略",
  "Bellman Optimality Equation": "Bellman Optimality Equation",
  "State Value · Action Value · Matrix Form": "State Value · Action Value · 矩阵形式",
  "Bellman Expectation Equation": "Bellman Expectation Equation",
  "How do we describe the long-term value of a State under a Policy — and how does optimality change that relation?": "如何描述给定 Policy 下 State 的长期价值？当我们进一步考虑最优性时，这种关系又会如何变化？",
  "Value Functions & Bellman Equations": "Value Function 与 Bellman Equation",
  "VALUE FUNCTION THEORY": "价值函数理论",
  "ORIGINAL NOTEBOOK · P. 1–150": "原始手写笔记 · 第 1–150 页",
  "FROM FUNDAMENTALS TO METHODS": "从基础概念到算法方法",
  "Open chapter ↗": "打开章节 ↗",
  "Agent · Environment · State · Action · Reward · Return · MDP": "Agent · Environment · State · Action · Reward · Return · MDP",
  "Basic Concepts": "基本概念",
  "START HERE · P. 1–10": "从这里开始 · 第 1–10 页",
  "Start with the decision-making problem, then follow how value estimation, learning from experience and policy optimization develop into modern methods.": "从序贯决策问题出发，沿着价值估计、经验学习与策略优化，理解现代强化学习方法如何逐步发展。",
  "A map of reinforcement learning": "强化学习知识地图",
  "THE STRUCTURE BEHIND THE ALGORITHMS": "算法背后的知识结构",
  "MATHEMATICAL FOUNDATIONS": "数学基础",
  "VALUE FUNCTIONS": "价值函数",
  "PDF · Pages 11–24": "PDF · 第 11–24 页",
  "Foundations & Value Functions": "基础知识与 Value Function",
  "Explore the recursive structure of the state value function.": "探索 State Value Function 的递归结构。",
  "Value functions · Recursive structure · Optimality": "Value Function · 递归结构 · 最优性",
  "Home": "首页",
  "Learning Notes": "学习笔记",
  "Algorithm Chapter": "算法章节",
  "Interactive Lab": "交互实验室",
  "About": "关于",
  "Main navigation": "主导航",
  "REINFORCEMENT LEARNING NOTEBOOK": "强化学习学习笔记",
  "A PERSONAL REINFORCEMENT LEARNING NOTEBOOK": "个人强化学习学习笔记",
  "A personal journey through reinforcement learning — from mathematical foundations to modern algorithms, built through handwritten derivations, independent thinking and interactive experiments.": "这是一段从数学基础走向现代算法的强化学习学习之旅：以手写推导为起点，融入独立思考，并通过交互实验理解算法。",
  "Understand the ideas.": "理解核心思想。",
  "Derive the algorithms.": "推导算法原理。",
  "Explore Learning Notes": "浏览学习笔记",
  "Enter Interactive Lab": "进入交互实验室",
  "Learn the mechanism, not just the formula.": "理解算法机制，而不只是记住公式。",
  "THE LEARNING PROCESS": "学习过程",
  "OBJECTIVE": "学习目标",
  "Maximize expected return": "最大化期望 Return",
  "OBSERVE": "观察",
  "ACT": "行动",
  "LEARN": "学习",
  "THEORY": "理论",
  "EXPERIMENT": "实验",
  "Pages of handwritten notes": "手写笔记页数",
  "Algorithm and concept chapters": "算法与概念章节",
  "Planned interactive experiments": "计划中的交互实验",
  "Connected learning journey": "连贯的学习路径",
  "A CONNECTED KNOWLEDGE SYSTEM": "连贯的知识体系",
  "Explore the learning path": "探索学习路径",
  "From the foundations of reinforcement learning to policy optimization and continuous control.": "从强化学习基础出发，逐步学习 Policy 优化与连续控制。",
  "All learning notes": "全部学习笔记",
  "Understand the problem": "理解问题",
  "Agent, Environment, MDP, Return, Value Functions and Bellman Equations.": "Agent、Environment、MDP、Return、Value Function 与 Bellman Equation。",
  "PART I · FOUNDATIONS": "第一部分 · 基础知识",
  "PART II · PLANNING & MODEL-FREE LEARNING": "第二部分 · 规划与 Model-Free Learning",
  "Learn from models and experience": "从模型与经验中学习",
  "Dynamic Programming, Monte Carlo, Temporal-Difference Learning, SARSA and Q-Learning.": "Dynamic Programming、Monte Carlo、Temporal-Difference Learning、SARSA 与 Q-Learning。",
  "PART III · DEEP REINFORCEMENT LEARNING": "第三部分 · 深度强化学习",
  "Scale value learning with neural networks": "使用神经网络扩展 Value Learning",
  "Function Approximation, DQN and its architectural and replay-based improvements.": "Function Approximation、DQN，以及基于网络结构和经验回放的改进方法。",
  "PART IV · POLICY OPTIMIZATION": "第四部分 · Policy 优化",
  "Optimize the policy directly": "直接优化 Policy",
  "Policy Gradient, REINFORCE, Baseline, Actor-Critic and Advantage Estimation.": "Policy Gradient、REINFORCE、Baseline、Actor-Critic 与 Advantage Estimation。",
  "PART V · CONTINUOUS CONTROL": "第五部分 · 连续控制",
  "Move from discrete actions to continuous control": "从离散动作走向连续控制",
  "Deterministic Policy Gradient, DDPG, TD3 and Proximal Policy Optimization.": "Deterministic Policy Gradient、DDPG、TD3 与 Proximal Policy Optimization。",
  "ALGORITHMS, ONE BY ONE": "逐一理解算法",
  "A closer look at the methods": "算法纵览",
  "Each algorithm has its own chapter, derivation, personal insights and connection to experiments.": "每种算法都有独立章节，包含数学推导、个人思考，以及与交互实验的联系。",
  "Browse chapters": "浏览章节",
  "FOUNDATIONS": "基础知识",
  "PLANNING": "规划方法",
  "MODEL-FREE": "Model-Free",
  "DEEP RL": "深度强化学习",
  "POLICY": "Policy 优化",
  "Don't just read the algorithm.": "不只是阅读算法。",
  "Make it work.": "动手运行它。",
  "The Interactive Lab is a separate space for running algorithms, changing parameters and observing how learning mechanisms evolve.": "Interactive Lab 是独立的实验空间。你可以调整参数、逐步运行算法，并观察学习机制如何变化。",
  "Explore Interactive Lab": "进入 Interactive Lab",
  "LEARN BY EXPERIMENTING": "通过实验学习",
  "A SHARED ENVIRONMENT FOR COMPARING ALGORITHMS": "用于比较算法的实验环境",
  "PERSONAL DERIVATIONS & REFLECTIONS": "个人推导与思考",
  "Learning through questions": "在问题中学习",
  "Why does TD not need to wait for the whole episode?": "为什么 TD 不必等待完整 Episode 结束？",
  "Monte Carlo estimates value from sampled returns, while TD learning uses the immediate reward and the estimated value of the next state.": "Monte Carlo 通过采样得到的 Return 估计价值；TD 则使用即时 Reward 与下一状态的估计价值进行更新。",
  "My understanding · Sampling vs Bootstrapping": "我的理解 · Sampling 与 Bootstrapping",
  "GAE: how do different time horizons contribute to Advantage?": "GAE：不同时间跨度如何影响 Advantage？",
  "Combine multi-step advantage estimates with different weights. The parameter λ controls how much longer-horizon information contributes.": "GAE 将多个时间跨度的 Advantage Estimate 按不同权重组合。参数 λ 控制更长时间跨度的信息对估计结果的影响。",
  "My derivation · Generalized Advantage Estimation": "我的推导 · Generalized Advantage Estimation",
  "Personal questions and derivations are embedded in their corresponding algorithm chapters, rather than separated from the learning process.": "个人问题与数学推导会放在对应的算法章节中，让思考过程与知识学习保持连贯。",
  "One algorithm at a time. Mathematical derivations, algorithm mechanisms, personal insights and connections to implementation.": "一次深入理解一个算法：从数学推导、算法机制，到个人思考与代码实现。",
  "All Topics": "全部主题",
  "Foundations": "基础知识",
  "Model-Free": "Model-Free",
  "Deep RL": "深度强化学习",
  "Policy & Control": "Policy 与 Control",
  "12 core sections": "12 个核心部分",
  "Reinforcement Learning Foundations": "强化学习基础",
  "Read": "阅读",
  "Markov Decision Process": "Markov Decision Process",
  "Monte Carlo Methods": "Monte Carlo 方法",
  "Optimization Foundations": "优化基础",
  "Function Approximation": "Function Approximation",
  "Deep Reinforcement Learning": "深度强化学习",
  "Policy Optimization": "Policy 优化",
  "Policy Gradient & REINFORCE": "Policy Gradient 与 REINFORCE",
  "Continuous Control & PPO": "连续控制与 PPO",
  "No matching chapter found. Try another keyword.": "没有找到匹配章节，请尝试其他关键词。",
  "Chapter organization is based on the original handwritten notebook. The page ranges refer to the scanned PDF pages.": "章节结构以原始手写笔记为依据，页码对应扫描版 PDF。",
  "← Back to Learning Notes": "← 返回学习笔记",
  "Chapter title": "章节标题",
  "Chapter description": "章节简介",
  "SOURCE PAGES": "原始笔记页码",
  "CHAPTER DEVELOPMENT": "章节编写进度",
  "This chapter is being developed.": "本章节正在整理中。",
  "The full article will follow the original derivations in the handwritten notes, with mathematical explanations, algorithm mechanisms, personal insights and connections to the Interactive Lab.": "完整文章将遵循手写笔记中的推导顺序，补充数学解释、算法机制、个人思考，以及与 Interactive Lab 的联系。",
  "Motivation & Core Idea": "学习动机与核心思想",
  "Mathematical Derivation": "数学推导",
  "Algorithm Mechanism": "算法机制",
  "My Understanding": "我的理解",
  "Interactive Experiment": "交互实验",
  "Implementation Connection": "与代码实现的联系",
  "Explore Interactive Lab ↗": "进入 Interactive Lab ↗",
  "EXPERIMENT · OBSERVE · UNDERSTAND": "实验 · 观察 · 理解",
  "Turn mathematical ideas into experiments. Modify parameters, execute algorithms step by step, and observe how learning mechanisms work.": "把数学思想转化为可操作的实验。调整参数、逐步运行算法，并观察学习机制如何发挥作用。",
  "INDEPENDENT EXPERIMENT SPACE": "独立实验空间",
  "THEORY → SIMULATION → INSIGHT": "理论 → 仿真 → 理解",
  "Bellman Explorer": "Bellman 探索器",
  "Bellman Equation Explorer": "Bellman Equation 探索器",
  "State Value · Reward · Discount Factor": "State Value · Reward · Discount Factor",
  "Return & Discount Explorer": "Return 与 Discount 探索器",
  "Discounted Return · Future Rewards · γ": "Discounted Return · Future Rewards · γ",
  "GridWorld Playground": "GridWorld 实验场",
  "Value Iteration · Policy Iteration": "Value Iteration · Policy Iteration",
  "Sampling · Bootstrapping · TD Error": "Sampling · Bootstrapping · TD Error",
  "SARSA vs Q-Learning": "SARSA vs Q-Learning",
  "On-policy · Off-policy · Exploration": "On-policy · Off-policy · Exploration",
  "DQN Mechanism Explorer": "DQN 机制探索器",
  "GAE Explorer": "GAE 探索器",
  "TD Residuals · λ · Advantage Estimation": "TD Residuals · λ · Advantage Estimation",
  "PPO Clip Playground": "PPO Clip 实验场",
  "Probability Ratio · Clipping · Surrogate Objective": "Probability Ratio · Clipping · Surrogate Objective",
  "AVAILABLE": "可体验",
  "IN DEVELOPMENT": "开发中",
  "LIVE EXPERIMENT": "实时实验",
  "LIVE CALCULATION": "实时计算",
  "ADJUST PARAMETERS": "调整参数",
  "Immediate Reward (R)": "即时 Reward (R)",
  "Discount Factor (γ)": "折扣因子 (γ)",
  "Future Value V(s′)": "未来 Value V(s′)",
  "↺ Reset parameters": "↺ 重置参数",
  "BELLMAN BACKUP": "Bellman Backup",
  "CURRENT STATE VALUE": "当前 State Value",
  "Immediate Reward": "即时 Reward",
  "Discounted Future Value": "折扣后的未来 Value",
  "✳ OBSERVATION": "✳ 观察结果",
  "The current value combines the immediate reward with the discounted value of the next state.": "当前 State Value 由即时 Reward 与下一状态的折扣 Value 构成。",
  "REWARD SEQUENCE": "Reward 序列",
  "Five consecutive unit rewards": "连续五个单位 Reward",
  "DISCOUNTED RETURN": "折扣 Return",
  "FINITE-HORIZON RETURN": "有限时域 Return",
  "A larger discount factor gives more weight to rewards received further in the future.": "折扣因子越大，未来 Reward 对当前 Return 的贡献越大。",
  "When γ = 0, future value is completely ignored. Only the immediate reward contributes to the current value.": "当 γ = 0 时，未来 Value 被完全忽略，当前 Value 只由即时 Reward 决定。",
  "The discounted future value is positive, so it increases the current state's value beyond the immediate reward.": "折扣后的未来 Value 为正，因此当前 State Value 会高于即时 Reward。",
  "The discounted future value is negative, so it reduces the current state's value.": "折扣后的未来 Value 为负，因此当前 State Value 会降低。",
  "The next state's value is zero, so the current value equals the immediate reward.": "下一状态的 Value 为 0，因此当前 Value 等于即时 Reward。",
  "When γ = 0, only the first reward contributes to the return. All future rewards are ignored.": "当 γ = 0 时，只有第一个 Reward 会计入 Return，之后的 Reward 都被忽略。",
  "A relatively large γ preserves more of the future rewards. The agent places greater weight on long-term outcomes.": "较大的 γ 会保留更多未来 Reward 的贡献，使 Agent 更重视长期结果。",
  "A small γ strongly discounts future rewards. The return is dominated by rewards received earlier.": "较小的 γ 会大幅折扣未来 Reward，因此 Return 更受近期 Reward 主导。",
  "The discount factor controls how rapidly future rewards lose their contribution to the current return.": "Discount Factor 决定未来 Reward 对当前 Return 的贡献随时间衰减的速度。",
  "ABOUT THIS PROJECT": "关于本项目",
  "Built from questions": "从问题出发",
  "A personal knowledge project about understanding reinforcement learning from first principles.": "这是一个从第一性原理出发理解强化学习的个人知识项目。",
  "THE SOURCE": "笔记来源",
  "From handwritten notes to an interactive knowledge system.": "从手写笔记到交互式知识体系。",
  "This website grows from a personal collection of handwritten reinforcement learning notes. It preserves mathematical derivations, questions, examples and personal interpretations, then connects them to algorithm implementations and interactive experiments.": "本网站源于个人整理的强化学习手写笔记，保留其中的数学推导、问题、示例与个人理解，并将其与算法实现和交互实验联系起来。",
  "THE APPROACH": "学习方法",
  "01 / Derive": "01 / 推导",
  "Understand where equations and update rules come from.": "理解公式与更新规则的来源。",
  "02 / Connect": "02 / 联系",
  "Understand how algorithms are related and why new methods are introduced.": "理解不同算法之间的联系，以及新方法出现的原因。",
  "03 / Experiment": "03 / 实验",
  "Change parameters, run algorithms and observe their behavior.": "调整参数、运行算法并观察其行为。",
  "04 / Reflect": "04 / 反思",
  "Preserve personal questions and the reasoning behind each insight.": "保留个人问题，以及每个理解背后的推理过程。",
  "Built for understanding.": "为理解而构建。",
  "ABOUT THE AUTHOR": "作者简介",
  "Master’s Student in Applied Mathematics": "应用数学硕士研究生",
  "School of Mathematics and Statistics, Xi’an Jiaotong University": "西安交通大学数学与统计学院",
  "Research Interests": "研究兴趣",
  "Personal Homepage": "个人主页",
  "School Website": "学院官网",
  "ON THIS PAGE": "本页目录",
  "01. Motivation": "01. 学习动机",
  "02. Return vs Value": "02. Return 与 Value",
  "03. Derivation": "03. 数学推导",
  "04. Core Meaning": "04. 核心含义",
  "05. Bootstrapping": "05. Bootstrapping",
  "06. Matrix Form": "06. 矩阵形式",
  "07. Action Value": "07. Action Value",
  "08. My Understanding": "08. 我的理解",
  "09. Interactive Lab ↗": "09. 交互实验室 ↗",
  "10. Self Check": "10. 自测",
  "Handwritten Notes": "手写笔记",
  "✎ PERSONAL DERIVATION": "✎ 个人推导",
  "Why do we need the Bellman Equation?": "为什么需要 Bellman Equation？",
  "THE CENTRAL QUESTION": "核心问题",
  "How can the value of the current state be expressed through the value of its next states?": "如何通过下一状态的 Value 表达当前 State 的 Value？",
  "A SAMPLE TRAJECTORY": "一条采样轨迹",
  "STATE VALUE FUNCTION": "State Value Function",
  "Deriving the Bellman Expectation Equation": "推导 Bellman Expectation Equation",
  "Step 1. Split the Return": "Step 1. 拆分 Return",
  "Step 1. 拆分 Return": "Step 1. 拆分 Return",
  "Step 2. Expand the expected immediate reward": "Step 2. 展开即时 Reward 的期望",
  "Step 3. Expand the expected future Return": "Step 3. 展开未来 Return 的期望",
  "Step 4. Combine the two parts": "Step 4. 合并两部分",
  "Why can value functions be updated recursively?": "为什么 Value Function 可以递归更新？",
  "Bootstrapping": "Bootstrapping",
  "Bellman Equation in Matrix Form": "Bellman Equation 的矩阵形式",
  "MATRIX-VECTOR FORM": "矩阵向量形式",
  "6.3 Closed-form Solution": "6.3 闭式解",
  "6.4 Iterative Solution": "6.4 迭代求解",
  "Contraction Mapping": "压缩映射",
  "From State Value to Action Value": "从 State Value 到 Action Value",
  "Explore the Bellman Equation": "探索 Bellman Equation",
  "One-step Bellman Backup": "单步 Bellman Backup",
  "Current State Value": "当前 State Value",
  "Next State Value V(s')": "下一状态 Value V(s')",
  "BELLMAN EXPECTATION · ONE-STEP EXAMPLE": "Bellman Expectation · 单步示例",
  "✳ WHAT DOES THIS MEAN?": "✳ 这意味着什么？",
  "The current value combines immediate reward with the discounted future value.": "当前 Value 由即时 Reward 与折扣后的未来 Value 构成。",
  "Explore the full Interactive Lab": "进入完整的 Interactive Lab",
  "Continue experimenting with the independent RL laboratory.": "继续在独立的强化学习实验室中进行实验。",
  "Open Interactive Lab ↗": "打开 Interactive Lab ↗",
  "Self Check": "自测",
  "Reveal answer": "显示答案",
  "Hide answer": "隐藏答案",
  "Coming next": "下一章",
  "This chapter is organized from personal handwritten notes. The original page sequence and personal questions are preserved as the source of this article.": "本章依据个人手写笔记整理，保留原始页码顺序与笔记中的问题。",
  "Switch to light mode": "切换到浅色模式",
  "Switch to dark mode": "切换到深色模式",
  "Toggle theme": "切换主题",
  "Toggle navigation": "切换导航",
  "Search concepts...": "搜索概念...",
  "Home | RL Insight Lab": "首页 | RL Insight Lab",
  "Learning Notes | RL Insight Lab": "学习笔记 | RL Insight Lab",
  "Algorithm Chapter | RL Insight Lab": "算法章节 | RL Insight Lab",
  "Interactive Lab | RL Insight Lab": "交互实验室 | RL Insight Lab",
  "About | RL Insight Lab": "关于 | RL Insight Lab"
};

const ZH_TO_EN = new Map(
  Object.entries(EN_TO_ZH).map(([english, chinese]) => [chinese, english])
);

let currentLanguage = "en";
let isTranslating = false;
let languageDialog;
let languageButton;

// Keep the source text for each node so repeated language switches stay lossless.
const originalTextByNode = new WeakMap();
const renderedTextByNode = new WeakMap();
let originalDocumentTitle = document.title;
let renderedDocumentTitle = document.title;
function normalizeText(value) {
  return value.replace(/\s+/g, " ").trim();
}

function translateValue(value, language) {
  const key = normalizeText(value);
  if (!key) return null;

  if (language === "zh") {
    if (Object.prototype.hasOwnProperty.call(EN_TO_ZH, key)) {
      return EN_TO_ZH[key];
    }
    const chapterCount = key.match(/^(\d+) chapters?$/i);
    if (chapterCount) return "共 " + chapterCount[1] + " 个章节";
  } else {
    if (ZH_TO_EN.has(key)) return ZH_TO_EN.get(key);
    const chapterCount = key.match(/^共 (\d+) 个章节$/);
    if (chapterCount) {
      const number = Number(chapterCount[1]);
      return number + (number === 1 ? " chapter" : " chapters");
    }
  }

  return null;
}

function translateTextNode(node, language) {
  const parent = node.parentElement;
  if (!parent || parent.closest("script, style, pre, code, math, mjx-container")) return;

  const current = node.nodeValue;
  const lastRendered = renderedTextByNode.get(node);
  let original = originalTextByNode.get(node);

  // If another script changed this node, use the new content as its source text.
  if (original === undefined || current !== lastRendered) {
    original = current;
    originalTextByNode.set(node, original);
  }

  const translated = translateValue(original, language);
  const content = translated === null ? original : translated;
  const leading = (original.match(/^\s*/) || [""])[0];
  const trailing = (original.match(/\s*$/) || [""])[0];
  const nextValue = leading + content + trailing;

  if (current !== nextValue) {
    node.nodeValue = nextValue;
  }
  renderedTextByNode.set(node, nextValue);
}
function translateBody(language) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  isTranslating = true;
  while ((node = walker.nextNode())) {
    translateTextNode(node, language);
  }

  document.querySelectorAll("[placeholder], [title], [aria-label]").forEach((element) => {
    ["placeholder", "title", "aria-label"].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (!value) return;
      const translated = translateValue(value, language);
      if (translated !== null) element.setAttribute(attribute, translated);
    });
  });

  isTranslating = false;
}

function translateDocumentTitle(language) {
  const current = document.title;

  // app.js may update the title when navigating between pages.
  if (current !== renderedDocumentTitle) {
    originalDocumentTitle = current;
  }

  const translated = translateValue(originalDocumentTitle, language);
  const nextTitle = translated === null ? originalDocumentTitle : translated;

  if (current !== nextTitle) {
    document.title = nextTitle;
  }
  renderedDocumentTitle = nextTitle;
}
function updateLanguageButton(language) {
  if (!languageButton) return;
  languageButton.textContent = language === "zh" ? "EN" : "中文";
  languageButton.setAttribute("aria-label", language === "zh" ? "Switch language" : "切换语言");
  languageButton.title = language === "zh" ? "Switch language" : "切换语言";
}

function applyLanguage(language) {
  currentLanguage = language === "zh" ? "zh" : "en";
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  translateBody(currentLanguage);
  translateDocumentTitle(currentLanguage);
  updateLanguageButton(currentLanguage);
}

function buildLanguageDialog() {
  languageDialog = document.createElement("div");
  languageDialog.className = "language-overlay";
  languageDialog.innerHTML =
    '<section class="language-dialog" role="dialog" aria-modal="true" aria-labelledby="languageDialogTitle">' +
      '<div class="language-dialog-kicker">RL INSIGHT LAB · LANGUAGE</div>' +
      '<h2 id="languageDialogTitle">Choose your language / 选择你的语言</h2>' +
      '<p class="language-dialog-description">Your choice will be remembered. You can switch languages from the header at any time.<br>系统会记住你的选择，你也可以随时通过顶部导航切换语言。</p>' +
      '<div class="language-options">' +
        '<button type="button" class="language-option" data-language-choice="zh"><span class="language-option-code">中文</span><strong>简体中文</strong><small>使用中文浏览学习界面</small><span class="language-option-arrow">↗</span></button>' +
        '<button type="button" class="language-option" data-language-choice="en"><span class="language-option-code">EN</span><strong>English</strong><small>Explore the learning platform in English</small><span class="language-option-arrow">↗</span></button>' +
      '</div>' +
      '<button type="button" class="language-dialog-close" data-language-close hidden>Continue with current language</button>' +
    '</section>';

  document.body.appendChild(languageDialog);

  languageDialog.querySelectorAll("[data-language-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.languageChoice;
      try {
        localStorage.setItem(LANGUAGE_KEY, language);
      } catch (error) {
        console.warn("Could not save language preference:", error);
      }
      applyLanguage(language);
      languageDialog.classList.remove("is-open");
      languageDialog.dataset.required = "false";
    });
  });

  languageDialog.querySelector("[data-language-close]").addEventListener("click", () => {
    languageDialog.classList.remove("is-open");
  });

  languageDialog.addEventListener("click", (event) => {
    if (event.target === languageDialog && languageDialog.dataset.required !== "true") {
      languageDialog.classList.remove("is-open");
    }
  });
}

function openLanguageDialog(required) {
  languageDialog.dataset.required = required ? "true" : "false";
  const closeButton = languageDialog.querySelector("[data-language-close]");
  closeButton.hidden = required;
  closeButton.textContent = currentLanguage === "zh" ? "关闭" : "Close";
  languageDialog.classList.add("is-open");
}

function addLanguageControl() {
  const headerActions = document.querySelector(".header-actions");
  if (!headerActions) return;

  languageButton = document.createElement("button");
  languageButton.type = "button";
  languageButton.className = "language-button";
  languageButton.addEventListener("click", () => openLanguageDialog(false));

  const themeButton = headerActions.querySelector(".theme-button");
  if (themeButton) headerActions.insertBefore(languageButton, themeButton);
  else headerActions.appendChild(languageButton);
}

function arrangeInteractiveLab() {
  const list = document.querySelector(".lab-experiment-list");
  const workspace = document.querySelector(".lab-workspace");
  if (!list || !workspace || list.parentElement?.classList.contains("lab-explorer-layout")) return;

  const layout = document.createElement("div");
  layout.className = "lab-explorer-layout";
  list.parentElement.insertBefore(layout, list);
  layout.appendChild(list);
  layout.appendChild(workspace);

  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Interactive experiments");

  list.querySelectorAll("[data-lab-tab]").forEach((tab) => {
    const key = tab.dataset.labTab;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "lab-panel-" + key);
    tab.setAttribute("aria-pressed", tab.classList.contains("active") ? "true" : "false");
    const panel = document.querySelector('[data-lab-panel="' + key + '"]');
    if (panel) {
      panel.id = "lab-panel-" + key;
      panel.setAttribute("role", "tabpanel");
    }
    tab.addEventListener("click", () => {
      window.setTimeout(() => {
        list.querySelectorAll("[data-lab-tab]").forEach((item) => {
          item.setAttribute("aria-pressed", item.classList.contains("active") ? "true" : "false");
        });
      }, 0);
    });
  });

  list.querySelectorAll(".lab-coming").forEach((item) => {
    item.setAttribute("aria-disabled", "true");
  });
}

function initializeLanguage() {
  buildLanguageDialog();
  addLanguageControl();
  arrangeInteractiveLab();

  let savedLanguage = null;
  try {
    savedLanguage = localStorage.getItem(LANGUAGE_KEY);
  } catch (error) {
    console.warn("Could not read language preference:", error);
  }

  if (savedLanguage === "zh" || savedLanguage === "en") {
    applyLanguage(savedLanguage);
  } else {
    currentLanguage = "en";
    updateLanguageButton(currentLanguage);
    openLanguageDialog(true);
  }

  const observer = new MutationObserver((mutations) => {
    if (isTranslating) return;
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") {
        translateTextNode(mutation.target, currentLanguage);
      } else {
        mutation.addedNodes.forEach((addedNode) => {
          if (addedNode.nodeType === Node.TEXT_NODE) {
            translateTextNode(addedNode, currentLanguage);
          } else if (addedNode.nodeType === Node.ELEMENT_NODE) {
            const walker = document.createTreeWalker(addedNode, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
              translateTextNode(node, currentLanguage);
            }
          }
        });
      }
    });
  });

  observer.observe(document.body, { childList: true, characterData: true, subtree: true });

  const titleElement = document.querySelector("title");
  if (titleElement) {
    const titleObserver = new MutationObserver(() => translateDocumentTitle(currentLanguage));
    titleObserver.observe(titleElement, { childList: true, characterData: true, subtree: true });
  }
}

initializeLanguage();

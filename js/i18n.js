const LANGUAGE_KEY = "rl-insight-lab-language";

const EN_TO_ZH = {
  ", PPO-Clip caps the gain from further increasing the probability of that action. When": "时，PPO-Clip 会限制继续提高该动作概率所能获得的目标收益。当",
  ", PPO-Clip caps the gain from reducing its probability too far.": "时，PPO-Clip 会限制过度降低该动作概率所能获得的目标收益。",
  "Positive Advantage clipped objective curve": "正 Advantage 的截断目标函数曲线",
  "Negative Advantage clipped objective curve": "负 Advantage 的截断目标函数曲线",
  "MC waits for the complete sampled suffix (": "MC 等待完整采样回报（",
  "). TD(0) bootstraps after one transition (": "）。TD(0) 在一次状态转移后就进行自举（",
  ").": "）。",
  "Online Q selects action": "Online Q 选择动作",
  ". Double DQN evaluates that action with Target Q; vanilla DQN takes the maximum Target Q directly.": "。Double DQN 使用 Target Q 评估选中的动作；Vanilla DQN 则直接取 Target Q 中的最大值。",
  "Positive Advantage ·": "正 Advantage ·",
  "Negative Advantage ·": "负 Advantage ·",
  "CLIPPED SURROGATE OBJECTIVE": "截断后的替代目标函数",
  "CONSERVATIVE UPDATE": "保守更新",
  "rₜ(θ) · Âₜ =": "rₜ(θ) · Âₜ =",
  "clip(rₜ, 1−ε, 1+ε) · Âₜ =": "clip(rₜ, 1−ε, 1+ε) · Âₜ =",
  "Value Iteration · Policy Iteration · GPI": "价值迭代 · 策略迭代 · 广义策略迭代",
  "GridWorld · Value Iteration & Policy Iteration": "GridWorld · 价值迭代与策略迭代",
  "Compare Bellman backups with Policy Evaluation and Improvement.": "比较 Bellman 备份，以及策略评估与策略改进。",
  "Compare full sampled Return with one-step Bootstrapping.": "比较完整采样回报与一步自举。",
  "Compare sampled-action and greedy-action TD targets.": "比较按实际采样动作与按贪心动作构造的 TD 目标。",
  "Separate next-action selection from target-value evaluation.": "将下一动作的选择与目标价值的评估分离。",
  "Inspect how weighted TD residuals form Advantage.": "观察加权 TD 残差如何构成 Advantage。",
  "PPO-Clip Playground": "PPO-Clip 实验场",
  "Inspect raw and clipped surrogate terms.": "观察未截断与截断后的替代目标项。",
  "ALGORITHM": "算法",
  "Step Reward": "每步奖励",
  "Reset": "重置",
  "Goal +1": "目标 +1",
  "Pit −1": "陷阱 −1",
  "Arrows = Greedy Policy": "箭头 = 贪心策略",
  "Iteration": "迭代次数",
  "Maximum ΔV": "最大价值变化量 ΔV",
  "Status": "状态",
  "Ready": "就绪",
  "Converged": "已收敛",
  "Learning": "学习中",
  "Choose an algorithm and run one update to see the Value Function and Greedy Policy change.": "选择算法并执行一次更新，观察状态价值函数与贪心策略如何变化。",
  "Policy Evaluation and Improvement agree: another greedy improvement will not change the Policy.": "策略评估与策略改进已达成一致：再次执行贪心改进也不会改变当前策略。",
  "Bellman Optimality backups have stabilized. The arrows show a Greedy Policy.": "Bellman 最优性备份已经稳定，箭头表示当前的贪心策略。",
  "The current Policy is evaluated, then improved greedily. Repeat until the Policy is stable.": "先评估当前策略，再进行贪心改进；重复这一过程，直到策略稳定。",
  "One synchronous Bellman Optimality backup has been applied to all non-terminal states.": "已对所有非终止状态同步执行一次 Bellman 最优性备份。",
  "Model assumptions: deterministic 4×4 GridWorld; walls and boundaries block movement; entering Goal gives +1, entering Pit gives −1; both are terminal; other transitions receive the configurable Step Reward.": "模型假设：确定性 4×4 GridWorld；墙体和边界会阻止移动；进入目标状态获得 +1，进入陷阱状态获得 −1，两者均为终止状态；其他转移获得可调节的每步奖励。",
  "MONTE CARLO · FULL RETURN": "MONTE CARLO · 完整回报",
  "TD(0) · ONE-STEP BOOTSTRAP": "TD(0) · 一步自举",
  "Updated V(s)": "更新后的 V(s)",
  "Both use the same incremental update. The difference is how the Target is constructed.": "两种方法都使用相同的增量更新规则，区别在于 Target 的构造方式。",
  "Controlled single-sample illustration: MC uses a three-reward sampled suffix; TD(0) uses one reward plus the current next-state estimate.": "单样本数值示例：MC 使用连续三个奖励构成采样回报；TD(0) 只使用一个奖励，并加上当前对下一状态价值的估计。",
  "Reward r": "奖励 r",
  "Learning Rate α": "学习率 α",
  "Current Q(s,a)": "当前 Q(s,a)",
  "Behavior Policy selected a′": "行为策略选出的下一动作 a′",
  "Q(s′, Up)": "Q(s′, 上)",
  "Q(s′, Right)": "Q(s′, 右)",
  "Q(s′, Down)": "Q(s′, 下)",
  "Q(s′, Left)": "Q(s′, 左)",
  "SARSA · ON-POLICY": "SARSA · 同策略",
  "Q-LEARNING · OFF-POLICY": "Q-LEARNING · 离策略",
  "Updated Q(s,a)": "更新后的 Q(s,a)",
  "Behavior action a′ =": "行为策略实际选择的动作 a′ =",
  "; greedy action =": "；贪心动作 =",
  ". SARSA follows the sampled action; Q-Learning uses maxₐ Q(s′,a).": "。SARSA 使用实际采样到的下一动作；Q-Learning 使用所有下一动作中的最大 Q 值。",
  "Online Q(a₁)": "Online Q(a₁)",
  "Online Q(a₂)": "Online Q(a₂)",
  "Target Q(a₁)": "Target Q(a₁)",
  "Target Q(a₂)": "Target Q(a₂)",
  "DQN · TARGET-NETWORK MAX": "DQN · 目标网络取最大值",
  "DOUBLE DQN · DECOUPLED": "DOUBLE DQN · 选择与评估解耦",
  "Double DQN evaluates that action with Target Q; vanilla DQN takes the maximum Target Q directly.": "Double DQN 使用 Target Q 评估该动作；Vanilla DQN 则直接取 Target Q 中的最大值。",
  "Two-action numerical illustration, not a full neural-network training loop. The target formulas are the standard DQN and Double DQN one-step targets.": "这是一个只有两个候选动作的数值示例，并非完整的神经网络训练循环。目标公式分别对应标准 DQN 与 Double DQN 的一步 TD 目标。",
  "GAE ADVANTAGE": "GAE 优势估计",
  "INTERPRETATION": "结果解释",
  "Weighted horizon": "加权时间跨度",
  "Longer horizon": "更长的时间跨度",
  "One-step TD": "一步 TD",
  "λ = 0 removes all later residuals; GAE equals δₜ.": "λ = 0 时，后续 TD 残差的权重全部为零，因此 GAE 就等于 δₜ。",
  "Each later TD residual is weighted by a power of γλ. Here γλ =": "后续每个 TD 残差都乘以 γλ 的相应幂次。当前 γλ =",
  "Finite five-residual illustration. Real rollout calculations also handle episode boundaries and bootstrap masks.": "这里只展示五项 TD 残差的有限求和。真实 Rollout 计算还需要正确处理 Episode 边界与 Bootstrap Mask。",
  "Probability Ratio": "概率比率",
  "Clip Range": "截断区间",
  "UNCLIPPED SURROGATE": "未截断的替代目标项",
  "CLIPPED SURROGATE TERM": "截断后的替代目标项",
  "CLIPPED OBJECTIVE · MAXIMIZATION FORM": "截断目标函数 · 最大化形式",
  "The objective is the minimum of the raw and clipped surrogate terms.": "PPO 的目标函数取未截断项与截断项两者中的较小值。",
  "Raw probability-ratio term.": "未截断的概率比率目标项。",
  "Positive Advantage": "正 Advantage",
  "Negative Advantage": "负 Advantage",
  "Increasing this action probability is beneficial.": "提高该动作的概率有利于目标函数。",
  "Decreasing this action probability is beneficial.": "降低该动作的概率有利于目标函数。",
  "How does clipping change the objective?": "截断机制如何改变目标函数？",
  "The same ratio produces different one-sided plateaus depending on the sign of Advantage.": "同一个概率比率会因 Advantage 的正负不同，呈现方向相反的单侧平台。",
  "Unclipped term": "未截断项",
  "Clipped objective": "截断后的目标函数",
  "Current ratio": "当前概率比率",
  "Probability ratio rₜ(θ)": "概率比率 rₜ(θ)",
  "Actor loss for minimization =": "用于最小化的 Actor Loss =",
  "Clip interval [": "截断区间 [",
  "]; clipped ratio =": " ]; 截断后的概率比率 =",
  "Positive Advantage and rₜ above 1+ε: clipping stops the objective from increasing further when this action probability is pushed too high.": "当 Advantage 为正且 rₜ 超过 1+ε 时，继续提高该动作概率不会再增加 Clipped Objective。",
  "Positive Advantage encourages a higher action probability; after rₜ passes 1+ε, the clipped objective becomes flat.": "正 Advantage 会推动提高该动作概率；当 rₜ 超过 1+ε 后，截断目标函数进入平台区，不再继续上升。",
  "Negative Advantage and rₜ below 1−ε: clipping stops the objective from increasing further when this action probability is pushed too low.": "当 Advantage 为负且 rₜ 低于 1−ε 时，继续降低该动作概率不会再抬高 Clipped Objective。",
  "Negative Advantage discourages this action; below rₜ = 1−ε, the clipped objective becomes flat.": "负 Advantage 会抑制该动作；当 rₜ 低于 1−ε 后，截断目标函数进入平台区，不再继续上升。",
  "Advantage is zero, so both surrogate terms are zero.": "Advantage 为零，因此未截断项与截断项都为零。",
  "CONSERVATIVE UPDATE · 保守更新": "保守更新 · CONSERVATIVE UPDATE",
  "PPO-Clip limits the improvement credited to an overly large probability increase when": "当",
  ", and limits the gain from an overly large probability decrease when": "，PPO-Clip 会限制过度提高动作概率所能带来的目标收益；当",
  "Important:": "重要提示：",
  "clipping limits the surrogate objective; it does not hard-project every probability ratio into the interval and does not guarantee a small KL-Divergence.": "Clip 限制的是 Surrogate Objective，而不是把每个 Probability Ratio 硬投影到区间内，也不能保证 KL-Divergence 一定很小。",
  "The shaded band is the ratio interval": "阴影区域表示概率比率区间",
  ". The dashed curve is the raw term; the solid curve is the actual minimum in the PPO objective. This is an objective-level safeguard, not a hard constraint on every ratio.": "。虚线表示未截断项；实线表示 PPO 目标函数中真正参与优化的两项最小值。这是目标函数层面的保护机制，并非对所有概率比率施加硬约束。",
  "Current policy ratio": "当前策略概率比率",
  "Clip interval": "截断区间",
  "RL Insight Lab | Reinforcement Learning Notebook": "RL Insight Lab | 强化学习学习笔记",
  "GUIDING THE LEARNING PATH": "指引学习路径",
  "POLARIS · NORTH STAR": "北极星 · 指引方向",
  "Each stage builds on the previous ideas, from defining value to optimizing modern policies.": "每个阶段都建立在前一阶段的基础上，从价值定义逐步走向现代 Policy 优化。",
  "Follow the learning sequence": "沿着学习路径逐步深入",
  "THE CURRICULUM · CHAPTERS 01–11": "课程结构 · 第 01–11 章",
  "P. 162–173": "第 162–173 页",
  "P. 152–161": "第 152–161 页",
  "P. 137–151": "第 137–151 页",
  "SAC provides a stochastic, entropy-regularized route alongside deterministic continuous-control methods such as DDPG and TD3.": "SAC 与 DDPG、TD3 同属重要的连续控制路线，但它采用随机 Actor，并将 Entropy 纳入优化目标。",
  "Where SAC fits in the algorithm map:": "SAC 在知识地图中的位置：",
  "Maximum Entropy RL": "Maximum Entropy RL",
  "CHAPTER 11": "第十一章",
  "TRUST REGION": "TRUST REGION",
  "PART X · POLICY OPTIMIZATION": "第十部分 · 策略优化",
  "PAGES 162–173 · Maximum Entropy · Soft Bellman Equation · Twin Q-functions · Stochastic Policy Optimization": "第 162–173 页 · Maximum Entropy · Soft Bellman Equation · Twin Q-functions · Stochastic Policy Optimization",
  "PAGES 152–161 · Trust Region Methods": "第 152–161 页 · Trust Region Methods",
  "Continue to SAC ↗": "继续学习 SAC ↗",
  "From constrained policy updates to maximum-entropy off-policy control.": "从受约束的策略更新，走向最大熵 Off-policy 控制。",
  "Therefore, TRPO is not merely a different gradient method; it changes the geometric constraint on Policy Update.": "因此，TRPO 的关键不只是换了一种梯度方法，而是改变了 Policy Update 的几何约束方式。",
  "Conjugate Gradient and Line Search make this update practical for large models.": "Conjugate Gradient 与 Line Search 让这种更新能够在较大模型中近似执行。",
  "Natural Gradient uses the Fisher Information Matrix to describe the local geometry of the policy distribution.": "Natural Gradient 使用 Fisher Information Matrix 描述策略分布的局部几何。",
  "TRPO turns KL-Divergence into a constraint so the update stays near the old policy.": "TRPO 把 KL-Divergence 变成约束，使更新保持在旧策略附近。",
  "Ordinary Gradient Ascent follows the objective gradient but does not directly constrain how much the policy distribution changes.": "普通 Gradient Ascent 沿着目标函数梯度更新，但没有直接约束策略分布的变化幅度。",
  "What should you really understand?": "真正应该理解的是什么？",
  "Memory route:": "记忆路线：",
  "Both methods aim to prevent a single Policy Update from being too large. TRPO explicitly constrains KL-Divergence; PPO-Clip uses a simpler clipped surrogate objective to approximate a controlled update.": "两种方法都试图避免一次 Policy Update 改变过大。TRPO 显式约束 KL-Divergence；PPO-Clip 则通过更简单的 Clipped Surrogate Objective 近似控制更新。",
  "Usually simpler to implement and tune": "通常更容易实现与调参",
  "More involved second-order computation": "更复杂的二阶计算",
  "First-order SGD / Mini-batch Updates": "一阶 SGD / Mini-batch Updates",
  "Natural Gradient · CG · Line Search": "Natural Gradient · CG · Line Search",
  "Probability Ratio Clipping as a practical surrogate": "使用 Probability Ratio Clipping 构造实用的替代目标",
  "Explicit KL Constraint": "显式 KL Constraint",
  "Clipped Surrogate Objective": "Clipped Surrogate Objective",
  "KL-Constrained Optimization": "KL-Constrained Optimization",
  "TRPO-CLIP": "PPO-CLIP",
  "ASPECT": "对比维度",
  "The relationship between TRPO and PPO": "TRPO 与 PPO 的关系",
  "Accept the updated Policy and train the Value Function.": "接受更新后的 Policy，并训练 Value Function。",
  "Use Backtracking Line Search to check the candidate update.": "使用 Backtracking Line Search 检查候选更新。",
  "Scale the Natural Gradient direction according to the KL constraint.": "按照 KL 约束缩放 Natural Gradient 更新方向。",
  "Use Fisher-vector products and Conjugate Gradient to approximate": "通过 Fisher-vector product 与 Conjugate Gradient 近似求解",
  "Construct the Probability Ratio and surrogate objective, then compute the gradient.": "构造 Probability Ratio 与 Surrogate Objective，并计算梯度。",
  "Estimate Return, Value and Advantage from samples.": "利用样本计算 Return、Value Estimate 与 Advantage。",
  "collect a batch of Trajectories from the environment.": "与环境交互并收集一批 Trajectories。",
  "Use the current Policy": "使用当前 Policy",
  "Connect the TRPO training steps": "把 TRPO 的训练流程串起来",
  "This procedure is called Backtracking Line Search. It is an important safety check in practical TRPO.": "这一步称为 Backtracking Line Search，是实际 TRPO 中重要的安全检查。",
  "Only accept an update when the candidate policy satisfies the Trust Region constraint and produces sufficient surrogate improvement.": "只有候选策略满足 Trust Region 约束，并带来足够的 Surrogate Improvement，才接受更新。",
  "Starting from a large candidate step, reduce its size if the conditions are not satisfied:": "从较大的候选步长开始，如果不满足条件，就不断缩小步长：",
  "The local second-order approximation is most reliable near the old policy. After obtaining a candidate direction, we must check the actual update against the KL constraint and verify that the surrogate objective improves.": "局部二阶近似只在旧策略附近比较可靠。得到候选更新方向后，还需要检查实际更新是否满足 KL 约束，以及 Surrogate Objective 是否确实改善。",
  "Why do we still need Line Search?": "为什么还需要 Line Search？",
  "It obtains the Natural Gradient direction through vector products and an iterative linear solver.": "而是通过向量积与迭代线性求解获得 Natural Gradient 方向。",
  "TRPO does not need to store the full": "TRPO 不需要显式存储完整的",
  "Computational key:": "计算上的关键：",
  "Scaled Search Direction": "缩放后的搜索方向",
  "Approximate": "近似求解",
  "Fisher-Vector Product": "Fisher-Vector Product",
  "Surrogate Gradient": "Surrogate Gradient",
  "without explicitly constructing the Fisher Matrix. In practice, Fisher-vector products are used to compute": "而无需显式构造 Fisher Matrix。实践中通过 Fisher-vector product 计算",
  "Conjugate Gradient (CG) approximately solves": "Conjugate Gradient (CG) 用于近似求解",
  "is expensive. TRPO instead solves the linear system:": "代价很高。TRPO 转而求解线性方程：",
  "For large neural networks, explicitly constructing and inverting": "对于大型神经网络，显式构造并求逆",
  "Why do we need Conjugate Gradient?": "为什么需要 Conjugate Gradient？",
  "This is a local second-order approximation, not an exact solution of the neural-network optimization problem.": "这是局部二阶近似下的更新方向与步长，并不意味着神经网络优化问题可以被一次精确求解。",
  "LOCAL NATURAL-GRADIENT STEP": "局部 Natural Gradient 更新",
  "This is the core form of Natural Gradient: it uses the local geometry of the policy distribution rather than only the gradient in ordinary parameter space.": "这就是 Natural Gradient 的核心形式：它利用策略分布的局部几何，而不只是普通参数空间中的梯度。",
  "The update direction is proportional to": "更新方向与以下向量成正比：",
  "is the Hessian of KL-Divergence at the old policy and can be understood as the Fisher Information Matrix.": "是 KL-Divergence 在旧策略参数处的 Hessian，也可以理解为 Fisher Information Matrix。",
  "where": "其中",
  "Second-order approximation of the average KL-Divergence:": "对平均 KL-Divergence 做二阶近似：",
  "First-order approximation of the surrogate objective:": "对 Surrogate Objective 做一阶近似：",
  "let": "处，令",
  "Near": "在",
  "From KL constraint to Natural Gradient": "从 KL 约束到 Natural Gradient",
  "The Trust Region constrains the policy distribution, not simply": "Trust Region 约束的是策略分布，而不是简单的",
  "Key understanding:": "理解重点：",
  "controls the size of the Trust Region. A stricter constraint allows less distribution shift; a looser constraint permits a larger Policy Update.": "控制 Trust Region 的大小。约束越严格，允许的分布变化越小；约束越宽松，允许的 Policy Update 越大。",
  "CONSTRAINED OPTIMIZATION": "Constrained Optimization",
  "TRPO adds a constraint to the surrogate objective, limiting the average KL-Divergence between the old and new policy distributions:": "TRPO 在 Surrogate Objective 之外增加约束，限制新旧策略分布之间的平均 KL-Divergence：",
  "Define the trust region with KL-Divergence": "使用 KL-Divergence 定义 Trust Region",
  "But maximizing this objective alone is not enough: if the new policy changes too much, old data may no longer provide a reliable evaluation.": "但只最大化该目标仍然不够：如果新策略变化过大，旧数据就可能无法提供可靠评价。",
  "the Probability Ratio equals 1. At this point, the surrogate objective has the same local policy-gradient direction as the original objective.": "时，Probability Ratio 等于 1。此时 Surrogate Objective 在旧策略处与原始 Policy Gradient 目标具有相同的局部方向。",
  "When": "当",
  "SURROGATE ADVANTAGE OBJECTIVE": "Surrogate Advantage Objective",
  "With importance sampling, we can construct a Probability Ratio:": "利用 Importance Sampling，可以构造 Probability Ratio：",
  "Use the old Policy's data to evaluate the new Policy": "利用旧 Policy 的数据评价新 Policy",
  "We want the new Policy to improve the surrogate objective without moving too far from the old Policy.": "我们希望新 Policy 改进 Surrogate Objective，同时又不能偏离旧 Policy 太远。",
  "Core question:": "核心问题：",
  "TRPO's central idea is to constrain the difference between the old and new policy distributions directly, rather than simply limiting parameter movement.": "TRPO 的核心思想是直接限制新旧 Policy 分布之间的差异，而不是简单限制参数的移动距离。",
  "The issue is that a small step in parameter space does not guarantee a small change in the policy distribution. An overly large update can cause performance to collapse.": "问题在于，参数空间中的小步并不保证策略分布只发生小幅变化。更新过大可能导致性能突然下降。",
  "In Vanilla Policy Gradient, we update parameters along the gradient of the objective:": "在 Vanilla Policy Gradient 中，我们沿着目标函数的梯度更新参数：",
  "Pages 152–161": "第 152–161 页",
  "How can we improve a Policy while controlling how far it moves from the behavior that generated the data?": "如何在改进 Policy 的同时，控制新策略偏离生成数据的旧策略的程度？",
  "What is the main difference between TRPO and PPO?": "TRPO 与 PPO 的主要区别是什么？",
  "What role does the Fisher Information Matrix play in TRPO?": "Fisher Information Matrix 在 TRPO 中承担什么作用？",
  "Why does TRPO constrain KL-Divergence rather than Euclidean parameter distance?": "为什么 TRPO 约束 KL-Divergence，而不是参数的欧氏距离？",
  "Surrogate Advantage Objective": "Surrogate Advantage Objective",
  "Policy Update": "Policy Update",
  "Why constrain a Policy update?": "为什么要约束 Policy 更新？",
  "Trust Region Methods": "Trust Region Methods",
  "PAGES 152–161": "第 152–161 页",
  "Part X · Trust Region Policy Optimization": "第十部分 · Trust Region Policy Optimization",
  "Part XI · Soft Actor-Critic": "第十一部分 · Soft Actor-Critic",
  "PAGES 162–173": "第 162–173 页",
  "CHAPTER 11 · OFF-POLICY STOCHASTIC CONTROL": "第十一章 · Off-policy Stochastic Control",
  "CHAPTER SOURCE": "章节来源",
  "ALGORITHM REFERENCES": "算法参考资料",
  "Maximum Entropy · Stochastic Policy · Twin Q-functions · Temperature · Reparameterization": "Maximum Entropy · Stochastic Policy · Twin Q-functions · Temperature · Reparameterization",
  "Off-policy Stochastic Control": "Off-policy 随机策略控制",
  "Surrogate Objective · KL Constraint · Natural Gradient · Conjugate Gradient · Backtracking Line Search": "Surrogate Objective · KL Constraint · Natural Gradient · Conjugate Gradient · Backtracking Line Search",
  "Trust Region Policy Optimization (TRPO)": "Trust Region Policy Optimization (TRPO)",
  "Trust Region Policy Optimization": "Trust Region Policy Optimization",
  "16 learning chapters": "16 个学习章节",
  "Twin Q": "Twin Q",
  "Stochastic Actor": "Stochastic Actor",
  "Maximum Entropy": "Maximum Entropy",
  "SAC combines a stochastic Actor, twin Q-functions, off-policy replay and maximum-entropy policy optimization.": "SAC 将 Stochastic Actor、Twin Q-functions、Off-policy Replay 与 Maximum-Entropy Policy Optimization 结合起来。",
  "Balance return and policy entropy": "平衡 Return 与 Policy Entropy",
  "PART X · OFF-POLICY STOCHASTIC CONTROL": "第十部分 · Off-policy 随机策略控制",
  "Line Search": "Line Search",
  "Natural Gradient": "Natural Gradient",
  "KL-Divergence": "KL-Divergence",
  "TRPO uses a KL-divergence constraint to keep the new Policy near the old Policy while improving the surrogate objective.": "TRPO 使用 KL-Divergence 约束，让新 Policy 在改进 Surrogate Objective 的同时保持接近旧 Policy。",
  "Constrain policy updates with a trust region": "用 Trust Region 约束策略更新",
  "PART X · TRUST REGION POLICY OPTIMIZATION": "第十部分 · Trust Region Policy Optimization",
  "Continuous control": "Continuous Control",
  "Policy optimization": "Policy Optimization",
  "Model-free learning": "Model-free Learning",
  "Model-based planning": "Model-based Planning",
  "On smaller screens, scroll horizontally to explore the full diagram.": "在较小屏幕上，可以横向滚动查看完整知识地图。",
  "VALUE-BASED  ·  POLICY-BASED  ·  MODEL-BASED  ·  MODEL-FREE": "VALUE-BASED  ·  POLICY-BASED  ·  MODEL-BASED  ·  MODEL-FREE",
  "OPEN TRPO ↗": "打开 TRPO ↗",
  "OPEN CHAPTER ↗": "打开章节 ↗",
  "Stochastic Actor · Twin Q": "Stochastic Actor · Twin Q",
  "Maximum Entropy · Off-policy": "Maximum Entropy · Off-policy",
  "Soft Actor-Critic": "Soft Actor-Critic",
  "STOCHASTIC CONTROL · P. 162–173": "随机策略控制 · 第 162–173 页",
  "Natural Gradient · Clipped Objective": "Natural Gradient · Clipped Objective",
  "KL Constraint · Surrogate Objective": "KL Constraint · Surrogate Objective",
  "TRPO → PPO": "TRPO → PPO",
  "TRUST-REGION POLICY UPDATE · P. 152–161": "Trust Region 策略更新 · 第 152–161 页",
  "Twin Critics · Delayed Update": "Twin Critics · Delayed Update",
  "Deterministic Actor": "Deterministic Actor",
  "DPG · DDPG · TD3": "DPG · DDPG · TD3",
  "DETERMINISTIC CONTROL · P. 128–136": "确定性控制 · 第 128–136 页",
  "QAC · A2C · Advantage": "QAC · A2C · Advantage",
  "POLICY + VALUE ESTIMATION · P. 118–127": "策略与价值估计 · 第 118–127 页",
  "REINFORCE · Objective · Baseline": "REINFORCE · Objective · Baseline",
  "DIRECT POLICY OPTIMIZATION · P. 104–117": "直接策略优化 · 第 104–117 页",
  "Better Estimation · Architecture · Replay": "更好的估计 · 网络结构 · 经验回放",
  "DQN Extensions": "DQN Extensions",
  "VALUE-BASED IMPROVEMENTS": "价值方法改进",
  "DQN · Double · Dueling · Noisy · PER · Rainbow": "DQN · Double · Dueling · Noisy · PER · Rainbow",
  "DEEP VALUE-BASED LEARNING · P. 91–103": "深度价值学习 · 第 91–103 页",
  "Tabular → Features → Parametric Functions": "Tabular → Features → Parametric Functions",
  "REPRESENTATION LEARNING · P. 82–90": "表示方法 · 第 82–90 页",
  "SUPPORTING TOOLKIT": "支撑性工具",
  "Robbins–Monro · BGD · SGD · Mini-batch": "Robbins–Monro · BGD · SGD · Mini-batch",
  "Monte Carlo · TD · SARSA · Q-Learning": "Monte Carlo · TD · SARSA · Q-Learning",
  "MODEL-FREE · P. 41–80": "无模型学习 · 第 41–80 页",
  "Policy / Value Iteration · GPI": "Policy / Value Iteration · GPI",
  "MODEL-BASED · P. 31–40": "基于模型 · 第 31–40 页",
  "State Value · Action Value · Expectation · Optimality": "State Value · Action Value · Expectation · Optimality",
  "VALUE FUNCTION THEORY · P. 11–30": "价值函数理论 · 第 11–30 页",
  "Basic Concepts · MDP": "基本概念 · MDP",
  "CONCEPTUAL RELATIONSHIPS · NOT A STRICT TIMELINE": "概念关系图 · 并非严格的时间顺序",
  "CLICK A NODE TO OPEN ITS CHAPTER": "点击节点进入对应章节",
  "Follow the connections between value learning, model-free methods, policy optimization and continuous control.": "沿着价值学习、无模型方法、策略优化与连续控制之间的联系，理解算法的发展脉络。",
  "Modern SAC · Off-policy": "现代 SAC · Off-policy",
  "OpenAI Spinning Up · Soft Actor-Critic": "OpenAI Spinning Up · Soft Actor-Critic",
  "Back to map ↗": "返回知识地图 ↗",
  "BACK TO THE KNOWLEDGE MAP": "返回知识地图",
  "The next action is re-sampled from the current Policy when constructing the Soft TD Target. The transition and Reward come from the Replay Buffer.": "构造 Soft TD Target 时，下一步动作从当前 Policy 重新采样；状态转移与 Reward 来自 Replay Buffer。",
  "Does SAC's next action come from the Replay Buffer or the current Policy?": "SAC 的下一步动作来自 Replay Buffer 还是当前 Policy？",
  "Why does the modern SAC TD Target use the minimum of two Q networks?": "现代 SAC 的 TD Target 为什么使用两个 Q 网络的最小值？",
  "Why does SAC add Entropy to its objective?": "SAC 为什么要在目标函数中加入 Entropy？",
  "Check your understanding": "检查你的理解",
  "SAC and TD3 are both important Off-policy Continuous Control methods, but their policy definitions and optimization objectives are different.": "SAC 与 TD3 都是重要的 Off-policy Continuous Control 方法，但它们的 Policy 定义与优化目标不同。",
  "SAC: uses a stochastic Actor, includes Entropy Regularization in the objective, and uses Twin Q with Off-policy Replay.": "SAC：采用随机 Actor，将 Entropy Regularization 纳入目标，并使用 Twin Q 与 Off-policy Replay。",
  "TD3: adds Twin Critics, Delayed Policy Update and Target Policy Smoothing on top of DDPG.": "TD3：在 DDPG 基础上加入 Twin Critics、Delayed Policy Update 与 Target Policy Smoothing。",
  "DDPG: deterministic Actor + one Critic, relying on additional exploration noise.": "DDPG：确定性 Actor + 单个 Critic，依靠额外探索噪声。",
  "You can compare these methods along the continuous-control route:": "可以沿着连续控制路线比较这些方法：",
  "Place SAC back into the knowledge map": "把 SAC 放回知识地图",
  "Do not reduce SAC to TD3 plus random noise. Its core objective changes: Entropy is part of the optimization objective, and the Actor itself is stochastic.": "不要把 SAC 简单理解成 TD3 加随机噪声。它的核心目标函数发生了变化：Entropy 是优化目标的一部分，Actor 本身就是随机策略。",
  "Entropy regularization; stochastic policy; off-policy replay": "Entropy Regularization；随机策略；Off-policy Replay",
  "Delayed Actor update; target policy smoothing": "延迟 Actor 更新；Target Policy Smoothing",
  "External exploration noise; target networks": "额外探索噪声；Target Networks",
  "EXPLORATION / STABILITY": "探索 / 稳定性",
  "CRITIC": "Critic",
  "ACTOR": "Actor",
  "METHOD": "方法",
  "How should SAC, DDPG and TD3 be distinguished?": "SAC、DDPG 与 TD3 应该怎样区分？",
  "TARGET NETWORK UPDATE": "Target Network 更新",
  "Put the updates together": "把更新串起来",
  "If current policy entropy is below the target, the algorithm tends to increase the entropy weight; if it is above the target, it tends to reduce that weight. Target Entropy is a design choice, not a constant read from the environment.": "如果当前 Policy 的熵低于目标熵，算法倾向于提高 Entropy 权重；如果高于目标熵，则倾向于降低权重。Target Entropy 是设计选择，不是从环境中读取的常数。",
  "Intuition:": "直观理解：",
  "Sign conventions, minimization direction and whether α or log α is optimized can differ across codebases; always check the implementation's definition.": "不同代码库对符号、最小化方向以及优化 α 还是 log α 的写法可能不同；需要结合实现检查符号。",
  "One common automatic-temperature objective (optimizing log α) is:": "一种常见的自动温度优化写法（以 log α 为优化参数）是：",
  "With fixed α, the Reward-Entropy trade-off must be chosen manually. A common practical approach specifies a Target Entropy and learns Temperature so the policy entropy approaches that target.": "固定 α 的版本需要人工选择 Reward 与 Entropy 的权衡。常见做法是指定 Target Entropy，再学习 Temperature，使策略熵接近目标值。",
  "Can α adjust exploration automatically?": "α 能否自动调节探索强度？",
  "tanh maps actions into a finite range, then the actions are scaled to the environment's actual Action Bounds. The log-probability correction after squashing must also be handled correctly.": "tanh 将动作压到有限范围，再缩放到环境实际的 Action Bounds。Squashing 后的 log-probability 修正也必须正确处理。",
  "Continuous action bounds:": "连续动作边界：",
  "In practice, the Reparameterization Trick is commonly used. First sample parameter-independent noise:": "实际训练中常用 Reparameterization Trick。首先采样与参数无关的噪声：",
  "ACTOR OBJECTIVE": "Actor 目标函数",
  "Actor: valuable actions with preserved entropy": "Actor：让动作既有价值，也保留熵",
  "The next action is sampled again from the current Policy; it is not simply taken from the old transition in the Replay Buffer.": "下一步动作从当前 Policy 重新采样，不是直接使用 Replay Buffer 中旧 transition 的动作。",
  "Fresh next action:": "重新采样下一步动作：",
  "Clipped Double Q:": "Clipped Double Q：",
  "TWIN CRITIC LOSS": "Twin Critic Loss",
  "SOFT TD TARGET": "Soft TD Target",
  "Sample a fresh next action from the current stochastic Policy:": "从当前随机 Policy 重新采样下一步动作：",
  "Critic: why Twin Q?": "Critic：为什么需要 Twin Q？",
  "Early SAC versions explicitly learned a Value Network; common modern versions can omit it and use Target Q Networks with a Soft Q Target for Critic updates.": "早期 SAC 版本显式学习 Value Network；常见的现代版本可以省去它，使用 Target Q Networks 与 Soft Q Target 更新 Critic。",
  "Version note:": "版本说明：",
  "can be fixed or automatically adjusted through an entropy constraint.": "可以固定，也可以通过熵约束自动调整。",
  "Temperature": "温度系数",
  "Replay Buffer: stores": "Replay Buffer：保存",
  "Two Target Q Networks: used to construct a more stable TD Target.": "两个 Target Q Networks：用于构造相对稳定的 TD Target。",
  "Two Critics: estimate": "两个 Critic：分别估计",
  "A stochastic Actor: outputs action-distribution parameters rather than a single deterministic action.": "随机 Actor：输出动作分布参数，而不是单一确定性动作。",
  "Modern SAC (the version used here, without an additional V-network) mainly contains:": "现代 SAC（本章采用不额外训练 V-network 的版本）主要包含：",
  "What does modern SAC learn?": "现代 SAC 同时学习什么？",
  "Different papers may place the entropy term at slightly different time indices in their Soft Q / Soft V definitions. This chapter follows the convention used by the modern SAC page in OpenAI Spinning Up.": "不同论文对 Soft Q / Soft V 的熵项放置时刻可能略有不同。本章采用 OpenAI Spinning Up 现代 SAC 页面使用的约定。",
  "Difference from the ordinary Bellman Equation:": "与普通 Bellman Equation 的区别：",
  "SOFT Q BACKUP": "Soft Q Backup",
  "The Soft Bellman Expectation Equation can be written as:": "Soft Bellman Expectation Equation 可以写成：",
  "SOFT STATE VALUE": "Soft State Value",
  "How does the Bellman Equation change?": "Bellman Equation 如何改变？",
  "Entropy is a property of the policy distribution, not an additional Reward returned by the environment.": "Entropy 是策略分布的性质，并不是环境额外返回的 Reward。",
  "is the temperature coefficient balancing Reward and Entropy.": "是平衡 Reward 与 Entropy 的温度系数。",
  "places more weight on Reward and favors exploitation of high-value actions.": "会更加重视 Reward，更倾向于利用已学到的高价值动作。",
  "places more weight on Entropy and tends to preserve more exploration.": "会更加重视 Entropy，倾向于保留更强的探索。",
  "A larger value of": "较大的",
  "Substituting the definition of Entropy, each step receives not only environmental Reward but also a term": "将 Entropy 的定义代入后，每一步不仅获得环境 Reward，还会获得一项：",
  "MAXIMUM-ENTROPY OBJECTIVE": "最大熵目标",
  "Therefore, SAC adds an entropy bonus controlled by": "因此，SAC 加入由以下系数控制的熵奖励：",
  "POLICY ENTROPY": "策略熵",
  "For a stochastic policy": "对于随机策略",
  "From Reward Maximization to Reward + Entropy": "从 Reward 最大化到 Reward + Entropy",
  "DDPG / TD3 mainly handle exploration through action noise or target-action smoothing; SAC directly incorporates a stochastic policy and Entropy Regularization into the learning objective.": "DDPG / TD3 主要通过动作噪声或目标动作平滑处理探索；SAC 则将随机策略与 Entropy Regularization 直接纳入学习目标。",
  "Core intuition:": "核心直觉：",
  "It asks not only how to obtain higher Reward, but also whether the Policy preserves enough randomness to explore other possible actions.": "它不仅关心如何获得更高 Reward，也关心 Policy 是否保留足够的随机性来探索其他可能动作。",
  "This route is direct for continuous-action control, but exploration usually requires additional noise. SAC takes a different approach: it keeps the Policy stochastic and writes policy entropy into the optimization objective.": "这条路线适合连续动作控制，但探索通常需要额外噪声。SAC 换了一种方式：让 Policy 本身保持随机性，并将策略熵写进优化目标。",
  "DETERMINISTIC POLICY": "确定性策略",
  "In DDPG / TD3, the Actor usually outputs a deterministic action:": "在 DDPG / TD3 中，Actor 通常输出确定性动作：",
  "Why do we need SAC?": "为什么需要 SAC？",
  "MAXIMUM ENTROPY RL": "最大熵强化学习",
  "NEW CHAPTER": "新增章节",
  "Why not only maximize reward, but also preserve a useful amount of policy entropy?": "为什么不仅要最大化 Reward，还要保留适当的 Policy Entropy？",
  "Explore": "探索",
  "Read supporting notes ↗": "阅读支撑性笔记 ↗",
  "Stochastic Approximation · Robbins–Monro · Gradient Descent · BGD · SGD · Mini-batch. These tools support later function approximation; they are not classified as a standalone model-free RL algorithm.": "Stochastic Approximation、Robbins–Monro、Gradient Descent、BGD、SGD 与 Mini-batch。这些工具支撑后续 Function Approximation，不单独归类为 Model-Free RL 算法。",
  "SUPPORTING MATHEMATICS · ORIGINAL NOTEBOOK SEQUENCE": "支撑性数学工具 · 原始笔记顺序",
  "Optimization Foundations · P. 47–57": "Optimization Foundations · 第 47–57 页",
  "Beyond the Original Notebook": "原始笔记之外的拓展",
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
  "Interactive experiments": "交互实验室",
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
  "MC vs TD": "Monte Carlo 与 TD 对比",
  "Monte Carlo vs Temporal Difference": "Monte Carlo 与 Temporal Difference 对比",
  "Full Return · TD Target · Bootstrapping": "完整 Return · TD Target · Bootstrapping",
  "Behavior Policy · Target Policy · TD Target": "Behavior Policy · Target Policy · TD Target",
  "Target Network · Double DQN · TD Target": "Target Network · Double DQN · TD Target",
  "Run to Convergence": "运行至收敛",
  "One Update": "执行一次更新",
  "Discount γ": "折扣因子 γ",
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
  "About | RL Insight Lab": "关于 | RL Insight Lab",
  "RL INSIGHT LAB · KNOWLEDGE CONSTELLATION": "RL INSIGHT LAB · 强化学习知识星图",
  "RL Knowledge Map": "强化学习知识地图",
  "Each star represents a key idea or algorithm family. Select one to reveal its core concepts and original-note pages.": "每颗星星代表一个核心概念或算法家族。点击星星即可查看核心内容及对应的手写笔记页码。",
  "A CONSTELLATION OF REINFORCEMENT LEARNING": "强化学习知识星图",
  "Explore the connections at your own pace. The stars are independent entry points, not a fixed route.": "按照自己的节奏探索知识之间的联系。每颗星星都是独立入口，不代表唯一的学习顺序。",
  "SELECT A STAR TO EXPLORE": "选择一颗星星，探索知识",
  "A small universe of connected ideas": "由相互联系的思想构成的知识宇宙",
  "Choose any star above to reveal a short explanation, its original-note pages and the concepts gathered in that chapter.": "点击上方任意星星，查看简要介绍、原始笔记页码及该章节涵盖的核心概念。",
  "KNOWLEDGE NODE": "知识节点",
  "Open chapter ↗": "打开章节 ↗",
  "Foundations": "基础概念",
  "Value Functions": "Value Function",
  "Deep Value Learning": "深度 Value-Based Learning",
  "DQN Extensions": "DQN 改进方法",
  "Basic Concepts & MDP": "基础概念与 MDP",
  "Value Functions & Bellman Equations": "Value Function 与 Bellman Equation",
  "Optimization Foundations": "优化基础",
  "Deep Q-Network": "Deep Q-Network",
  "Trust Region Policy Optimization": "Trust Region Policy Optimization",
  "Proximal Policy Optimization": "Proximal Policy Optimization",
  "Soft Actor-Critic": "Soft Actor-Critic",
  "Begin with the interaction between Agent and Environment, then formalize the problem through State, Action, Reward, Return and the Markov Decision Process.": "从 Agent 与 Environment 的交互出发，再通过 State、Action、Reward、Return 和 Markov Decision Process 对问题进行形式化。",
  "Understand how State Value and Action Value describe long-term return, and how Bellman Expectation and Optimality Equations express recursive value relationships.": "理解 State Value 与 Action Value 如何描述长期回报，以及 Bellman Expectation 和 Optimality Equation 如何表达 Value 的递归关系。",
  "Use a known environment model to evaluate and improve policies. Policy Iteration, Value Iteration and Generalized Policy Iteration form the core planning framework.": "利用已知的环境模型评估并改进 Policy。Policy Iteration、Value Iteration 和 Generalized Policy Iteration 构成规划方法的核心框架。",
  "Learn value estimates directly from sampled interaction. Monte Carlo learns from complete returns, while TD methods bootstrap from current estimates; SARSA and Q-Learning illustrate on-policy and off-policy updates.": "直接从采样交互中学习 Value。Monte Carlo 使用完整 Return 学习，而 TD 方法利用当前估计进行 Bootstrapping；SARSA 和 Q-Learning 展示了 On-policy 与 Off-policy 更新。",
  "The optimization toolkit connects mathematical objectives to parameter updates, from batch and stochastic gradient descent to mini-batch learning.": "优化工具将数学目标与参数更新联系起来，涵盖 Batch Gradient Descent、Stochastic Gradient Descent 和 Mini-batch Learning。",
  "Move beyond a separate table entry for every state. Feature representations and parameterized functions make value estimation possible in larger state spaces.": "不再为每个 State 单独存储表格项，而是利用 Feature Representation 和参数化函数，在更大的状态空间中估计 Value。",
  "Combine Q-learning with neural networks. Experience Replay and a Target Network stabilize learning, while later variants improve value estimation, representation and sampling.": "将 Q-Learning 与神经网络结合。Experience Replay 和 Target Network 提高训练稳定性，后续改进方法进一步优化 Value 估计、网络结构和采样方式。",
  "A family of improvements that targets overestimation, separates state value and action advantage, changes exploration, prioritizes replay or models return distributions.": "这一系列方法分别针对 Value 高估、State Value 与 Action Advantage 的分离、探索策略、优先经验回放以及 Return 分布建模进行改进。",
  "Optimize a parameterized Policy directly by following the gradient of expected return. REINFORCE provides the basic Monte Carlo estimator, and a baseline can reduce variance.": "直接沿着期望 Return 的梯度优化参数化 Policy。REINFORCE 提供基础的 Monte Carlo 估计器，而 Baseline 可以降低梯度估计的方差。",
  "Combine a Policy-learning Actor with a value-estimating Critic. The Critic supplies learning signals such as TD Error and Advantage to guide policy updates.": "将负责学习 Policy 的 Actor 与负责估计 Value 的 Critic 结合。Critic 提供 TD Error 和 Advantage 等学习信号，引导 Policy 更新。",
  "Extend policy learning to continuous action spaces. Deterministic Policy Gradient leads to DDPG and TD3, with target networks, twin critics and delayed policy updates.": "将 Policy Learning 扩展到连续动作空间。Deterministic Policy Gradient 进一步发展为 DDPG 和 TD3，并引入 Target Network、Twin Critics 和延迟 Policy 更新。",
  "Constrain each policy update with a KL-divergence trust region. The method uses a surrogate objective, natural-gradient direction, conjugate gradient and line search.": "通过 KL-Divergence Trust Region 约束每次 Policy 更新，并结合 Surrogate Objective、Natural Gradient、Conjugate Gradient 和 Line Search。",
  "Build on the conservative policy-update idea behind TRPO with a clipped surrogate objective. PPO replaces TRPO's explicit KL-constrained, second-order update with a simpler first-order clipped objective that is easier to use in practice. GAE estimates Advantage, while the probability ratio compares the current Policy with the old Policy.": "PPO 延续了 TRPO 限制 Policy Update 幅度的思想，并采用 Clipped Surrogate Objective。它用更简单的一阶 Clipped Objective，替代 TRPO 显式 KL 约束下的二阶优化过程，因此更便于工程实践。GAE 用于估计 Advantage，Probability Ratio 则比较当前 Policy 与 Old Policy。",
  "Optimize expected return together with policy entropy. A stochastic Actor, twin Q-functions, target networks and automatic temperature adjustment make SAC an off-policy maximum-entropy method.": "同时优化期望 Return 与 Policy Entropy。SAC 通过 Stochastic Actor、Twin Q-Functions、Target Networks 和自动 Temperature 调节实现 Off-policy Maximum-Entropy Learning。",
  "YOUR LEARNING ROADMAP · CHAPTERS 00–11": "学习路线 · 章节 00–11",
  "Learning Path": "学习路径",
  "Twelve connected stages, from the foundations of reinforcement learning to modern policy optimization and stochastic control.": "从强化学习基础到现代 Policy Optimization 与随机控制，共分为十二个相互衔接的阶段。",
  "FOUNDATIONS · P. 1–10": "基础概念 · P. 1–10",
  "Reinforcement Learning Foundations": "强化学习基础",
  "Define the Agent–Environment interaction and the Markov Decision Process.": "定义 Agent–Environment 交互过程与 Markov Decision Process。",
  "VALUE FUNCTIONS · P. 11–30": "Value Function · P. 11–30",
  "Measure long-term outcomes and derive the recursive value relationships.": "衡量长期回报，并推导 Value 之间的递归关系。",
  "MODEL-BASED PLANNING · P. 31–40": "基于 Model 的规划 · P. 31–40",
  "Evaluate and improve policies with a known environment model.": "利用已知的环境模型评估并改进 Policy。",
  "MODEL-FREE LEARNING · P. 41–46 · 58–80": "Model-Free Learning · P. 41–46 · 58–80",
  "Learn from Sampled Experience": "从采样经验中学习",
  "Connect Monte Carlo returns with TD bootstrapping, SARSA and Q-Learning.": "联系 Monte Carlo Return、TD Bootstrapping、SARSA 和 Q-Learning。",
  "OPTIMIZATION & REPRESENTATION · P. 47–57 · 82–90": "优化与函数表示 · P. 47–57 · 82–90",
  "Optimization & Function Approximation": "Optimization 与 Function Approximation",
  "Turn objectives into parameter updates and replace tabular values with trainable functions.": "将优化目标转化为参数更新，并用可训练函数替代 Tabular Value 表示。",
  "DEEP VALUE-BASED LEARNING · P. 91–103": "深度 Value-Based Learning · P. 91–103",
  "Use neural networks to approximate Q-values and stabilize temporal-difference learning.": "利用神经网络近似 Q-Value，并提高 Temporal-Difference Learning 的稳定性。",
  "POLICY GRADIENT · P. 104–117": "Policy Gradient · P. 104–117",
  "Optimize a parameterized Policy directly and understand why a baseline reduces variance.": "直接优化参数化 Policy，并理解 Baseline 降低方差的原因。",
  "Policy Gradient & REINFORCE": "Policy Gradient 与 REINFORCE",
  "ACTOR–CRITIC · P. 118–127": "Actor–Critic · P. 118–127",
  "Pair policy improvement with value estimation through the Actor and Critic.": "通过 Actor 和 Critic 将 Policy Improvement 与 Value Estimation 结合起来。",
  "Actor-Critic Methods": "Actor-Critic 方法",
  "CONTINUOUS CONTROL · P. 128–136": "连续控制 · P. 128–136",
  "Deterministic Policy Learning": "Deterministic Policy Learning",
  "Extend Actor-Critic ideas to continuous actions through DPG, DDPG and TD3.": "通过 DPG、DDPG 和 TD3 将 Actor-Critic 思想扩展到连续动作空间。",
  "PROXIMAL POLICY OPTIMIZATION · P. 137–151": "Proximal Policy Optimization · P. 137–151",
  "Constrain policy updates with a clipped objective and estimate Advantage using GAE.": "使用 Clipped Objective 约束 Policy Update，并通过 GAE 估计 Advantage。",
  "TRUST REGION OPTIMIZATION · P. 152–161": "Trust Region Optimization · P. 152–161",
  "Limit policy changes using a KL constraint and a natural-gradient trust-region update.": "利用 KL Constraint 和 Natural Gradient Trust Region Update 限制 Policy 变化。",
  "SOFT ACTOR-CRITIC · P. 162–173": "Soft Actor-Critic · P. 162–173",
  "Balance expected return and entropy with a stochastic Actor and twin Q-functions.": "通过 Stochastic Actor 与 Twin Q-Functions 平衡 Expected Return 和 Entropy。"
,
  "TRPO P. 152–161 · PPO P. 137–151": "TRPO 补充笔记 P. 152–161 · PPO 手写笔记 P. 137–151",
  "TRPO supplement 152–161 · PPO notes 137–151": "TRPO 补充内容 152–161 · PPO 手写笔记 137–151",
  "Policy Optimization": "策略优化",
  "Policy Optimization: TRPO → PPO": "策略优化：TRPO → PPO",
  "PART IX · POLICY OPTIMIZATION": "第九部分 · Policy Optimization",
  "From TRPO to PPO": "从 TRPO 到 PPO",
  "Generalized Advantage Estimation": "Generalized Advantage Estimation",
  "Importance Sampling & Probability Ratio": "Importance Sampling 与 Probability Ratio",
  "PPO-Clip: The clipped surrogate objective": "PPO-Clip：Clipped Surrogate Objective",
  "Actor-Critic Loss and Entropy Bonus": "Actor-Critic Loss 与 Entropy Bonus",
  "TRPO vs PPO": "TRPO 与 PPO",
  "PRACTICAL CLIPPED UPDATE": "更实用的 Clipped Policy Update",
  "RL INSIGHT LAB · CONNECTED KNOWLEDGE MAP": "RL INSIGHT LAB · 强化学习知识地图",
  "Follow the branches to see how the main ideas and algorithm families connect. Select any star to expand its notes beside the node.": "沿着分支查看核心思想与算法家族之间的联系。点击任意星星，在节点旁展开对应笔记。",
  "REINFORCEMENT LEARNING · CONCEPTUAL CONNECTIONS": "强化学习 · 概念关联",
  "From value learning to policy optimization and continuous control.": "从 Value Learning 到 Policy Optimization 与 Continuous Control。",
  "On smaller screens, scroll horizontally to explore the full map.": "在较小屏幕上，可横向滚动查看完整知识地图。",
  "EXPERIMENT CONTROLS": "实验参数",
  "Adjust the Planning Setup": "调整规划参数",
  "Choose the update rule and observe its effect on the value vector.": "选择更新规则，并观察它对价值向量的影响。",
  "Value Iteration": "价值迭代 Value Iteration",
  "Policy Iteration": "策略迭代 Policy Iteration",
  "Truncated Policy Iteration": "截断策略迭代 Truncated Policy Iteration",
  "Discount γ": "折扣因子 γ",
  "Policy-evaluation sweeps m": "策略评估步数 m",
  "One Update": "单步更新",
  "Run to Convergence": "运行至收敛",
  "Arrows = Current Greedy Policy": "箭头表示当前贪心策略",
  "INPUT VECTOR": "输入价值向量",
  "OUTPUT VECTOR": "输出价值向量",
  "VALUE ITERATION · OPTIMALITY BACKUP": "价值迭代 · Bellman 最优性备份",
  "TRUNCATED POLICY ITERATION · m-STEP EVALUATION": "截断策略迭代 · m 步策略评估",
  "POLICY ITERATION · FULL POLICY EVALUATION": "策略迭代 · 完整策略评估",
  "One synchronous application of the Bellman optimality operator updates every non-terminal state.": "对所有非终止状态同步应用一次 Bellman 最优算子。",
  "Hold πₖ fixed for exactly m policy-evaluation sweeps, then improve π greedily using the partially evaluated value vector.": "固定当前策略 πₖ，恰好执行 m 次策略评估，再利用尚未完全收敛的价值向量进行贪心策略改进。",
  "Hold the current policy fixed and repeat Tπ backups until the Bellman expectation residual is small; then improve π once.": "固定当前策略，反复执行 Tπ 备份，直到 Bellman 期望方程的残差足够小，再进行一次策略改进。",
  "Value Iteration applies the optimality operator directly. Its greedy policy is read from the action values after the update.": "Value Iteration 直接应用 Bellman 最优算子。更新完成后，根据各动作价值提取对应的贪心策略。",
  "Intermediate case: because πₖ is greedy with respect to Vₖ, m=1 matches one Value Iteration update. Larger m performs more fixed-policy evaluation and moves toward full Policy Iteration; a greedy improvement follows each truncated evaluation.": "这是两者之间的过渡形式：由于 πₖ 关于 Vₖ 是贪心策略，m=1 时与一次 Value Iteration 更新一致。m 越大，固定策略评估越充分，也越接近完整的 Policy Iteration；每次截断评估后都会进行一次贪心策略改进。",
  "Full Policy Iteration evaluates a fixed policy close to its Bellman fixed point before taking a greedy improvement. It is the long-evaluation limit of Truncated Policy Iteration.": "完整 Policy Iteration 会先将固定策略评估到接近 Bellman 不动点，再进行贪心策略改进。它可以看作 Truncated Policy Iteration 在评估步数足够大时的极限形式。",
  "Outer Iteration": "外层迭代次数",
  "Max |ΔV|": "最大价值变化量 |ΔV|",
  "Inner Bellman sweeps": "内层 Bellman 备份次数",
  "Policy Status": "策略状态",
  "Updating": "更新中",
  "INSPECT ONE STATE": "查看单个状态",
  "S1 · (1,1)": "状态 S1 · (1,1)",
  "S2 · (1,2)": "状态 S2 · (1,2)",
  "S3 · (1,3)": "状态 S3 · (1,3)",
  "S4 · (2,1)": "状态 S4 · (2,1)",
  "S5 · (2,3)": "状态 S5 · (2,3)",
  "S6 · (3,1)": "状态 S6 · (3,1)",
  "S7 · (3,3)": "状态 S7 · (3,3)",
  "S8 · (3,4)": "状态 S8 · (3,4)",
  "S9 · (4,1)": "状态 S9 · (4,1)",
  "S10 · (4,2)": "状态 S10 · (4,2)",
  "S11 · (4,3)": "状态 S11 · (4,3)",
  "S12 · (4,4)": "状态 S12 · (4,4)",
  "Policy Evaluation · converged": "策略评估 · 已收敛",
  "Policy Evaluation · truncated": "策略评估 · 截断",
  "Policy Improvement": "策略改进",
  "Bellman Optimality Backup": "Bellman 最优性备份",
  "Each action looks one step ahead and bootstraps from the input vector.": "每个动作向前观察一步，并从输入价值向量中读取下一状态的估计值进行自举。",
  "The optimality backup has stabilized: T*V ≈ V.": "Bellman 最优备份已经稳定：T*V ≈ V。",
  "Policy Evaluation converged and the greedy Policy is stable.": "策略评估已经收敛，贪心策略也已稳定。",
  "The selected truncated evaluation now leaves the Policy stable and the value residual negligible.": "当前截断评估已经使策略保持稳定，价值残差也已足够小。",
  "One PI outer step fully evaluates π, then performs one greedy improvement.": "一次 Policy Iteration 外层更新会先将 π 评估至收敛，再执行一次贪心策略改进。",
  "One TPI outer step evaluates the current π for the chosen m sweeps, then improves it.": "一次 Truncated Policy Iteration 外层更新会按指定的 m 执行策略评估，再进行策略改进。",
  "One synchronous T* backup updates all non-terminal states.": "一次同步的 T* 备份会更新所有非终止状态。",
  "Vector order: S1–S12 in row-major order, excluding WALL / terminal states. The vector shows the state-value transition produced by the current update.": "向量顺序：按行优先排列 S1–S12，排除墙体与终止状态。向量展示当前更新所产生的状态价值变化。",
  "↑ up": "↑ 上",
  "→ right": "→ 右",
  "↓ down": "↓ 下",
  "← left": "← 左",
  "WALL": "墙体",
  "GOAL": "目标",
  "PIT": "陷阱",
  "UP": "上",
  "RIGHT": "右",
  "DOWN": "下",
  "LEFT": "左",
  "Policy used during evaluation:": "评估时使用的策略动作：",
  "Greedy action:": "贪心动作：",
  "GridWorld Playground": "GridWorld 实验场",
  "Compare Bellman backups with alternating Policy Evaluation and Improvement.": "比较 Bellman 备份与交替进行的策略评估、策略改进。",
  "The two methods use different Bellman operators and different update schedules.": "两种方法使用不同的 Bellman 算子，更新安排也不同。",
  "TRUNCATED POLICY ITERATION · m-STEP EVALUATION": "截断策略迭代 · m 步策略评估",
  "Policy Evaluation": "策略评估",
  "Greedy action": "贪心动作",
  "Current Greedy Policy": "当前贪心策略",
  "Bellman Optimality Backup": "Bellman 最优性备份",
  "Policy Evaluation · converged": "策略评估 · 已收敛",
  "Policy Evaluation · truncated": "策略评估 · 截断",
  "EXPERIMENT CONTROLS": "实验参数",
  "Adjust the Planning Setup": "调整规划参数",
  "Choose the update rule and observe its effect on the value vector.": "选择更新规则，观察其对价值向量的影响。",
  "Vector order: S1–S12 in row-major order, excluding WALL / terminal states. The vector shows the state-value transition produced by the current update.": "向量顺序：按行优先排列 S1–S12，排除墙体和终止状态。向量展示当前更新产生的状态价值变化。",
  "INNER BELLMAN SWEEPS": "内层 Bellman 备份次数",
  "Wall": "墙体",
  "Choose an algorithm and run one update to inspect its value-vector transformation.": "选择一种算法并执行一次更新，观察价值向量如何发生变换。"
 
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
  // Start with English, then ask first-time visitors to choose a language.
  // Their choice is remembered and can be changed later from the header.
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
    applyLanguage("en");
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

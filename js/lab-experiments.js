// RL Insight Lab · interactive experiment controllers.
// This module extends the two original Lab experiments without changing them.

const specs = [
  {id:"gridworld", number:"03", title:"GridWorld Playground", subtitle:"Value Iteration · Policy Iteration · GPI", titleText:"GridWorld · Value Iteration & Policy Iteration", subtitleText:"Compare Bellman backups with Policy Evaluation and Improvement.", slot:0},
  {id:"mctd", number:"04", title:"MC vs TD", subtitle:"Full Return · TD Target · Bootstrapping", titleText:"Monte Carlo vs Temporal Difference", subtitleText:"Compare full sampled Return with one-step Bootstrapping.", slot:1},
  {id:"sarsa-q", number:"05", title:"SARSA vs Q-Learning", subtitle:"Behavior Policy · Target Policy · TD Target", titleText:"SARSA vs Q-Learning", subtitleText:"Compare sampled-action and greedy-action TD targets.", slot:2},
  {id:"dqn", number:"06", title:"DQN Mechanism Explorer", subtitle:"Target Network · Double DQN · TD Target", titleText:"DQN Mechanism Explorer", subtitleText:"Separate next-action selection from target-value evaluation.", slot:3},
  {id:"gae", number:"07", title:"GAE Explorer", subtitle:"TD Residuals · λ · Advantage Estimation", titleText:"Generalized Advantage Estimation", subtitleText:"Inspect how weighted TD residuals form Advantage.", slot:4},
  {id:"ppo-clip", number:"08", title:"PPO Clip Playground", subtitle:"Probability Ratio · Clipping · Surrogate Objective", titleText:"PPO-Clip Playground", subtitleText:"Inspect raw and clipped surrogate terms.", slot:5}
];

function activateLab(spec) {
  document.querySelectorAll("[data-lab-tab]").forEach((el) => {
    el.classList.toggle("active", el.dataset.labTab === spec.id);
  });
  document.querySelectorAll("[data-lab-panel]").forEach((el) => {
    el.classList.toggle("active", el.dataset.labPanel === spec.id);
  });
  const title = document.getElementById("activeLabTitle");
  const subtitle = document.getElementById("activeLabSubtitle");
  if (title) title.textContent = spec.titleText;
  if (subtitle) subtitle.textContent = spec.subtitleText;
  if (spec.id === "gridworld") typesetGridMath();
}

// Replace the six actual placeholders. DQN is slot 3, not a missing chapter.
const placeholders = Array.from(document.querySelectorAll(".lab-coming"));
specs.forEach((spec) => {
  const oldCard = placeholders[spec.slot];
  if (!oldCard) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "lab-experiment-card";
  button.dataset.labTab = spec.id;
  button.innerHTML =
    '<span class="lab-card-number">' + spec.number + '</span>' +
    '<span class="lab-card-copy"><strong>' + spec.title + '</strong><small>' + spec.subtitle + '</small></span>' +
    '<span class="lab-card-status">AVAILABLE</span><span class="lab-card-arrow">↗</span>';
  button.addEventListener("click", () => activateLab(spec));
  oldCard.replaceWith(button);
});

const panelHost = document.createElement("div");
panelHost.className = "lab-extension-panels";
const workspace = document.querySelector(".lab-workspace");
if (workspace) workspace.appendChild(panelHost);

function addPanel(id, markup) {
  const panel = document.createElement("div");
  panel.className = "lab-panel";
  panel.dataset.labPanel = id;
  panel.innerHTML = markup;
  panelHost.appendChild(panel);
}

// 03 · GridWorld: deterministic transitions, terminal Goal and Pit.
addPanel("gridworld",
  '<div class="gridworld-lab-layout">' +
    '<div class="gridworld-left-column">' +
      '<div class="gridworld-board-wrap"><div class="gridworld-board" id="gridBoard"></div><div class="gridworld-legend"><span>Goal +1</span><span>Pit −1</span><span>Wall</span><span>Arrows = Current Greedy Policy</span></div></div>' +
      '<div class="gridworld-vector-panel">' +
        '<div class="grid-operator-heading"><span class="grid-operator-kicker" id="gridOperatorKicker">VALUE ITERATION · OPTIMALITY BACKUP</span><strong id="gridOperatorEquation">\\(V_{k+1}=T^*V_k\\)</strong><p id="gridOperatorDescription">One synchronous application of the Bellman optimality operator updates every non-terminal state.</p></div>' +
        '<div class="grid-vector-transform">' +
          '<div class="grid-vector-column"><div class="grid-vector-column-head"><span>INPUT VECTOR</span><strong id="gridVectorBeforeLabel">\\(V_k\\)</strong></div><div class="grid-vector-values" id="gridVectorBefore"></div></div>' +
          '<div class="grid-vector-operator"><strong id="gridVectorOperator">\\(T^*\\)</strong><span>→</span></div>' +
          '<div class="grid-vector-column"><div class="grid-vector-column-head"><span>OUTPUT VECTOR</span><strong id="gridVectorAfterLabel">\\(V_{k+1}\\)</strong></div><div class="grid-vector-values" id="gridVectorAfter"></div></div>' +
        '</div>' +
        '<div class="grid-operator-secondary" id="gridOperatorFormula">\\(T^*V(s)=\\max_a\\{r(s,a)+\\gamma V(s^{\\prime})\\}\\)</div>' +
        '<div class="grid-policy-improve" id="gridPolicyImproveFormula" hidden>\\(\\pi_{k+1}(s)=\\arg\\max_a\\{r(s,a)+\\gamma V^{\\pi_k}(s^{\\prime})\\}\\)</div>' +
        '<div class="grid-method-relation" id="gridMethodRelation">Value Iteration applies the optimality operator directly. Its greedy policy is read from the action values after the update.</div>' +
        '<p class="grid-vector-footnote">Vector order: S1–S12 in row-major order, excluding WALL / terminal states. The vector shows the state-value transition produced by the current update.</p>' +
      '</div>' +
    '</div>' +
    '<div class="gridworld-right-column">' +
      '<div class="gridworld-control-card">' +
        '<div class="grid-control-card-heading"><span class="grid-control-eyebrow">EXPERIMENT CONTROLS</span><strong>Adjust the Planning Setup</strong><p>Choose the update rule and observe its effect on the value vector.</p></div>' +
        '<label class="grid-control-field grid-algorithm-field">ALGORITHM<select id="gridMethod"><option value="vi">Value Iteration</option><option value="tpi">Truncated Policy Iteration</option><option value="pi">Policy Iteration</option></select></label>' +
        '<div class="grid-control-ranges">' +
          '<div class="lab-method-control"><label for="gridGamma">Discount γ <output id="gridGammaOut">0.90</output></label><input id="gridGamma" type="range" min="0.50" max="0.99" step="0.01" value="0.90"></div>' +
          '<div class="lab-method-control"><label for="gridReward">Step Reward <output id="gridRewardOut">−0.04</output></label><input id="gridReward" type="range" min="-0.20" max="0" step="0.01" value="-0.04"></div>' +
        '</div>' +
        '<div class="lab-method-control grid-trunc-control" id="gridTruncControl" hidden><label for="gridTruncSweeps">Policy-evaluation sweeps m <output id="gridTruncSweepsOut">3</output></label><input id="gridTruncSweeps" type="range" min="1" max="20" step="1" value="3"></div>' +
        '<div class="lab-method-actions gridworld-control-actions"><button class="lab-action-button" id="gridStep">One Update</button><button class="lab-action-button primary" id="gridRun">Run to Convergence</button><button class="lab-action-button subtle" id="gridReset">Reset</button></div>' +
      '</div>' +
      '<div class="gridworld-readout"><div class="lab-stat-row"><span>Outer Iteration</span><strong id="gridIter">0</strong></div><div class="lab-stat-row"><span>Max |ΔV|</span><strong id="gridDelta">0.000000</strong></div><div class="lab-stat-row"><span>Inner Bellman sweeps</span><strong id="gridEvalSweeps">0</strong></div><div class="lab-stat-row"><span>Policy Status</span><strong id="gridStatus">Ready</strong></div><p id="gridExplain" class="lab-insight-text">Choose an algorithm and run one update to inspect its value-vector transformation.</p></div>' +
      '<div class="grid-focus-computation"><div class="grid-focus-heading"><label for="gridFocusState">INSPECT ONE STATE</label><select id="gridFocusState"><option value="0">S1 · (1,1)</option><option value="1">S2 · (1,2)</option><option value="2">S3 · (1,3)</option><option value="4">S4 · (2,1)</option><option value="6">S5 · (2,3)</option><option value="8">S6 · (3,1)</option><option value="10">S7 · (3,3)</option><option value="11">S8 · (3,4)</option><option value="12">S9 · (4,1)</option><option value="13">S10 · (4,2)</option><option value="14">S11 · (4,3)</option><option value="15">S12 · (4,4)</option></select></div><div id="gridStateComputation" class="grid-state-computation"></div><div id="gridActionCalculations" class="grid-action-calculations"></div></div>' +
    '</div>' +
  '</div>' +
  '<p class="lab-footnote">Model assumptions: deterministic 4×4 GridWorld; walls and boundaries block movement; entering Goal gives +1, entering Pit gives −1; both are terminal; other transitions receive the configurable Step Reward.</p>'
);// 04 · Monte Carlo full return vs TD(0) bootstrap target.
addPanel("mctd",
  '<div class="lab-method-toolbar">' +
    '<div class="lab-method-control"><label for="mcGamma">Discount γ <output id="mcGammaOut">0.90</output></label><input id="mcGamma" type="range" min="0" max="0.99" step="0.01" value="0.90"></div>' +
    '<div class="lab-method-control"><label for="mcAlpha">Learning Rate α <output id="mcAlphaOut">0.50</output></label><input id="mcAlpha" type="range" min="0.05" max="1" step="0.05" value="0.50"></div>' +
    '<div class="lab-method-control"><label for="mcValue">Current V(s) <output id="mcValueOut">0.00</output></label><input id="mcValue" type="range" min="-2" max="2" step="0.1" value="0"></div></div>' +
  '<div class="lab-method-toolbar compact">' +
    '<div class="lab-method-control"><label for="mcR1">Reward r<sub>1</sub> <output id="mcR1Out">1.00</output></label><input id="mcR1" type="range" min="-2" max="2" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="mcR2">Reward r<sub>2</sub> <output id="mcR2Out">0.50</output></label><input id="mcR2" type="range" min="-2" max="2" step="0.1" value="0.5"></div>' +
    '<div class="lab-method-control"><label for="mcR3">Reward r<sub>3</sub> <output id="mcR3Out">2.00</output></label><input id="mcR3" type="range" min="-2" max="2" step="0.1" value="2"></div>' +
    '<div class="lab-method-control"><label for="mcNext">Bootstrap V(s′) <output id="mcNextOut">0.80</output></label><input id="mcNext" type="range" min="-2" max="2" step="0.1" value="0.8"></div></div>' +
  '<div class="lab-comparison-grid"><article class="lab-compare-card"><span class="lab-compare-kicker">MONTE CARLO · FULL RETURN</span><h3 id="mcTarget">G<sub>t</sub> = 3.070</h3><p class="lab-math-inline">\\(G_t=r_1+\\gamma r_2+\\gamma^2r_3\\)</p><div class="lab-compare-result"><span>Updated V(s)</span><strong id="mcUpdated">1.535</strong></div></article>' +
  '<article class="lab-compare-card"><span class="lab-compare-kicker">TD(0) · ONE-STEP BOOTSTRAP</span><h3 id="tdTarget">Target = 1.720</h3><p class="lab-math-inline">\\(G_t^{\\mathrm{TD}}=r_t+\\gamma V(s_{t+1})\\)</p><div class="lab-compare-result"><span>Updated V(s)</span><strong id="tdUpdated">0.860</strong></div></article></div>' +
  '<div class="lab-math-inline">\\(V(s_t)\\leftarrow V(s_t)+\\alpha\\,[\\text{Target}-V(s_t)]\\)</div><div class="lab-equation-note" id="mcExplain">Both use the same incremental update. The difference is how the Target is constructed.</div>' +
  '<p class="lab-footnote">Controlled single-sample illustration: MC uses a three-reward sampled suffix; TD(0) uses one reward plus the current next-state estimate.</p><style>.mc-episode-section{margin-top:20px;padding:17px;border:1px solid #e9dfd0;border-radius:10px;background:linear-gradient(145deg,#fffdf8,#faf6ef)}.mc-episode-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:13px}.mc-episode-kicker{display:block;color:#a27d4e;font-size:8px;font-weight:850;letter-spacing:1px}.mc-episode-head h3{margin:5px 0;color:#39454b;font:600 20px Georgia,serif}.mc-episode-head p{margin:0;color:#7c7569;font-size:10px;line-height:1.7}.mc-episode-count{flex:none;padding:7px 10px;border:1px solid #e6d9c4;border-radius:20px;color:#82633e;background:#fffaf0;font-size:9px;font-weight:800}.mc-episode-controls{grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:13px}.mc-episode-actions{display:flex;align-items:flex-end;gap:7px;flex-wrap:wrap}.mc-action-button{min-height:34px;padding:7px 11px;border:1px solid #b98b58;border-radius:6px;background:#9c7445;color:#fff;font-size:10px;font-weight:800;cursor:pointer}.mc-action-button.secondary{border-color:#ded2c1;background:#fff;color:#665b4c}.mc-episode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mc-episode-card{min-width:0;padding:13px;border:1px solid #e9e1d5;border-radius:8px;background:#fff}.mc-episode-card h4{margin:0 0 9px;color:#4b5558;font-size:11px;font-weight:850}.mc-episode-table{width:100%;border-collapse:collapse;font-size:10px;font-variant-numeric:tabular-nums}.mc-episode-table th,.mc-episode-table td{padding:7px 6px;border-bottom:1px solid #eee8de;text-align:left;vertical-align:top}.mc-episode-table th{color:#8b7b64;font-size:8px;letter-spacing:.3px;font-weight:850}.mc-episode-table td{color:#5d5b55}.mc-episode-table tr:last-child td{border-bottom:0}.mc-used{color:#497052!important;font-weight:800}.mc-not-used{color:#aaa197!important}.mc-episode-note{margin-top:10px;color:#847c70;font-size:9px;line-height:1.65}.mc-policy-wrap{margin-top:12px;padding:13px;border:1px solid #e9e1d5;border-radius:8px;background:#fff}.mc-policy-wrap h4{margin:0 0 8px;color:#4b5558;font-size:11px;font-weight:850}.mc-episode-insight{margin-top:12px;padding:11px 13px;border-left:3px solid #c18c4f;border-radius:0 6px 6px 0;background:#f8f1e6;color:#655d51;font-size:10px;line-height:1.75}@media(max-width:760px){.mc-episode-grid{grid-template-columns:1fr}.mc-episode-controls{grid-template-columns:1fr 1fr}.mc-episode-head{flex-direction:column}}</style><section class="mc-episode-section" aria-label="Monte Carlo episodic sampling and policy improvement"><div class="mc-episode-head"><div><span class="mc-episode-kicker">MONTE CARLO CONTROL · COMPLETE EPISODES</span><h3>Episode Sampling &amp; Policy Improvement</h3><p>从完整轨迹计算 Return，比较 First-Visit / Every-Visit，并用 ε-greedy 将 Q 估计转化为策略</p></div><span class="mc-episode-count" id="mcEpisodeCount">0 Episodes</span></div><div class="lab-method-toolbar compact mc-episode-controls"><div class="lab-method-control"><label for="mcVisitMode">回报聚合方式 · Visit rule</label><select id="mcVisitMode"><option value="first">First-Visit MC</option><option value="every">Every-Visit MC</option></select></div><div class="lab-method-control"><label for="mcStartPair">探索起点 · Exploring Start (S₀,A₀)</label><select id="mcStartPair"><option value="S1|R">S1 · →</option><option value="S1|L">S1 · ←</option><option value="S2|R">S2 · →</option><option value="S2|L">S2 · ←</option><option value="S3|R">S3 · →</option><option value="S3|L">S3 · ←</option><option value="S4|R">S4 · →</option><option value="S4|L">S4 · ←</option></select></div><div class="lab-method-control"><label for="mcEpsilon">Exploration ε <output id="mcEpsilonOut">0.10</output></label><input id="mcEpsilon" type="range" min="0" max="0.50" step="0.01" value="0.10"></div><div class="mc-episode-actions"><button class="mc-action-button" id="mcEpisodeSample" type="button">+ Sample Episode</button><button class="mc-action-button secondary" id="mcEpisodeReset" type="button">Reset</button></div></div><div class="mc-episode-grid"><article class="mc-episode-card"><h4>最近一次完整轨迹 · Latest Episode</h4><div id="mcEpisodeSequence"><p class="mc-episode-note">先选择起始 (s,a)，然后采样一条 Episode。</p></div><p class="mc-episode-note">每一行的 reward 是该动作之后收到的 r<sub>t+1</sub>；轨迹结束后才回溯计算完整 G<sub>t</sub>。</p></article><article class="mc-episode-card"><h4>State–Action Return Samples</h4><div id="mcReturnTable"><p class="mc-episode-note">还没有采样数据。</p></div><p class="mc-episode-note">Q̂(s,a) 是被选中 Return 样本的算术平均；First-Visit 每条 Episode 对同一 pair 只计第一次，Every-Visit 计入全部访问。</p></article></div><article class="mc-policy-wrap"><h4>ε-Greedy Policy Improvement</h4><div id="mcPolicyTable"><p class="mc-episode-note">至少采样到同一 State 下的两种动作后，才可以比较并改进该 State 的策略。</p></div><p class="mc-episode-note">若有两个动作且贪心动作唯一：π(a*|s)=1−ε+ε/2，另一个动作的概率为 ε/2。改变 ε 可以直接观察探索与利用的权衡。</p></article><div class="mc-episode-insight" id="mcEpisodeInsight">Exploring Starts 允许我们指定初始 State–Action Pair。尝试对同一 State 选择两个不同动作，再观察 Q 估计与 ε-greedy policy。</div></section>'
);

// 05 · SARSA sampled next action vs Q-Learning greedy target.
addPanel("sarsa-q",
  '<div class="lab-method-toolbar">' +
    '<div class="lab-method-control"><label for="sqReward">Reward r <output id="sqRewardOut">0.20</output></label><input id="sqReward" type="range" min="-2" max="2" step="0.1" value="0.2"></div>' +
    '<div class="lab-method-control"><label for="sqGamma">Discount γ <output id="sqGammaOut">0.90</output></label><input id="sqGamma" type="range" min="0" max="0.99" step="0.01" value="0.90"></div>' +
    '<div class="lab-method-control"><label for="sqAlpha">Learning Rate α <output id="sqAlphaOut">0.50</output></label><input id="sqAlpha" type="range" min="0.05" max="1" step="0.05" value="0.50"></div></div>' +
  '<div class="lab-method-toolbar compact"><div class="lab-method-control"><label for="sqCurrent">Current Q(s,a) <output id="sqCurrentOut">0.50</output></label><input id="sqCurrent" type="range" min="-2" max="5" step="0.1" value="0.5"></div>' +
    '<label class="lab-select-control">Behavior Policy selected a′<select id="sqAction"><option value="up">Up</option><option value="right" selected>Right</option><option value="down" selected>Down</option><option value="left">Left</option></select></label></div>' +
  '<div class="lab-q-grid"><div class="lab-method-control"><label for="sqUp">Q(s′, Up) <output id="sqUpOut">1.00</output></label><input id="sqUp" type="range" min="-2" max="5" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="sqRight">Q(s′, Right) <output id="sqRightOut">2.00</output></label><input id="sqRight" type="range" min="-2" max="5" step="0.1" value="2"></div>' +
    '<div class="lab-method-control"><label for="sqDown">Q(s′, Down) <output id="sqDownOut">0.50</output></label><input id="sqDown" type="range" min="-2" max="5" step="0.1" value="0.5"></div>' +
    '<div class="lab-method-control"><label for="sqLeft">Q(s′, Left) <output id="sqLeftOut">−0.50</output></label><input id="sqLeft" type="range" min="-2" max="5" step="0.1" value="-0.5"></div></div>' +
  '<div class="lab-comparison-grid"><article class="lab-compare-card"><span class="lab-compare-kicker">SARSA · ON-POLICY</span><h3 id="sTarget">Target = 2.000</h3><p class="lab-math-inline">\\(y_t^{\\mathrm{SARSA}}=r_t+\\gamma Q(s_{t+1},a_{t+1})\\)</p><div class="lab-compare-result"><span>Updated Q(s,a)</span><strong id="sUpdate">1.250</strong></div></article>' +
  '<article class="lab-compare-card"><span class="lab-compare-kicker">Q-LEARNING · OFF-POLICY</span><h3 id="qTarget">Target = 2.000</h3><p class="lab-math-inline">\\(y_t^{\\mathrm{Q}}=r_t+\\gamma\\max_a Q(s_{t+1},a)\\)</p><div class="lab-compare-result"><span>Updated Q(s,a)</span><strong id="qUpdate">1.250</strong></div></article></div>' +
  '<div class="lab-equation-note" id="sqExplain">SARSA uses Q(s′,a′) for the action actually selected by the behavior Policy. Q-Learning uses max<sub>a</sub> Q(s′,a).</div>'
);

// 06 · DQN vs Double DQN target construction.
addPanel("dqn",
  '<div class="lab-method-toolbar">' +
    '<div class="lab-method-control"><label for="dqnReward">Reward r <output id="dqnRewardOut">1.00</output></label><input id="dqnReward" type="range" min="-2" max="2" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="dqnGamma">Discount γ <output id="dqnGammaOut">0.90</output></label><input id="dqnGamma" type="range" min="0" max="0.99" step="0.01" value="0.9"></div>' +
    '<div class="lab-method-control"><label for="dqnAlpha">Learning Rate α <output id="dqnAlphaOut">0.50</output></label><input id="dqnAlpha" type="range" min="0.05" max="1" step="0.05" value="0.5"></div></div>' +
  '<div class="lab-method-toolbar compact"><div class="lab-method-control"><label for="dqnCurrent">Current Q(s,a) <output id="dqnCurrentOut">0.50</output></label><input id="dqnCurrent" type="range" min="-2" max="5" step="0.1" value="0.5"></div></div>' +
  '<div class="lab-q-grid"><div class="lab-method-control"><label for="dqnOnline1">Online Q(a<sub>1</sub>) <output id="dqnOnline1Out">2.00</output></label><input id="dqnOnline1" type="range" min="-2" max="5" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="dqnOnline2">Online Q(a<sub>2</sub>) <output id="dqnOnline2Out">1.00</output></label><input id="dqnOnline2" type="range" min="-2" max="5" step="0.1" value="2"></div>' +
    '<div class="lab-method-control"><label for="dqnTarget1">Target Q(a<sub>1</sub>) <output id="dqnTarget1Out">3.00</output></label><input id="dqnTarget1" type="range" min="-2" max="5" step="0.1" value="3"></div>' +
    '<div class="lab-method-control"><label for="dqnTarget2">Target Q(a<sub>2</sub>) <output id="dqnTarget2Out">1.50</output></label><input id="dqnTarget2" type="range" min="-2" max="5" step="0.1" value="1.5"></div></div>' +
  '<div class="lab-comparison-grid"><article class="lab-compare-card"><span class="lab-compare-kicker">DQN · TARGET-NETWORK MAX</span><h3 id="dqnTarget">Target = 3.700</h3><p class="lab-math-inline">\\(y_t=r_t+\\gamma\\max_a Q_{\\mathrm{target}}(s_{t+1},a)\\)</p><div class="lab-compare-result"><span>Updated Q(s,a)</span><strong id="dqnUpdated">2.100</strong></div></article>' +
  '<article class="lab-compare-card"><span class="lab-compare-kicker">DOUBLE DQN · DECOUPLED</span><h3 id="doubleTarget">Target = 2.350</h3><p class="lab-math-inline">\\(y_t=r_t+\\gamma Q_{\\mathrm{target}}\\!\\left(s_{t+1},\\arg\\max_a Q_{\\mathrm{online}}(s_{t+1},a)\\right)\\)</p><div class="lab-compare-result"><span>Updated Q(s,a)</span><strong id="doubleUpdated">1.425</strong></div></article></div>' +
  '<div class="lab-equation-note" id="dqnExplain">DQN chooses and evaluates the maximum using Target Q. Double DQN chooses with Online Q, then evaluates that action with Target Q.</div>' +
  '<p class="lab-footnote">Two-action numerical illustration, not a full neural-network training loop. The target formulas are the standard DQN and Double DQN one-step targets.</p>'
);

// 07 · GAE finite TD-residual sum.
addPanel("gae",
  '<div class="lab-method-toolbar"><div class="lab-method-control"><label for="gaeGamma">Discount γ <output id="gaeGammaOut">0.99</output></label><input id="gaeGamma" type="range" min="0" max="0.99" step="0.01" value="0.99"></div>' +
    '<div class="lab-method-control"><label for="gaeLambda">GAE λ <output id="gaeLambdaOut">0.95</output></label><input id="gaeLambda" type="range" min="0" max="1" step="0.01" value="0.95"></div></div>' +
  '<div class="lab-q-grid gae-delta-grid"><div class="lab-method-control"><label for="gd0">δ<sub>t</sub> <output id="gd0Out">1.00</output></label><input id="gd0" type="range" min="-2" max="2" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="gd1">δ<sub>t+1</sub> <output id="gd1Out">0.50</output></label><input id="gd1" type="range" min="-2" max="2" step="0.1" value="0.5"></div>' +
    '<div class="lab-method-control"><label for="gd2">δ<sub>t+2</sub> <output id="gd2Out">−0.20</output></label><input id="gd2" type="range" min="-2" max="2" step="0.1" value="-0.2"></div>' +
    '<div class="lab-method-control"><label for="gd3">δ<sub>t+3</sub> <output id="gd3Out">0.30</output></label><input id="gd3" type="range" min="-2" max="2" step="0.1" value="0.3"></div>' +
    '<div class="lab-method-control"><label for="gd4">δ<sub>t+4</sub> <output id="gd4Out">0.10</output></label><input id="gd4" type="range" min="-2" max="2" step="0.1" value="0.1"></div></div>' +
  '<div class="lab-gae-visual" id="gaeTerms"></div><div class="lab-comparison-grid"><article class="lab-compare-card"><span class="lab-compare-kicker">GAE ADVANTAGE</span><h3 id="gaeResult">Â<sub>t</sub> = 1.5400</h3><p class="lab-math-inline">\\(\\hat A_t^{\\mathrm{GAE}(\\gamma,\\lambda)}=\\sum_{l=0}^{T-t-1}(\\gamma\\lambda)^l\\delta_{t+l}\\)</p></article>' +
  '<article class="lab-compare-card"><span class="lab-compare-kicker">INTERPRETATION</span><h3 id="gaeMode">Weighted horizon</h3><p id="gaeExplain">λ controls the contribution of later TD residuals.</p></article></div>' +
  '<p class="lab-footnote">Finite five-residual illustration. Real rollout calculations also handle episode boundaries and bootstrap masks.</p>'
);

// 08 · PPO clipped surrogate objective.
addPanel("ppo-clip",
  '<div class="lab-method-toolbar ppo-controls">' +
    '<div class="lab-method-control"><label for="ppoRatio"><span>Probability Ratio</span> \\(r_t(\\theta)\\) <output id="ppoRatioOut">1.35</output></label><input id="ppoRatio" type="range" min="0.5" max="2" step="0.01" value="1.35"></div>' +
    '<div class="lab-method-control"><label for="ppoAdv"><span>Advantage</span> \\(\\hat A_t\\) <output id="ppoAdvOut">1.00</output></label><input id="ppoAdv" type="range" min="-3" max="3" step="0.1" value="1"></div>' +
    '<div class="lab-method-control"><label for="ppoEps"><span>Clip Range</span> \\(\\epsilon\\) <output id="ppoEpsOut">0.20</output></label><input id="ppoEps" type="range" min="0.05" max="0.5" step="0.01" value="0.2"></div></div>' +
  '<div class="ppo-math-block"><span class="ppo-math-kicker">CLIPPED SURROGATE OBJECTIVE</span>' +
    '<div class="ppo-math-display">\\(L^{\\mathrm{CLIP}}(\\theta)=\\mathbb{E}_t\\left[\\min\\left(r_t(\\theta)\\hat A_t,\\;\\operatorname{clip}\\left(r_t(\\theta),1-\\epsilon,1+\\epsilon\\right)\\hat A_t\\right)\\right]\\)</div>' +
    '<div class="ppo-math-secondary">\\(r_t(\\theta)=\\dfrac{\\pi_\\theta(a_t\\mid s_t)}{\\pi_{\\theta_{\\mathrm{old}}}(a_t\\mid s_t)}\\)</div></div>' +
  '<div class="ppo-chart-intro"><strong>How does clipping change the objective?</strong><p>The same ratio produces different one-sided plateaus depending on the sign of Advantage.</p></div>' +
  '<div class="ppo-chart-grid">' +
    '<article class="ppo-chart-card is-selected" id="ppoPositiveCard"><div class="ppo-chart-heading"><strong><span>Positive Advantage ·</span> \\(\\hat A_t>0\\)</strong><small>Increasing this action probability is beneficial.</small></div><div id="ppoPositiveChart" class="ppo-chart-host"></div></article>' +
    '<article class="ppo-chart-card" id="ppoNegativeCard"><div class="ppo-chart-heading"><strong><span>Negative Advantage ·</span> \\(\\hat A_t<0\\)</strong><small>Decreasing this action probability is beneficial.</small></div><div id="ppoNegativeChart" class="ppo-chart-host"></div></article>' +
  '</div>' +
  '<div class="ppo-curve-legend"><span><i class="ppo-legend-raw"></i>Unclipped term</span><span><i class="ppo-legend-objective"></i>Clipped objective \\(\\min(\\text{raw},\\text{clipped})\\)</span><span><i class="ppo-legend-cursor"></i>Current ratio</span></div>' +
  '<div class="lab-comparison-grid ppo-result-grid"><article class="lab-compare-card"><span class="lab-compare-kicker">UNCLIPPED SURROGATE</span><h3 id="ppoRaw">\\(r_t\\hat A_t\\) = 1.350</h3><p>Raw probability-ratio term.</p></article>' +
    '<article class="lab-compare-card"><span class="lab-compare-kicker">CLIPPED SURROGATE TERM</span><h3 id="ppoClipped">1.200</h3><p id="ppoRange">Clip interval [0.80, 1.20]</p></article></div>' +
  '<div class="lab-ppo-objective"><span>CLIPPED OBJECTIVE · MAXIMIZATION FORM</span><strong id="ppoObjective">L<sup>CLIP</sup> = 1.200</strong><small id="ppoLoss">Actor loss for minimization = −1.200</small></div>' +
  '<div class="lab-equation-note" id="ppoExplain">The objective is the minimum of the raw and clipped surrogate terms.</div>' +
  '<div class="ppo-conservative-note"><h3>CONSERVATIVE UPDATE</h3><p><span>When</span> \\(\\hat A_t>0\\)<span>, PPO-Clip caps the gain from further increasing the probability of that action. When</span> \\(\\hat A_t<0\\)<span>, PPO-Clip caps the gain from reducing its probability too far.</span></p><p><strong>Important:</strong> clipping limits the surrogate objective; it does not hard-project every probability ratio into the interval and does not guarantee a small KL-Divergence.</p></div>' +
  '<p class="lab-footnote">The shaded band is the ratio interval \\([1-\\epsilon,1+\\epsilon]\\). The dashed curve is the raw term; the solid curve is the actual minimum in the PPO objective. This is an objective-level safeguard, not a hard constraint on every ratio.</p>'
);

const byId = (id) => document.getElementById(id);
const read = (id) => Number(byId(id)?.value ?? 0);
const write = (id, value) => { const element = byId(id); if (element) element.textContent = value; };
const writeHTML = (id, value) => { const element = byId(id); if (element) element.innerHTML = value; };
const fmt = (number, digits = 2) => Number(number).toFixed(digits);
const bind = (ids, callback) => ids.forEach((id) => {
  const element = byId(id);
  element?.addEventListener("input", callback);
  if (element?.tagName === "SELECT") element.addEventListener("change", callback);
});


let gridMathQueue = Promise.resolve();
let gridMathLoadHooked = false;
function typesetGridMath() {
  const root = document.querySelector('[data-lab-panel="gridworld"]');
  if (!root) return;
  const mathJax = window.MathJax;
  if (!mathJax?.typesetPromise) {
    if (!gridMathLoadHooked) {
      const script = document.querySelector('script[src*="mathjax"]');
      if (script) {
        gridMathLoadHooked = true;
        script.addEventListener("load", typesetGridMath, {once:true});
      }
    }
    return;
  }
  gridMathQueue = gridMathQueue.then(() => {
    if (!root.isConnected) return;
    mathJax.typesetClear?.([root]);
    return mathJax.typesetPromise([root]);
  }).catch((error) => console.warn("GridWorld MathJax typesetting failed:", error));
}

// GridWorld model: Value Iteration, Policy Iteration and Truncated Policy Iteration.
const gridActions = [
  {key:"up", arrow:"↑", dr:-1, dc:0},
  {key:"right", arrow:"→", dr:0, dc:1},
  {key:"down", arrow:"↓", dr:1, dc:0},
  {key:"left", arrow:"←", dr:0, dc:-1}
];
const gridWalls = new Set(["1,1", "2,1"]);
const gridGoal = "0,3", gridPit = "1,3";
let gridValues = Array(16).fill(0);
let gridPolicy = Array(16).fill("up");
let gridIteration = 0, gridMaxDelta = 0, gridConverged = false;
let gridPreviousValues = Array(16).fill(0);
let gridPreviousPolicy = Array(16).fill("up");
let gridLastOperation = "init", gridEvaluationSweeps = 0;
const gridKey = (r,c) => r + "," + c;
const gridIndex = (r,c) => r * 4 + c;
const isTerminal = (r,c) => gridKey(r,c) === gridGoal || gridKey(r,c) === gridPit;
const gridVectorStates = [];
for (let r=0;r<4;r++) for (let c=0;c<4;c++) {
  const key=gridKey(r,c);
  if (!gridWalls.has(key) && !isTerminal(r,c)) gridVectorStates.push({r,c,index:gridIndex(r,c)});
}
function gridNext(r,c,action) {
  const nr = r + action.dr, nc = c + action.dc;
  if (nr < 0 || nr >= 4 || nc < 0 || nc >= 4 || gridWalls.has(gridKey(nr,nc))) return [r,c];
  return [nr,nc];
}
function gridReward(r,c) {
  const key = gridKey(r,c);
  if (key === gridGoal) return 1;
  if (key === gridPit) return -1;
  return read("gridReward");
}
function gridActionValue(r,c,action,base) {
  const next = gridNext(r,c,action);
  return gridReward(next[0],next[1]) + read("gridGamma") * (isTerminal(next[0],next[1]) ? 0 : base[gridIndex(next[0],next[1])]);
}
function bestGridAction(r,c,base) {
  let best=gridActions[0], bestValue=-Infinity;
  const values=gridActions.map((action)=>{
    const next=gridNext(r,c,action);
    const reward=gridReward(next[0],next[1]);
    const bootstrap=isTerminal(next[0],next[1])?0:base[gridIndex(next[0],next[1])];
    const value=reward+read("gridGamma")*bootstrap;
    if(value>bestValue+1e-10){best=action;bestValue=value;}
    return {action,value,reward,bootstrap,next};
  });
  return {best,bestValue,values};
}
function improvePolicy(base, policy=gridPolicy) {
  const improved = policy.slice();
  for (let r=0;r<4;r++) for (let c=0;c<4;c++) {
    if (gridWalls.has(gridKey(r,c)) || isTerminal(r,c)) continue;
    improved[gridIndex(r,c)] = bestGridAction(r,c,base).best.key;
  }
  return improved;
}
function valueIterationStep() {
  const old=gridValues.slice(), updated=old.slice();
  gridPreviousValues=old.slice();
  gridPreviousPolicy=gridPolicy.slice();
  let delta=0;
  for(let r=0;r<4;r++) for(let c=0;c<4;c++){
    if(gridWalls.has(gridKey(r,c))||isTerminal(r,c)) continue;
    const best=bestGridAction(r,c,old).bestValue;
    const index=gridIndex(r,c);
    updated[index]=best;
    delta=Math.max(delta,Math.abs(best-old[index]));
  }
  gridValues=updated;
  gridPolicy=improvePolicy(gridValues,gridPolicy);
  gridLastOperation="vi";
  gridEvaluationSweeps=1;
  gridIteration+=1;
  gridMaxDelta=delta;
  gridConverged=delta<1e-7;
}
function evaluateCurrentPolicy(policy, maxSweeps=500, tolerance=1e-8, stopWhenConverged=true) {
  let delta=0, sweeps=0;
  for(sweeps=0;sweeps<maxSweeps;sweeps++){
    const old=gridValues.slice(), updated=old.slice();
    delta=0;
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){
      if(gridWalls.has(gridKey(r,c))||isTerminal(r,c)) continue;
      const action=gridActions.find((item)=>item.key===policy[gridIndex(r,c)])||gridActions[0];
      const next=gridNext(r,c,action);
      const target=gridReward(next[0],next[1])+read("gridGamma")*(isTerminal(next[0],next[1])?0:old[gridIndex(next[0],next[1])]);
      const index=gridIndex(r,c);
      updated[index]=target;
      delta=Math.max(delta,Math.abs(target-old[index]));
    }
    gridValues=updated;
    if(stopWhenConverged&&delta<tolerance){sweeps+=1;break;}
  }
  return {delta,sweeps};
}
function policyStable(oldPolicy,newPolicy) {
  return gridVectorStates.every((state)=>oldPolicy[state.index]===newPolicy[state.index]);
}
function policyIterationStep() {
  gridPreviousValues=gridValues.slice();
  gridPreviousPolicy=gridPolicy.slice();
  const fixedPolicy=gridPolicy.slice();
  const evaluation=evaluateCurrentPolicy(fixedPolicy,500,1e-8,true);
  const improved=improvePolicy(gridValues,fixedPolicy);
  const stable=policyStable(fixedPolicy,improved);
  gridPolicy=improved;
  gridLastOperation="pi";
  gridEvaluationSweeps=evaluation.sweeps;
  gridIteration+=1;
  gridMaxDelta=evaluation.delta;
  gridConverged=stable&&evaluation.delta<1e-7;
}
function truncatedPolicyIterationStep() {
  gridPreviousValues=gridValues.slice();
  gridPreviousPolicy=gridPolicy.slice();
  const fixedPolicy=gridPolicy.slice();
  const sweeps=Math.max(1,Math.floor(read("gridTruncSweeps")));
  const evaluation=evaluateCurrentPolicy(fixedPolicy,sweeps,0,false);
  const improved=improvePolicy(gridValues,fixedPolicy);
  const stable=policyStable(fixedPolicy,improved);
  gridPolicy=improved;
  gridLastOperation="tpi";
  gridEvaluationSweeps=evaluation.sweeps;
  gridIteration+=1;
  gridMaxDelta=evaluation.delta;
  gridConverged=stable&&evaluation.delta<1e-7;
}
function renderVector(values) {
  return gridVectorStates.map((state,i)=>{
    const value=values[state.index];
    return '<div class="grid-vector-entry"><span>S'+(i+1)+'</span><strong>'+fmt(value,2)+'</strong></div>';
  }).join("");
}
function gridStateInfo(index) {
  return gridVectorStates.find((state)=>state.index===index);
}
function renderGridVector() {
  const method=byId("gridMethod")?.value||"vi";
  const isVI=method==="vi";
  const isPI=method==="pi";
  const isTPI=method==="tpi";
  const isPolicyMethod=isPI||isTPI;
  const before=gridPreviousValues;
  const after=gridValues;
  writeHTML("gridVectorBefore",renderVector(before));
  writeHTML("gridVectorAfter",renderVector(after));
  const improvement=byId("gridPolicyImproveFormula");
  if(isVI){
    write("gridOperatorKicker","VALUE ITERATION · OPTIMALITY BACKUP");
    writeHTML("gridOperatorEquation","\\(V_{k+1}=T^*V_k\\)");
    write("gridOperatorDescription","One synchronous application of the Bellman optimality operator updates every non-terminal state.");
    writeHTML("gridVectorBeforeLabel",gridLastOperation==="vi"?"\\(V_k\\)":"\\(V_0\\)");
    writeHTML("gridVectorAfterLabel",gridLastOperation==="vi"?"\\(V_{k+1}\\)":"\\(V_0\\)");
    writeHTML("gridVectorOperator","\\(T^*\\)");
    writeHTML("gridOperatorFormula","\\(T^*V(s)=\\max_a\\{r(s,a)+\\gamma V(s')\\}\\)");
    write("gridMethodRelation","Value Iteration applies the optimality operator directly. Its greedy policy is read from the action values after the update.");
    improvement?.setAttribute("hidden","");
  } else if(isTPI){
    const m=Math.max(1,Math.floor(read("gridTruncSweeps")));
    write("gridOperatorKicker","TRUNCATED POLICY ITERATION · m-STEP EVALUATION");
    writeHTML("gridOperatorEquation","\\(\\widetilde V_{k+1}=(T^{\\pi_k})^m V_k\\)");
    writeHTML("gridOperatorDescription","Hold π<sub>k</sub> fixed for exactly m policy-evaluation sweeps, then improve π greedily using the partially evaluated value vector.");
    writeHTML("gridVectorBeforeLabel","\\(V_k\\)");
    writeHTML("gridVectorAfterLabel","\\(\\widetilde V_{k+1}\\)");
    writeHTML("gridVectorOperator","\\((T^{\\pi_k})^{"+m+"}\\)");
    writeHTML("gridOperatorFormula","\\(\\widetilde V_{k+1}=(T^{\\pi_k})^mV_k,\\quad \\pi_{k+1}=\\operatorname{Greedy}(\\widetilde V_{k+1})\\)");
    writeHTML("gridMethodRelation","Intermediate case: because π<sub>k</sub> is greedy with respect to V<sub>k</sub>, m=1 matches one Value Iteration update. Larger m performs more fixed-policy evaluation and moves toward full Policy Iteration; a greedy improvement follows each truncated evaluation.");
    improvement?.removeAttribute("hidden");
  } else {
    write("gridOperatorKicker","POLICY ITERATION · FULL POLICY EVALUATION");
    writeHTML("gridOperatorEquation","\\(V^{\\pi}=r^{\\pi}+\\gamma P^{\\pi}V^{\\pi}\\)");
    write("gridOperatorDescription","Hold the current policy fixed and repeat Tπ backups until the Bellman expectation residual is small; then improve π once.");
    writeHTML("gridVectorBeforeLabel","\\(V_0^{\\pi_k}\\)");
    writeHTML("gridVectorAfterLabel","\\(V^{\\pi_k}\\)");
    writeHTML("gridVectorOperator","\\(T^{\\pi_k}\\)");
    writeHTML("gridOperatorFormula","\\(V_{m+1}^{\\pi}=T^\\pi V_m^\\pi=r^\\pi+\\gamma P^\\pi V_m^\\pi\\)");
    write("gridMethodRelation","Full Policy Iteration evaluates a fixed policy close to its Bellman fixed point before taking a greedy improvement. It is the long-evaluation limit of Truncated Policy Iteration.");
    improvement?.removeAttribute("hidden");
  }
  const op=byId("gridVectorOperator");
  if(op) op.title=isPolicyMethod?"Fixed-policy Bellman expectation backups":"Bellman optimality backup";
  const select=byId("gridFocusState");
  const stateIndex=Number(select?.value??0);
  const state=gridStateInfo(stateIndex) || gridVectorStates[0];
  if(!state) return;
  const r=state.r,c=state.c;
  const stateId=gridVectorStates.findIndex(x=>x.index===state.index)+1;
  if(isPolicyMethod && gridLastOperation!=="init"){
    const policyAction=gridActions.find((item)=>item.key===gridPreviousPolicy[state.index])||gridActions[0];
    const policyQ=gridActionValue(r,c,policyAction,after);
    const greedy=bestGridAction(r,c,after);
    const valueNotation=isPI?"V^{\\pi_k}":"\\widetilde V_{k+1}";
    const evaluationEquation="\\(T^{\\pi_k}"+valueNotation+"(S_{"+stateId+"})=r(S_{"+stateId+"},\\pi_k(S_{"+stateId+"}))+\\gamma "+valueNotation+"(s')\\)";
    writeHTML("gridStateComputation",
      '<strong>Policy Evaluation · '+(isPI?"converged":"truncated")+'</strong><span>'+evaluationEquation+' = '+fmt(policyQ,3)+'</span><small><span>Policy used during evaluation:</span> '+policyAction.arrow+' <em>'+policyAction.key.toUpperCase()+'</em></small>' +
      '<strong>Policy Improvement</strong><span>\\(\\pi_{k+1}(S_{'+stateId+'})=\\arg\\max_a Q^{\\pi_k}(S_{'+stateId+'},a)\\)</span><small><span>Greedy action:</span> '+greedy.best.arrow+' <em>'+greedy.best.key.toUpperCase()+'</em></small>');
    writeHTML("gridActionCalculations",greedy.values.map((item)=>{
      const active=item.action.key===greedy.best.key;
      return '<div class="grid-action-value'+(active?' is-best':'')+'"><span>'+item.action.arrow+' <em>'+item.action.key.toUpperCase()+'</em> → ('+(item.next[0]+1)+','+(item.next[1]+1)+')</span><small>r='+fmt(item.reward,2)+' + '+fmt(read("gridGamma"),2)+'×'+fmt(item.bootstrap,2)+'</small><strong>'+fmt(item.value,3)+'</strong></div>';
    }).join(""));
  } else {
    const base=gridLastOperation==="vi"?before:gridValues;
    const actionValues=bestGridAction(r,c,base);
    const best=actionValues.bestValue;
    writeHTML("gridStateComputation",
      '<strong>Bellman Optimality Backup</strong><span>\\(V_{k+1}(S_{'+stateId+'})\\) at ('+(r+1)+','+(c+1)+') = \\(\\max_a Q(S,a\\mid V_k)\\) = '+fmt(best,3)+'</span><small>Each action looks one step ahead and bootstraps from the input vector.</small>');
    writeHTML("gridActionCalculations",actionValues.values.map((item)=>{
      const active=item.action.key===actionValues.best.key;
      return '<div class="grid-action-value'+(active?' is-best':'')+'"><span>'+item.action.arrow+' <em>'+item.action.key.toUpperCase()+'</em> → ('+(item.next[0]+1)+','+(item.next[1]+1)+')</span><small>r='+fmt(item.reward,2)+' + '+fmt(read("gridGamma"),2)+'×'+fmt(item.bootstrap,2)+'</small><strong>'+fmt(item.value,3)+'</strong></div>';
    }).join(""));
  }
}
function renderGrid() {
  const board=byId("gridBoard");
  if(!board) return;
  const arrows=Object.fromEntries(gridActions.map((item)=>[item.key,item.arrow]));
  const cells=[];
  for(let r=0;r<4;r++) for(let c=0;c<4;c++){
    const key=gridKey(r,c), index=gridIndex(r,c);
    let className="grid-cell", markup="";
    if(gridWalls.has(key)){className+=" wall";markup='<span class="gw-value">WALL</span>';}
    else if(key===gridGoal){className+=" goal";markup='<span class="gw-value">GOAL</span><span class="gw-coord">+1</span>';}
    else if(key===gridPit){className+=" pit";markup='<span class="gw-value">PIT</span><span class="gw-coord">−1</span>';}
    else markup='<span class="gw-value">'+fmt(gridValues[index])+'</span><span class="gw-action">'+arrows[gridPolicy[index]]+'</span><span class="gw-coord">('+(r+1)+','+(c+1)+')</span>';
    cells.push('<div class="'+className+'">'+markup+'</div>');
  }
  board.innerHTML=cells.join("");
  write("gridIter",String(gridIteration));
  write("gridDelta",fmt(gridMaxDelta,6));
  write("gridEvalSweeps",String(gridEvaluationSweeps));
  write("gridGammaOut",fmt(read("gridGamma")));
  write("gridRewardOut",fmt(read("gridReward")));
  write("gridStatus",gridLastOperation==="init"?"Ready":gridConverged?"Converged":"Updating");
  const method=byId("gridMethod").value;
  const isPI=method==="pi", isTPI=method==="tpi";
  write("gridExplain",gridConverged
    ?(isPI?"Policy Evaluation converged and the greedy Policy is stable.":isTPI?"The selected truncated evaluation now leaves the Policy stable and the value residual negligible.":"The optimality backup has stabilized: T*V ≈ V.")
    :(isPI?"One PI outer step fully evaluates π, then performs one greedy improvement.":isTPI?"One TPI outer step evaluates the current π for the chosen m sweeps, then improves it.":"One synchronous T* backup updates all non-terminal states."));
  const trunc=byId("gridTruncControl");
  if(trunc) trunc.hidden=!isTPI;
  write("gridTruncSweepsOut",String(Math.floor(read("gridTruncSweeps"))));
  renderGridVector();
  typesetGridMath();
}
function resetGrid() {
  gridValues=Array(16).fill(0);
  gridPreviousValues=gridValues.slice();
  gridPolicy=improvePolicy(gridValues,Array(16).fill("up"));
  gridPreviousPolicy=gridPolicy.slice();
  gridLastOperation="init";
  gridEvaluationSweeps=0;
  gridIteration=0;gridMaxDelta=0;gridConverged=false;
  renderGrid();
}
function stepGrid() {
  if(gridConverged) return;
  const method=byId("gridMethod").value;
  if(method==="pi") policyIterationStep();
  else if(method==="tpi") truncatedPolicyIterationStep();
  else valueIterationStep();
  renderGrid();
}
byId("gridStep")?.addEventListener("click",stepGrid);
byId("gridRun")?.addEventListener("click",()=>{
  for(let i=0;i<1500&&!gridConverged;i++) stepGrid();
  renderGrid();
});
byId("gridReset")?.addEventListener("click",resetGrid);
byId("gridMethod")?.addEventListener("change",resetGrid);
byId("gridFocusState")?.addEventListener("change",()=>{renderGridVector();typesetGridMath();});
bind(["gridGamma","gridReward"],()=>{
  write("gridGammaOut",fmt(read("gridGamma")));
  write("gridRewardOut",fmt(read("gridReward")));
  resetGrid();
});
bind(["gridTruncSweeps"],()=>{
  write("gridTruncSweepsOut",String(Math.floor(read("gridTruncSweeps"))));
  resetGrid();
});
resetGrid();

// Monte Carlo vs TD(0).
const mcIds = ["mcGamma","mcAlpha","mcValue","mcR1","mcR2","mcR3","mcNext"];
function updateMC() {
  const gamma=read("mcGamma"), alpha=read("mcAlpha"), current=read("mcValue");
  const r1=read("mcR1"), r2=read("mcR2"), r3=read("mcR3"), next=read("mcNext");
  const mcTarget=r1+gamma*r2+gamma*gamma*r3;
  const tdTarget=r1+gamma*next;
  mcIds.forEach((id) => write(id+"Out",fmt(read(id))));
  writeHTML("mcTarget",'G<sub>t</sub> = '+fmt(mcTarget,3));
  write("tdTarget","Target = "+fmt(tdTarget,3));
  write("mcUpdated",fmt(current+alpha*(mcTarget-current),3));
  write("tdUpdated",fmt(current+alpha*(tdTarget-current),3));
  writeHTML("mcExplain",'MC waits for the complete sampled suffix (<strong>'+fmt(mcTarget,3)+'</strong>). TD(0) bootstraps after one transition (<strong>'+fmt(tdTarget,3)+'</strong>).');
}

bind(mcIds,updateMC); updateMC();

// Episodic Monte Carlo control: complete-episode returns, visit rules and epsilon-greedy improvement.
const mcEpisodeHistory = [];
const mcEpisodeSuffixes = [
  [
    {state:"S2",action:"L",reward:1},
    {state:"S1",action:"R",reward:1},
    {state:"S3",action:"R",reward:2}
  ],
  [
    {state:"S2",action:"R",reward:0},
    {state:"S1",action:"R",reward:2},
    {state:"S4",action:"L",reward:3}
  ],
  [
    {state:"S3",action:"L",reward:-1},
    {state:"S1",action:"R",reward:1},
    {state:"S2",action:"L",reward:2}
  ]
];
const mcStates = ["S1","S2","S3","S4"];
const mcActions = ["L","R"];
const mcPairLabel = (pair) => pair.action === "L" ? "←" : "→";
const mcFmt = (value) => Number(value).toFixed(3);
function renderMCEpisodeLab() {
  const root = document.getElementById("mcEpisodeSequence");
  if (!root) return;
  const gamma = Number(document.getElementById("mcGamma")?.value ?? 0.9);
  const epsilon = Number(document.getElementById("mcEpsilon")?.value ?? 0.1);
  const mode = document.getElementById("mcVisitMode")?.value ?? "first";
  const count = document.getElementById("mcEpisodeCount");
  const epsOut = document.getElementById("mcEpsilonOut");
  if (count) count.textContent = mcEpisodeHistory.length + " Episodes";
  if (epsOut) epsOut.textContent = epsilon.toFixed(2);

  const aggregates = new Map();
  let usedVisits = 0;
  const computedEpisodes = mcEpisodeHistory.map((episode) => {
    const returns = new Array(episode.steps.length);
    let G = 0;
    for (let i = episode.steps.length - 1; i >= 0; i--) {
      G = episode.steps[i].reward + gamma * G;
      returns[i] = G;
    }
    const visited = new Set();
    const rows = episode.steps.map((step, index) => {
      const key = step.state + "|" + step.action;
      const firstVisit = !visited.has(key);
      visited.add(key);
      const used = mode === "every" || firstVisit;
      if (used) {
        if (!aggregates.has(key)) aggregates.set(key, []);
        aggregates.get(key).push(returns[index]);
        usedVisits += 1;
      }
      return {step,index,G:returns[index],used,firstVisit};
    });
    return {episode,rows};
  });

  if (computedEpisodes.length === 0) {
    root.innerHTML = '<p class="mc-episode-note">还没有采样。选择起始 (s,a)，点击 Sample Episode，生成一条完整轨迹。</p>';
  } else {
    const latest = computedEpisodes[computedEpisodes.length - 1];
    const rowHtml = latest.rows.map(({step,index,G,used,firstVisit}) =>
      '<tr><td>' + index + '</td><td>' + step.state + '</td><td>' + mcPairLabel(step) + '</td><td>' + mcFmt(step.reward) + '</td><td><strong>' + mcFmt(G) + '</strong></td><td class="' + (used ? 'mc-used' : 'mc-not-used') + '">' + (used ? '计入' : (firstVisit ? '—' : '重复访问')) + '</td></tr>'
    ).join("");
    root.innerHTML =
      '<p class="mc-episode-note">Episode #' + latest.episode.number + ' · Start: ' + latest.episode.startState + ' ' + (latest.episode.startAction === "L" ? "←" : "→") + ' · γ = ' + gamma.toFixed(2) + '</p>' +
      '<div style="overflow-x:auto"><table class="mc-episode-table"><thead><tr><th>t</th><th>State</th><th>Action</th><th>r<sub>t+1</sub></th><th>G<sub>t</sub></th><th>' + (mode === "first" ? "First-Visit" : "Every-Visit") + '</th></tr></thead><tbody>' + rowHtml + '</tbody></table></div>';
  }

  const qRows = [];
  mcStates.forEach((state) => mcActions.forEach((action) => {
    const samples = aggregates.get(state + "|" + action) ?? [];
    const mean = samples.length ? samples.reduce((sum,value) => sum + value,0) / samples.length : null;
    qRows.push('<tr><td>' + state + '</td><td>' + (action === "L" ? "←" : "→") + '</td><td>' + samples.length + '</td><td>' + (mean === null ? "—" : mcFmt(mean)) + '</td><td>' + (samples.length ? samples.map(mcFmt).join(", ") : "—") + '</td></tr>');
  }));
  const qHost = document.getElementById("mcReturnTable");
  if (qHost) qHost.innerHTML =
    '<div style="overflow-x:auto"><table class="mc-episode-table"><thead><tr><th>State</th><th>Action</th><th>N</th><th>Q̂(s,a)</th><th>Return samples</th></tr></thead><tbody>' + qRows.join("") + '</tbody></table></div>';

  const policyRows = mcStates.map((state) => {
    const left = aggregates.get(state + "|L") ?? [];
    const right = aggregates.get(state + "|R") ?? [];
    if (!left.length || !right.length) {
      return '<tr><td>' + state + '</td><td>' + (left.length ? mcFmt(left.reduce((a,b)=>a+b,0)/left.length) : "—") + '</td><td>' + (right.length ? mcFmt(right.reduce((a,b)=>a+b,0)/right.length) : "—") + '</td><td colspan="3" class="mc-not-used">需要先采样 ← 与 → 两种动作</td></tr>';
    }
    const qL = left.reduce((a,b)=>a+b,0)/left.length;
    const qR = right.reduce((a,b)=>a+b,0)/right.length;
    if (Math.abs(qL-qR) < 1e-9) {
      return '<tr><td>' + state + '</td><td>' + mcFmt(qL) + '</td><td>' + mcFmt(qR) + '</td><td>并列</td><td>0.50</td><td>0.50</td></tr>';
    }
    const greedy = qL > qR ? "L" : "R";
    const pGreedy = 1 - epsilon / 2;
    const pOther = epsilon / 2;
    const pL = greedy === "L" ? pGreedy : pOther;
    const pR = greedy === "R" ? pGreedy : pOther;
    return '<tr><td>' + state + '</td><td>' + mcFmt(qL) + '</td><td>' + mcFmt(qR) + '</td><td>' + (greedy === "L" ? "←" : "→") + '</td><td>' + pL.toFixed(2) + '</td><td>' + pR.toFixed(2) + '</td></tr>';
  }).join("");
  const policyHost = document.getElementById("mcPolicyTable");
  if (policyHost) policyHost.innerHTML =
    '<div style="overflow-x:auto"><table class="mc-episode-table"><thead><tr><th>State</th><th>Q(s,←)</th><th>Q(s,→)</th><th>Greedy action</th><th>π(←|s)</th><th>π(→|s)</th></tr></thead><tbody>' + policyRows + '</tbody></table></div>';

  const insight = document.getElementById("mcEpisodeInsight");
  if (insight) {
    if (!mcEpisodeHistory.length) {
      insight.textContent = "Exploring Starts 允许指定初始 State–Action Pair。尝试对同一 State 采样两个不同动作，再观察 Q 估计与 ε-greedy policy。";
    } else {
      insight.textContent = "已累计 " + mcEpisodeHistory.length + " 条完整 Episode，当前 " + (mode === "first" ? "First-Visit" : "Every-Visit") + " 估计使用 " + usedVisits + " 次 State–Action 访问样本。改变 γ 会重新计算所有 Gt；改变 ε 只改变策略分布，不会改写已采样的 Return。";
    }
  }
}
document.getElementById("mcEpisodeSample")?.addEventListener("click", () => {
  const selected = document.getElementById("mcStartPair")?.value ?? "S1|R";
  const [startState,startAction] = selected.split("|");
  const episodeIndex = mcEpisodeHistory.length;
  const suffix = mcEpisodeSuffixes[episodeIndex % mcEpisodeSuffixes.length];
  const initialRewards = [0,1,-1];
  const steps = [
    {state:startState,action:startAction,reward:initialRewards[episodeIndex % initialRewards.length]},
    ...suffix.map((step) => ({...step}))
  ];
  mcEpisodeHistory.push({number:episodeIndex+1,startState,startAction,steps});
  renderMCEpisodeLab();
});
document.getElementById("mcEpisodeReset")?.addEventListener("click", () => {
  mcEpisodeHistory.length = 0;
  renderMCEpisodeLab();
});
document.getElementById("mcVisitMode")?.addEventListener("change",renderMCEpisodeLab);
document.getElementById("mcStartPair")?.addEventListener("change",renderMCEpisodeLab);
document.getElementById("mcEpsilon")?.addEventListener("input",renderMCEpisodeLab);
document.getElementById("mcGamma")?.addEventListener("input",renderMCEpisodeLab);
renderMCEpisodeLab();

// SARSA vs Q-Learning.

// SARSA vs Q-Learning.
const sqIds = ["sqReward","sqGamma","sqAlpha","sqCurrent","sqUp","sqRight","sqDown","sqLeft"];
function updateSARSA() {
  const reward=read("sqReward"), gamma=read("sqGamma"), alpha=read("sqAlpha"), current=read("sqCurrent");
  const q={up:read("sqUp"),right:read("sqRight"),down:read("sqDown"),left:read("sqLeft")};
  const chosen=byId("sqAction").value;
  const greedy=Object.keys(q).reduce((best,key) => q[key]>q[best] ? key : best,"up");
  const sarsaTarget=reward+gamma*q[chosen];
  const qTarget=reward+gamma*Math.max(q.up,q.right,q.down,q.left);
  sqIds.forEach((id) => write(id+"Out",fmt(read(id))));
  write("sTarget","Target = "+fmt(sarsaTarget,3));
  write("qTarget","Target = "+fmt(qTarget,3));
  write("sUpdate",fmt(current+alpha*(sarsaTarget-current),3));
  write("qUpdate",fmt(current+alpha*(qTarget-current),3));
  writeHTML("sqExplain",'Behavior action a′ = <strong>'+chosen+'</strong>; greedy action = <strong>'+greedy+'</strong>. SARSA follows the sampled action; Q-Learning uses max<sub>a</sub> Q(s′,a).');
}
bind([...sqIds,"sqAction"],updateSARSA); updateSARSA();

// DQN vs Double DQN.
const dqnIds = ["dqnReward","dqnGamma","dqnAlpha","dqnCurrent","dqnOnline1","dqnOnline2","dqnTarget1","dqnTarget2"];
function updateDQN() {
  const reward=read("dqnReward"), gamma=read("dqnGamma"), alpha=read("dqnAlpha"), current=read("dqnCurrent");
  const online=[read("dqnOnline1"),read("dqnOnline2")];
  const target=[read("dqnTarget1"),read("dqnTarget2")];
  const vanillaTarget=reward+gamma*Math.max(target[0],target[1]);
  const selected=online[0]>=online[1] ? 0 : 1;
  const doubleTarget=reward+gamma*target[selected];
  dqnIds.forEach((id) => write(id+"Out",fmt(read(id))));
  write("dqnTarget","Target = "+fmt(vanillaTarget,3));
  write("doubleTarget","Target = "+fmt(doubleTarget,3));
  write("dqnUpdated",fmt(current+alpha*(vanillaTarget-current),3));
  write("doubleUpdated",fmt(current+alpha*(doubleTarget-current),3));
  writeHTML("dqnExplain",'Online Q selects action <strong>a'+(selected+1)+'</strong>. Double DQN evaluates that action with Target Q; vanilla DQN takes the maximum Target Q directly.');
}
bind(dqnIds,updateDQN); updateDQN();

// GAE finite TD-residual sum.
const gaeIds = ["gaeGamma","gaeLambda","gd0","gd1","gd2","gd3","gd4"];
function updateGAE() {
  const gamma=read("gaeGamma"), lambda=read("gaeLambda"), weight=gamma*lambda;
  const deltas=[0,1,2,3,4].map((index) => read("gd"+index));
  let power=1, advantage=0;
  const terms=deltas.map((delta,index) => {
    const term=power*delta; advantage+=term;
    const residualIndex=index===0 ? "t" : "t+"+index;
    const item='<div class="gae-term"><span>(γλ)<sup>'+index+'</sup> · δ<sub>'+residualIndex+'</sub></span><strong>'+fmt(term,3)+'</strong></div>';
    power*=weight;
    return item;
  });
  gaeIds.forEach((id) => write(id+"Out",fmt(read(id))));
  byId("gaeTerms").innerHTML=terms.join("");
  writeHTML("gaeResult",'Â<sub>t</sub> = <strong>'+fmt(advantage,4)+'</strong>');
  write("gaeMode",lambda===0 ? "One-step TD" : (lambda>0.98 ? "Longer horizon" : "Weighted horizon"));
  if (lambda===0) write("gaeExplain","λ = 0 removes all later residuals; GAE equals the first residual δ_t.");
  else writeHTML("gaeExplain",'Each later TD residual is weighted by a power of γλ. Here γλ = <strong>'+fmt(weight,3)+'</strong>.');
}
bind(gaeIds,updateGAE); updateGAE();

// PPO clipped surrogate objective.
const ppoIds = ["ppoRatio","ppoAdv","ppoEps"];
function renderPPOChart(sign, ratio, lower, upper, advantage) {
  const width=360, height=244, left=51, right=18, top=28, bottom=43;
  const plotWidth=width-left-right, plotHeight=height-top-bottom;
  const xMin=0.4, xMax=2.0;
  const yMin=sign>0 ? 0.4 : -2.0;
  const yMax=sign>0 ? 2.0 : -0.4;
  const x=(value)=>left+(value-xMin)/(xMax-xMin)*plotWidth;
  const y=(value)=>top+(yMax-value)/(yMax-yMin)*plotHeight;
  const raw=[], objective=[];
  for(let i=0;i<=64;i++){
    const r=xMin+(xMax-xMin)*i/64;
    const rawValue=sign*r;
    const objectiveValue=sign>0 ? Math.min(r,upper) : Math.min(-r,-lower);
    raw.push((i===0?"M":"L")+x(r).toFixed(2)+","+y(rawValue).toFixed(2));
    objective.push((i===0?"M":"L")+x(r).toFixed(2)+","+y(objectiveValue).toFixed(2));
  }
  const ticks=sign>0 ? [0.5,1,1.5,2] : [-2,-1.5,-1,-0.5];
  const horizontal=ticks.map(v=>'<line class="ppo-grid-line" x1="'+left+'" y1="'+y(v).toFixed(2)+'" x2="'+(width-right)+'" y2="'+y(v).toFixed(2)+'"/><text class="ppo-tick-label" x="'+(left-8)+'" y="'+(y(v)+3).toFixed(2)+'" text-anchor="end">'+v.toFixed(1)+'</text>').join("");
  const xTicks=[0.5,1,1.5,2].map(v=>'<line class="ppo-grid-line vertical" x1="'+x(v).toFixed(2)+'" y1="'+top+'" x2="'+x(v).toFixed(2)+'" y2="'+(height-bottom)+'"/><text class="ppo-tick-label" x="'+x(v).toFixed(2)+'" y="'+(height-19)+'" text-anchor="middle">'+v.toFixed(1)+'</text>').join("");
  const currentValue=sign>0 ? Math.min(ratio,upper) : Math.min(-ratio,-lower);
  const selected=(sign*advantage)>0;
  const currentX=x(ratio), currentY=y(currentValue);
  return '<svg class="ppo-plot-svg '+(sign>0?'ppo-positive':'ppo-negative')+(selected?' is-selected':'')+'" viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+(sign>0?'Positive Advantage clipped objective curve':'Negative Advantage clipped objective curve')+'">' +
    '<rect class="ppo-clip-band" x="'+x(lower).toFixed(2)+'" y="'+top+'" width="'+(x(upper)-x(lower)).toFixed(2)+'" height="'+plotHeight+'"/>' +
    horizontal+xTicks +
    '<line class="ppo-axis-line" x1="'+left+'" y1="'+(height-bottom)+'" x2="'+(width-right)+'" y2="'+(height-bottom)+'"/>' +
    '<line class="ppo-axis-line" x1="'+left+'" y1="'+top+'" x2="'+left+'" y2="'+(height-bottom)+'"/>' +
    '<line class="ppo-one-reference" x1="'+x(1).toFixed(2)+'" y1="'+top+'" x2="'+x(1).toFixed(2)+'" y2="'+(height-bottom)+'"/>' +
    '<line class="ppo-threshold" x1="'+x(lower).toFixed(2)+'" y1="'+top+'" x2="'+x(lower).toFixed(2)+'" y2="'+(height-bottom)+'"/>' +
    '<line class="ppo-threshold" x1="'+x(upper).toFixed(2)+'" y1="'+top+'" x2="'+x(upper).toFixed(2)+'" y2="'+(height-bottom)+'"/>' +
    '<path class="ppo-raw-curve" d="'+raw.join(" ")+'"/><path class="ppo-objective-curve" d="'+objective.join(" ")+'"/>' +
    '<line class="ppo-current-guide" x1="'+currentX.toFixed(2)+'" y1="'+top+'" x2="'+currentX.toFixed(2)+'" y2="'+(height-bottom)+'"/>' +
    '<circle class="ppo-current-point" cx="'+currentX.toFixed(2)+'" cy="'+currentY.toFixed(2)+'" r="5.8"/>' +
    '<text class="ppo-threshold-label" x="'+x(lower).toFixed(2)+'" y="17" text-anchor="middle">1−ε</text><text class="ppo-threshold-label" x="'+x(upper).toFixed(2)+'" y="17" text-anchor="middle">1+ε</text>' +
    '<text class="ppo-axis-label" x="'+((left+width-right)/2).toFixed(2)+'" y="'+(height-3)+'" text-anchor="middle">Probability ratio r<tspan baseline-shift="sub" font-size="9">t</tspan>(θ)</text>' +
    '<text class="ppo-current-label" x="'+Math.min(width-right-3,Math.max(left+3,currentX)).toFixed(2)+'" y="'+Math.max(top+12,currentY-11).toFixed(2)+'" text-anchor="middle">r<tspan baseline-shift="sub" font-size="9">t</tspan> = '+ratio.toFixed(2)+'</text>' +
  '</svg>';
}

function updatePPO() {
  const ratio=read("ppoRatio"), advantage=read("ppoAdv"), epsilon=read("ppoEps");
  const lower=1-epsilon, upper=1+epsilon;
  const clippedRatio=Math.max(lower,Math.min(upper,ratio));
  const raw=ratio*advantage, clipped=clippedRatio*advantage;
  const objective=Math.min(raw,clipped);
  ppoIds.forEach((id) => write(id+"Out",fmt(read(id))));
  writeHTML("ppoRaw",'r<sub>t</sub>(θ) · Â<sub>t</sub> = <strong>'+fmt(raw,3)+'</strong>');
  writeHTML("ppoClipped",'clip(r<sub>t</sub>, 1−ε, 1+ε) · Â<sub>t</sub> = <strong>'+fmt(clipped,3)+'</strong>');
  writeHTML("ppoRange",'Clip interval [<strong>'+fmt(lower,2)+'</strong>, <strong>'+fmt(upper,2)+'</strong>]; clipped ratio = <strong>'+fmt(clippedRatio,2)+'</strong>.');
  writeHTML("ppoObjective",'L<sup>CLIP</sup> = <strong>'+fmt(objective,3)+'</strong>');
  writeHTML("ppoLoss",'Actor loss for minimization = <strong>'+fmt(-objective,3)+'</strong>');
  let insight="Advantage is zero, so both surrogate terms are zero.";
  if (advantage>0) insight=ratio>upper
    ? "Positive Advantage and r_t above 1+ε: clipping stops the objective from increasing further when this action probability is pushed too high."
    : "Positive Advantage encourages a higher action probability; after r_t passes 1+ε, the clipped objective becomes flat.";
  if (advantage<0) insight=ratio<lower
    ? "Negative Advantage and r_t below 1−ε: clipping stops the objective from increasing further when this action probability is pushed too low."
    : "Negative Advantage discourages this action; below r_t = 1−ε, the clipped objective becomes flat.";
  write("ppoExplain",insight);
  byId("ppoPositiveChart").innerHTML=renderPPOChart(1,ratio,lower,upper,advantage);
  byId("ppoNegativeChart").innerHTML=renderPPOChart(-1,ratio,lower,upper,advantage);
  byId("ppoPositiveCard").classList.toggle("is-selected",advantage>0);
  byId("ppoNegativeCard").classList.toggle("is-selected",advantage<0);
}
bind(ppoIds,updatePPO); updatePPO();

function typesetLabMath() {
  const root=document.querySelector(".lab-extension-panels");
  if(!root) return;
  const typeset=()=>window.MathJax?.typesetPromise?.([root]).catch((error)=>console.warn("MathJax typesetting failed:",error));
  if(window.MathJax?.startup?.promise) window.MathJax.startup.promise.then(typeset).catch((error)=>console.warn("MathJax startup failed:",error));
  else window.addEventListener("load",typeset,{once:true});
}
typesetLabMath();

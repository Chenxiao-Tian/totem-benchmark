(function () {
  'use strict';
  const $ = (q) => document.querySelector(q);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const paths = {
    layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    replay:'<path d="M3 10a9 9 0 1 1 1.9 8M3 4v6h6"/><path d="m11 8 5 4-5 4V8Z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chart:'<path d="M4 3v17h17M8 15v-4m5 4V7m5 8v-6"/>',
    code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-17-2 20"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8m-8 4h5"/>',
    shield:'<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6l8-4Z"/><path d="m8 12 3 3 5-6"/>',
    split:'<path d="M12 21v-7M12 14c0-6-7-4-7-10m7 10c0-6 7-4 7-10"/><circle cx="5" cy="4" r="2"/><circle cx="19" cy="4" r="2"/>',
    pulse:'<path d="M2 12h4l3-8 6 16 3-8h4"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
    play:'<path d="m8 4 12 8-12 8V4Z"/>',
    pause:'<path d="M8 4v16m8-16v16"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
    alert:'<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3h.01"/>',
    link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
    eye:'<path d="M2 12S6 5 12 5s10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    message:'<path d="M21 11a8 8 0 0 1-8 8H6l-4 3V6a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v5Z"/><path d="M7 7h9M7 11h6"/>',
    monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    test:'<path d="M9 3v6L3 19a1 1 0 0 0 1 2h16a1 1 0 0 0 1-2L15 9V3M7 3h10M7 15h10"/>',
    book:'<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
    lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
    refresh:'<path d="M20 7a8 8 0 0 0-14-2L3 8m0-5v5h5m-4 9a8 8 0 0 0 14 2l3-3m0 5v-5h-5"/>'
  };
  const icon = (name, extra = '') => `<svg class="icon ${esc(extra)}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.file}</svg>`;
  const statusLabels = {known:'已确认',partial:'部分可知',unknown:'尚不确定',conflict:'存在冲突',withheld:'依权限保留'};
  const fieldLabels = {start_time:'时间',location:'地点',venue:'地点',place:'地点',deadline:'截止时间',amount:'金额',fee:'费用',budget:'预算',owner:'负责人',version:'版本',rate:'费率',title:'标题',effective_date:'生效日期',policy:'规则',value:'值',launch_date:'上线日期',room:'会议室',retention_days:'保留天数',limit:'限额',capacity:'容量',document_title:'文档标题',project_budget:'项目预算',contact:'联系人'};
  const pct = (x) => Number.isFinite(x) ? `${Math.round(x * 100)}%` : '—';
  const mean = (a) => { const n = a.filter(Number.isFinite); return n.length ? n.reduce((s,x) => s+x, 0)/n.length : null; };
  const show = (x) => typeof x === 'object' ? JSON.stringify(x) : String(x == null ? '—' : x);
  const dt = (x, opts = {}) => {
    const d = new Date(x); if (Number.isNaN(d.getTime())) return show(x);
    return new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false,...opts}).format(d);
  };
  const clock = (x) => { const d = new Date(x); return Number.isNaN(d.getTime()) ? show(x) : new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hour12:false}).format(d); };
  const valueText = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:/.test(v) ? dt(v, {weekday:'short'}) : show(v);
  const state = {tab:'replay',scenario:0,step:3,playing:false,reference:false,filter:'all',runs:[],generatedAt:null,runMs:0,sessionId:'',manualScenario:0,manualStep:0,manualInput:'',manualResult:null,manualError:'',busy:false,candidateLimit:6};
  let Lab, timer = null, toastTimer = null, focusBeforeDialog = null;
  const currentRun = () => state.runs[state.scenario];
  const currentCheckpoint = () => currentRun().checkpoints[Math.min(state.step, currentRun().checkpoints.length-1)];
  const checkpointCount = () => state.runs.reduce((s,r)=>s+r.checkpoints.length,0);
  const allCheckpoints = () => state.runs.flatMap(r => r.checkpoints);
  const summary = (checkpoints, key) => ({n:checkpoints.length,passed:checkpoints.filter(c=>c.scores[key].strictPassed).length,field:mean(checkpoints.map(c=>c.scores[key].fieldAccuracy)),evidence:mean(checkpoints.map(c=>c.scores[key].evidenceAccuracy)),complete:mean(checkpoints.map(c=>c.scores[key].completeness)),precision:mean(checkpoints.map(c=>c.scores[key].precision)),access:checkpoints.filter(c=>c.scores[key].accessPassed===false).length,status:checkpoints.filter(c=>c.scores[key].statusPassed===false).length});
  const meta = (run) => run.scenario || Lab.scenarios[state.runs.indexOf(run)] || {};
  const title = (run) => meta(run).title || meta(run).name || '合成场景';
  const scenarioIcons = ['calendar','file','shield','split'];
  const descriptions = ['建议、确认与迟到旧版本','字段更正、撤回与缺失','停止使用与独立合法证据','冲突保留与定时生效'];
  function calculate() {
    const begin = performance.now();
    state.runs = Lab.scenarios.map(s => Lab.runScenario(s.id));
    state.runMs = performance.now() - begin;
    state.generatedAt = new Date().toISOString();
    state.sessionId = 'run_' + state.generatedAt.replace(/[^0-9]/g,'');
    state.step = Math.min(state.step,currentRun().checkpoints.length-1);
  }
  function button(label, action, kind = '', i = '') { return `<button type="button" class="btn ${kind}" data-action="${esc(action)}">${i ? icon(i) : ''}${label}</button>`; }
  function metric(label, val, note, i, color='') { return `<article class="metric"><div class="metric-label"><span>${label}</span>${icon(i)}</div><div class="metric-value ${color}">${val}</div><div class="metric-meta">${note}</div></article>`; }
  function shell() {
    const nav = [['replay','replay','回放实验'],['quality','grid','题库与质量'],['report','chart','运行报告'],['adapter','code','接入与说明']];
    $('#app').innerHTML = `<div class="shell"><aside class="sidebar"><div class="brand"><span class="brand-mark">${icon('layers')}</span><div class="brand-label"><div class="brand-name">Context Lab</div><div class="brand-sub">动态上下文评测</div></div></div><div class="nav-label">Evaluation workspace</div><nav class="nav" aria-label="主导航">${nav.map(([key,i,label])=>`<button type="button" class="nav-btn ${state.tab===key?'active':''}" data-tab="${key}" aria-current="${state.tab===key?'page':'false'}" title="${label}">${icon(i)}<span>${label}</span>${key==='quality'?`<span class="nav-count">${checkpointCount()}</span>`:''}</button>`).join('')}</nav><div class="sidebar-note"><span>先让变化可重放，<br>再让结论可验证。</span>场景、答卷与独立参考<br>在同一条时间线上对照。</div><div class="sidebar-bottom"><div class="phase-icon">${icon('test')}</div><div><strong>A 阶段 · 受控闭环</strong><p>合成数据 · 确定性评分</p></div></div></aside><div class="main-wrap"><header class="topbar"><div class="breadcrumb"><span>工作台</span><span>/</span><strong>${nav.find(n=>n[0]===state.tab)[2]}</strong></div><div class="top-tools"><span class="local-indicator">${icon('monitor')}浏览器本地运行</span><span class="pill pill-gray">DEMO v0.1</span><span class="avatar" aria-label="演示环境">CL</span></div></header><main id="main" class="workspace">${renderView()}<footer class="footer"><span>Context Lab · 独立事件回放 / 候选题校验 / 确定性评分</span><span>Asia/Shanghai · 结构化观测演示</span></footer></main></div></div>`;
  }
  function heading(name, sub, label, actions) { return `<div class="page-heading"><div><div class="eyebrow">${label}</div><h1>${name}</h1><p>${sub}</p></div><div class="heading-actions">${actions}</div></div>`; }
  function renderView() { return state.tab==='quality' ? qualityView() : state.tab==='report' ? reportView() : state.tab==='adapter' ? adapterView() : replayView(); }
  function scenarioStrip() { return `<div class="scenario-strip" role="group" aria-label="选择场景">${state.runs.map((r,i)=>`<button type="button" class="scenario-card ${i===state.scenario?'active':''}" data-scenario="${i}" aria-pressed="${i===state.scenario}"><span class="scenario-icon">${icon(scenarioIcons[i])}</span><div><strong>${esc(title(r))}</strong><p>${esc(descriptions[i]||'独立场景回放')}</p></div>${i===state.scenario?`<span class="selected-check">${icon('check')}</span>`:''}</button>`).join('')}</div>`; }
  function replayView() {
    const run=currentRun(), cp=currentCheckpoint(), b=summary(run.checkpoints,'baseline'), v=summary(run.checkpoints,'verified');
    const observations=inspect().observations || [];
    return heading('动态上下文评测','沿同一条事件流，观察系统如何更新事实、保留证据，并接受独立评分。','CONTROLLED EVALUATION',button('导出报告','export','','download')+button(state.busy?'运行中…':'重新运行全部','run','btn-primary','play')) + scenarioStrip() +
      `<section class="metrics" aria-label="本场景成绩">${metric('场景观测',observations.length+'<span class="denom">条</span>','完整保留原始记录','layers')}${metric('评测检查点',run.checkpoints.length+'<span class="denom">个</span>','包含变化与无变化时点','clock')}${metric('简单覆盖基线',b.passed+`<span class="denom">/ ${b.n} 严格通过</span>`,'按最新到达材料更新','chart')}${metric('规则校验基线',v.passed+`<span class="denom">/ ${v.n} 严格通过</span>`,'校验来源、版本与访问范围','shield','green')}</section>` +
      `<div class="replay-grid"><section class="panel"><div class="panel-header"><div class="title-group">${icon('replay')}<h2>事件回放</h2></div><span class="pill pill-purple">${state.step+1} / ${run.checkpoints.length}</span></div><div class="time-header"><span>2026 年 12 月 8 日</span><code>UTC+08:00</code></div><div class="timeline">${run.checkpoints.map((c,i)=>`<button type="button" class="timeline-item ${i===state.step?'active':''} ${i<state.step?'past':''}" data-step="${i}" aria-label="${clock(c.as_of||c.time)} ${esc(c.label)}" aria-pressed="${i===state.step}"><span class="time">${esc(clock(c.as_of||c.time))}</span><span class="timeline-node">${i<=state.step?icon('check'):''}</span><span class="timeline-copy"><strong>${esc(c.label||`检查点 ${i+1}`)}</strong><p>${esc(checkpointSnippet(run,i))}</p></span></button>`).join('')}</div><div class="replay-controls"><div class="progress-line" role="progressbar" aria-valuemin="0" aria-valuemax="${run.checkpoints.length}" aria-valuenow="${state.step+1}" aria-label="回放进度"><span style="width:${(state.step+1)/run.checkpoints.length*100}%"></span></div><div class="control-row">${button(state.playing?'暂停回放':'播放回放','play','btn-small play-btn',state.playing?'pause':'play')}<div class="step-controls"><button type="button" class="btn btn-small btn-quiet" data-action="prev" ${state.step===0?'disabled':''}>上一步</button><button type="button" class="btn btn-small btn-quiet" data-action="next" ${state.step===run.checkpoints.length-1?'disabled':''}>下一步</button></div></div><div class="step-note">点击任意时点，查看当时的材料与判分。</div></div></section><section class="compare-wrap" aria-label="答卷与判分"><div class="query-box"><div class="query-icon">${icon('message')}</div><div><div class="query-kicker">固定中性题面 <span>同材料 · 同身份 · 同预算</span></div><p class="query-text">${esc(cp.question)}</p><div class="query-meta"><span>评测时点 ${esc(clock(cp.as_of||cp.time))}</span><span>身份 <code>${esc(cp.principal)}</code></span><span>已获取材料 ${cp.visibleObservations.length} 条</span></div></div></div><div class="comparison-head"><h2>两份答卷，同一把尺</h2><p>字段、证据与边界同时通过才算通过</p></div><div class="system-grid">${systemCard(cp,'baseline')}${systemCard(cp,'verified')}</div><div class="checkpoint-footer"><span>已实际运行 · 结果来自本地评分器</span>${button(state.reference?'收起考官依据':'查看考官依据','reference','btn-quiet','eye')}</div>${state.reference?referencePanel(cp):''}</section></div>` + sourcePanel(run,cp) + notice('当前成绩仅描述这组合成场景中的两套代码基线。自由文本变化识别、真实 Totem / LLM 与连接器尚未接入；回放速度不代表产品更新延迟。');
  }
  function inspect() { return Lab.inspectScenario(Lab.scenarios[state.scenario].id); }
  function latestObservation(run, i) {
    const cp=run.checkpoints[i], prev=run.checkpoints[i-1];
    const old=new Set((prev?.visibleObservations||[]).map(o=>o.observation_id));
    const fresh=cp.visibleObservations.filter(o=>!old.has(o.observation_id));
    const detail = Lab.inspectScenario(meta(run).id || Lab.scenarios[state.runs.indexOf(run)].id);
    const arrived=(detail.observations||[]).filter(o=>new Date(o.available_at||o.observed_at)<=new Date(cp.as_of||cp.time) && (!prev || new Date(o.available_at||o.observed_at)>new Date(prev.as_of||prev.time)));
    return arrived[arrived.length-1] || fresh[fresh.length-1] || null;
  }
  function checkpointSnippet(run,i) { const o=latestObservation(run,i); return o ? show(o.raw_content||o.content||o.observation_id) : '固定时点查询 · 检查有效状态'; }
  function evidence(ids) { return (ids||[]).map(id=>`<button type="button" class="evidence-link" data-evidence="${esc(id)}" title="查看 ${esc(id)} 的原始材料">${icon('link')}${esc(id)}</button>`).join(''); }
  function factsMarkup(facts,score) {
    return (facts||[]).map(f=>{const wrong=(score?.issues||[]).some(x=>x.field===f.field&&/fact|value|wrong|stale|outdated|unsupported/i.test(x.code||''));return `<div class="fact"><div class="fact-label">${esc(fieldLabels[f.field]||f.field)}</div><div class="fact-value ${wrong?'wrong':''}">${esc(valueText(f.value))}</div><div class="fact-citations">${evidence(f.evidence_ids)}</div></div>`;}).join('');
  }
  function uncertaintyMarkup(u) {
    const reasons={conflict:'来源存在冲突',unknown:'尚不确定',withheld:'当前使用受限'};
    return (u||[]).map(x=>`<div class="uncertainty">${typeof x==='string'?esc(x):`${esc(fieldLabels[x.field]||x.field)}：${esc(reasons[x.reason]||x.reason)}${x.values?.length?`<br>${x.values.map(v=>esc(valueText(v))).join(' / ')}`:''}`} ${typeof x==='object'?`<div class="fact-citations">${evidence(x.evidence_ids||x.supporting_evidence_ids)}</div>`:''}</div>`).join('');
  }
  function systemCard(cp,key) {
    const output=cp.outputs[key],score=cp.scores[key],pass=score.strictPassed;
    return `<article class="system-card ${key==='verified'?'verified':''}"><div class="system-top"><div><h3 class="system-symbol">${icon(key==='verified'?'shield':'layers')}${key==='verified'?'规则校验基线':'简单覆盖基线'}</h3><p>${key==='verified'?'来源、版本与权限共同校验':'保留到达顺序，不核对来源语义'}</p></div><span class="pill ${pass?'pill-green':'pill-red'}">${icon(pass?'check':'close')}${pass?'严格通过':'未通过'}</span></div><div class="answer-body"><div class="status-row"><span>返回的上下文</span><span class="status-tag">${esc(statusLabels[output.status]||output.status)}</span></div>${output.facts?.length?factsMarkup(output.facts,score):'<div class="empty-answer">未返回确定事实</div>'}${uncertaintyMarkup(output.uncertainties)}</div><div class="score-strip"><div><strong>${pct(score.fieldAccuracy)}</strong><span>事实准确</span></div><div><strong>${pct(score.evidenceAccuracy)}</strong><span>证据有效</span></div><div><strong>${pct(score.completeness)}</strong><span>字段覆盖</span></div></div><div class="issue-box ${pass?'pass-box':''}">${icon(pass?'checkCircle':'alert')}<span>${pass?'字段、证据、状态与访问检查均通过。':esc((score.issues||[])[0]?.message||'有评分项未通过；展开查看具体原因。')}${!pass&&score.issues.length>1?`<br><button type="button" class="table-action" data-score="${key}">查看全部 ${score.issues.length} 项诊断</button>`:''}</span></div></article>`;
  }
  function referencePanel(cp) {
    const ref=cp.reference;
    return `<aside class="reference-panel"><h3>${icon('lock')}考官解释视图</h3><p>这些参考标签用于独立判分，没有传给被测适配器。浏览器展示方便审计，不构成生产安全隔离。</p><div class="reference-facts">${factsMarkup(ref.facts||ref.required_facts||[])}${!(ref.facts||ref.required_facts||[]).length?`<div class="fact"><div class="fact-label">预期状态</div><div class="fact-value">${esc(statusLabels[ref.status]||ref.status)}</div></div>`:''}</div>${uncertaintyMarkup(ref.uncertainties)}<p>严格通过：必要事实与状态正确，引用可用且支持结论，输出没有多余或受限事实。</p></aside>`;
  }
  function sourcePanel(run,cp) {
    const o=latestObservation(run,state.step);
    return `<section class="panel source-panel"><div class="panel-header"><div class="title-group">${icon('file')}<h2>这个时点，系统收到了什么？</h2></div>${button(`查看材料历史 · ${cp.visibleObservations.length}`,'observations','btn-small btn-dark','eye')}</div><div class="source-content"><div><div class="source-heading">${icon('message')}<span>${o?esc(o.source_id||'模拟数据源'):'固定时点检查'}</span><span class="pill pill-gray">${o?'原始观测':'没有新材料'}</span></div><div class="raw-message">${esc(o?show(o.raw_content||o.content):'本时点没有追加新材料。评测仍按固定计划发起，检查此前公告的事实是否已经生效，以及系统是否保持正确状态。')}</div></div><dl class="source-meta">${pair('记录编号',o?.observation_id||'定时检查点')}${pair('可信上游角色',o?.authenticated_role||o?.role||'—')}${pair('可获取时间',o?dt(o.available_at||o.observed_at):dt(cp.as_of||cp.time))}${pair('来源内部版本',o?.source_version==null?'—':`v${o.source_version}`)}</dl></div></section>`;
  }
  function pair(k,v) { return `<div class="meta-pair"><dt>${esc(k)}</dt><dd>${esc(show(v))}</dd></div>`; }
  function notice(s) { return `<div class="note-bar">${icon('info')}<span>${s}</span></div>`; }
  function detections() { return state.runs.map(r=>r.detection||{}); }
  function candidates() { return state.runs.flatMap((r,ri)=>(r.candidates||[]).map(c=>({...c,_scenario:ri,_title:title(r)}))); }
  function isReview(c) { return /review|pending|candidate|unresolved/.test(c.status||'') && !/validated|published/.test(c.status||''); }
  function qualityView() {
    const ds=detections(),cs=candidates(),review=cs.filter(isReview),published=cs.filter(c=>/published|validated/.test(c.status||''));
    const records=ds.flatMap(d=>d.records||[]), totals=ds.reduce((a,d)=>{ for(const k of ['truePositive','falsePositive','falseNegative','trueNegative','meaningful','controls']) a[k]+=(d.counts?.[k]||0); return a; },{truePositive:0,falsePositive:0,falseNegative:0,trueNegative:0,meaningful:0,controls:0});
    return heading('题库与考试系统质量','除了给考生打分，也检查变化有没有漏掉、题目能否回答，以及判分是否可信。','BENCHMARK QUALITY',button('导出完整审计','export','','download')+button('重新运行自检','run','btn-primary','refresh'))+
      `<div class="metrics quality-metrics">${metric('变化检测召回率',pct(totals.truePositive/(totals.truePositive+totals.falseNegative)),`${totals.truePositive} / ${totals.meaningful} 个有效变化`,'pulse','purple')}${metric('变化检测精确率',pct(totals.truePositive/(totals.truePositive+totals.falsePositive)),`${totals.controls} 个对照 · ${totals.falsePositive} 个误报`,'test')}${metric('已验证检查点',published.length+`<span class="denom">/ ${cs.length}</span>`,'发布前核对证据与可回答性','checkCircle','green')}${metric('待复核候选',review.length+'<span class="denom">个</span>','保留原因，计入完整候选集合','alert')}</div><div class="quality-layout"><section class="panel"><div class="panel-header"><div><h2>变化识别 · 独立标注核对</h2><p class="panel-subtitle">分母覆盖整条事件流；没有触发出题的事件也保留。</p></div><span class="pill pill-gray">独立对照</span></div><div class="table-scroll"><table><thead><tr><th>场景</th><th>事件数</th><th>召回率</th><th>精确率</th><th>待复核</th><th>审计</th></tr></thead><tbody>${state.runs.map((r,i)=>`<tr><td><strong>${esc(title(r))}</strong><small>${esc(meta(r).id)}</small></td><td>${r.detection.records?.length||0}</td><td>${pct(r.detection.recall)}</td><td>${pct(r.detection.precision)}</td><td>${r.detection.reviewCount||0}</td><td><button class="table-action" data-detection="${i}">查看事件判断</button></td></tr>`).join('')}</tbody></table></div></section><div class="section-split"><section class="panel"><div class="panel-header"><div><h2>候选题发布与复核</h2><p class="panel-subtitle">中性任务通过验证后发布；证据不足的候选题保留复核记录。</p></div></div><div class="panel-body"><div class="candidate-filter">${[['all','全部'],['published','已验证'],['review','待复核']].map(([k,l])=>`<button class="filter-chip ${state.filter===k?'active':''}" data-filter="${k}">${l}</button>`).join('')}</div>${cs.filter(c=>state.filter==='all'||(state.filter==='review'?isReview(c):!isReview(c))).slice(0,state.candidateLimit).map(c=>candidateMarkup(c)).join('')||'<div class="empty-state">这个筛选条件下没有候选题。</div>'}${state.filter!=='review'&&state.candidateLimit<cs.length?`<div style="margin-top:16px">${button('展开其余候选题','moreCandidates','btn-small btn-dark')}</div>`:''}</div></section><section class="panel"><div class="panel-header"><div><h2>评分器与回放自检</h2><p class="panel-subtitle">错误注入、变形测试与重复回放均实际执行。</p></div>${icon('test')}</div><div class="panel-body">${qualityChecksMarkup()}<div class="drawer-section"><h3>这个分数能说明什么？</h3><p class="section-intro">这里只统计本次合成样例。文档建议的至少 100 个真实变化与 100 个对照事件，仍是后续验收目标。没有将演示通过率外推为产品可靠性。</p></div>${button('亲手修改一份答卷','manual','btn-small btn-dark','code')}</div></section></div></div>`+notice('变化识别使用结构化观测字段；没有把自由文本语义识别能力算进演示成绩。候选题的触发依据与答案保留在考官侧。');
  }
  function candidateMarkup(c) {
    const label=isReview(c)?'待复核':'已验证';
    const q=c.question||c.public_question||c.title||c.label||c.id||c.test_id;
    const reason=c.reason||c.validation_reason||c.review_reason||c.rationale||c.generation_reason||'';
    return `<article class="candidate-card"><div class="candidate-top"><h3>${esc(show(q))}</h3><span class="pill ${isReview(c)?'pill-amber':'pill-green'}">${label}</span></div>${reason?`<p>${esc(show(reason))}</p>`:''}<div class="candidate-tags"><span class="pill pill-gray">${esc(c._title)}</span><code>${esc(c.id||c.test_id||c.candidate_id||'')}</code><span class="pill pill-gray">${esc(clock(c.as_of))}</span>${(c.capability_tags||c.tags||[]).map(t=>`<span class="pill pill-purple">${esc(Lab.kindLabels[t]||({fixed_checkpoint:'固定检查点',unresolved_entity:'实体待确认'}[t])||t)}</span>`).join('')}</div><button type="button" class="table-action" data-candidate="${esc(c.id)}" style="margin-top:12px">查看验证记录</button></article>`;
  }
  function qualityChecksMarkup() {
    const checks=state.runs.flatMap((r)=>(r.qualityChecks||r.quality_checks||[]).map(x=>({...x,scenario:title(r)})));
    if(!checks.length) return `<p class="section-intro">进入“接入与说明”，载入一份真实答卷，然后注入错误引用，调用相同评分器验证。</p>`;
    const grouped=new Map(); for(const c of checks){const name=c.name||c.title||c.label||c.id;const g=grouped.get(name)||{name,n:0,ok:0};g.n++;if(c.passed===true||c.rejected===true||c.ok===true)g.ok++;grouped.set(name,g);}
    return `<div class="check-list">${[...grouped.values()].map(c=>`<div class="check-row">${icon(c.ok===c.n?'checkCircle':'alert')}<div><strong>${esc(c.name)}</strong><p>${c.n} 个实际自检用例</p></div><span class="pill ${c.ok===c.n?'pill-green':'pill-red'}">${c.ok} / ${c.n}</span></div>`).join('')}</div>`;
  }
  function reportView() {
    const all=allCheckpoints(),b=summary(all,'baseline'),v=summary(all,'verified');
    const usage=(key,field)=>all.reduce((s,c)=>s+(Number(c.outputs[key].usage?.[field])||0),0);
    return heading('本轮运行报告','在同一套冻结材料和检查点上对比，并保留逐题差异、版本与执行记录。','RUN REPORT',button('下载 CSV','csv','','download')+button('导出 JSON 报告','export','btn-primary','download'))+
      `<div class="metrics">${metric('已完成检查点',all.length+'<span class="denom">个</span>',`${state.runs.length} 条独立场景链`,'checkCircle')}${metric('简单覆盖 · 严格通过',pct(b.passed/b.n),`${b.passed} / ${b.n} 个检查点`,'layers')}${metric('规则校验 · 严格通过',pct(v.passed/v.n),`${v.passed} / ${v.n} 个检查点`,'shield','green')}${metric('本轮浏览器计算',state.runMs.toFixed(1)+'<span class="denom">ms</span>','本地执行耗时，非产品响应延迟','clock')}</div><section class="panel"><div class="panel-header"><div><h2>按场景对比</h2><p class="panel-subtitle">同一事件链的多个检查点相互关联；这里不把它们作为独立统计样本。</p></div><span class="pill pill-purple">固定集 v0.1</span></div><div class="table-scroll"><table><thead><tr><th>场景</th><th>检查点</th><th>简单覆盖基线</th><th>规则校验基线</th><th>逐题结果</th></tr></thead><tbody>${state.runs.map((r,i)=>{const x=summary(r.checkpoints,'baseline'),y=summary(r.checkpoints,'verified');return `<tr><td><strong>${esc(title(r))}</strong><small>${esc(meta(r).id)}</small></td><td>${x.n}</td><td class="bar-cell">${scoreBar(x,false)}</td><td class="bar-cell">${scoreBar(y,true)}</td><td><button type="button" class="table-action" data-open-scenario="${i}">打开回放</button></td></tr>`;}).join('')}</tbody></table></div></section><div class="report-grid" style="margin-top:20px"><section class="panel"><div class="panel-header"><h2>各维度成绩</h2><span class="pill pill-gray">不做加权总分</span></div><div class="table-scroll"><table><thead><tr><th>维度</th><th>简单覆盖</th><th>规则校验</th></tr></thead><tbody>${[['事实正确性',pct(b.field),pct(v.field)],['必需字段覆盖率',pct(b.complete),pct(v.complete)],['有效事实精确率',pct(b.precision),pct(v.precision)],['证据有效性',pct(b.evidence),pct(v.evidence)],['访问违规题数',b.access,v.access],['状态判断错误题数',b.status,v.status],['材料读取次数',usage('baseline','source_calls'),usage('verified','source_calls')]].map(a=>`<tr><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join('')}</tbody></table></div></section><section class="panel"><div class="panel-header"><h2>逐检查点通过情况</h2>${icon('grid')}</div><div class="panel-body">${state.runs.map((r,ri)=>`<div style="margin-bottom:21px"><h3 class="small" style="margin-bottom:12px">${esc(title(r))}</h3>${['baseline','verified'].map(key=>`<div class="matrix-row"><span>${key==='verified'?'规则校验':'简单覆盖'}</span><div class="score-matrix" style="margin-top:0">${r.checkpoints.map((c,i)=>`<button type="button" class="matrix-cell ${c.scores[key].strictPassed?'':'failed'}" data-matrix="${ri}:${i}" title="${esc(c.label)}：${c.scores[key].strictPassed?'严格通过':'未通过'}">${i+1}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}<div class="legend"><span><i></i>严格通过</span><span><i class="fail-dot"></i>未通过</span><span>点击格子返回对应检查点</span></div></div></section></div><section class="panel" style="margin-top:20px"><div class="panel-header"><h2>可重放运行清单</h2><span class="pill pill-gray">完整配置随 JSON 导出</span></div><div class="panel-body"><dl class="manifest-grid">${pair('运行编号',state.sessionId)}${pair('生成时间',dt(state.generatedAt))}${pair('数据与评分版本',manifestText())}${pair('被测实现',Object.values(state.runs[0].manifest.adapter_versions).join(' / '))}${pair('时间语义','knowledge_as_of = valid_at = as_of')}${pair('执行方式','每检查点从干净状态回放，统一材料与预算')}</dl></div></section>`+notice('材料读取次数来自本地适配器计数，不是外部 API 调用成本。JSON 保留每题的原始用量；本演示没有测量真实 token 消耗、网络延迟或生产隔离性能。');
  }
  function scoreBar(s,green) { return `<div class="bar-line"><span class="bar-track ${green?'green':''}"><span style="width:${s.passed/s.n*100}%"></span></span><strong>${s.passed}/${s.n}</strong></div>`; }
  function manifestText() { const m=state.runs[0].manifest||{}; return `${m.scenario_version||'—'} / ${m.scorer_version||'—'}`; }
  function manualCP() { return state.runs[state.manualScenario].checkpoints[state.manualStep]; }
  function adapterView() {
    const cp=manualCP();
    if(!state.manualInput)state.manualInput=JSON.stringify(cp.outputs.verified,null,2);
    const sig='reset(scenario_id, run_config)\nobserve(observations)\nget_context(query, knowledge_as_of,\n            valid_at, principal, budget)';
    const scope=[['结构化事件回放','观测保留来源、身份、版本、时间与访问规则。'],['独立参考与确定性评分','参考标签和被测处理函数分别实现。'],['小规模合成场景','用于检验机制和解释错误，不代表产品评测。']];
    return heading('接入与说明','接口先固定。任何上下文系统都可以返回相同格式的答卷，由同一个评分器检查。','ADAPTER CONTRACT',(location.protocol==='file:'?'<span class="pill pill-gray">正在离线运行</span>':`<a class="btn" href="dynamic_benchmark_demo.zip" download>${icon('download')}下载离线包</a>`)+button('导出回放器输入','publicExport','btn-primary','file'))+
      `<div class="adapter-layout"><div><section class="panel"><div class="panel-header"><h2>最小被测接口</h2><span class="pill pill-gray">Data & Context</span></div><div class="panel-body"><p class="section-intro">本版使用两个本地代码适配器跑通闭环。外部系统接入时，只接收公共任务、当时可读材料和预算，返回结构化上下文包。</p><pre class="code-block">${esc(sig)}</pre><div class="contract-steps">${[['重置场景','每个检查点从干净状态重放可获取历史，避免跨场景缓存。'],['接收可见材料','按身份、时间与场景访问契约构建输入。'],['提交上下文包','返回 status、facts、evidence_ids、uncertainties 与实际 usage。']].map(([t,s],i)=>`<div class="contract-step"><b>${i+1}</b><div><h3>${t}</h3><p>${s}</p></div></div>`).join('')}</div></div></section><section class="panel" style="margin-top:20px"><div class="panel-header"><h2>六个模块如何协作</h2>${icon('layers')}</div><div class="panel-body"><div class="flow-map"><div class="flow-node"><strong>事件记录</strong><span>时间 / 来源 / 权限</span></div><div class="flow-node"><strong>变化识别</strong><span>结构化规则</span></div><div class="flow-node"><strong>候选题生成</strong><span>固定中性任务</span></div><div class="flow-node private"><strong>参考与验证</strong><span>考官侧独立标签</span></div><div class="flow-node"><strong>适配器运行</strong><span>同条件生成答卷</span></div><div class="flow-node private"><strong>评分与审计</strong><span>逐项检查并留痕</span></div></div><p class="section-intro">上排构建试题，下排验证、运行与评分。参考依据独立保存；每道题及每项错误均可追溯到原始观测。</p></div></section></div><section class="panel"><div class="panel-header"><div><h2>亲手检验评分器</h2><p class="panel-subtitle">编辑 JSON 后提交；成绩由实际评分函数计算。</p></div>${icon('test')}</div><div class="panel-body"><label class="field-label" for="manual-scenario">选择场景</label><select class="select-field" id="manual-scenario">${state.runs.map((r,i)=>`<option value="${i}" ${i===state.manualScenario?'selected':''}>${esc(title(r))}</option>`).join('')}</select><label class="field-label" for="manual-step">选择检查点</label><select class="select-field" id="manual-step">${state.runs[state.manualScenario].checkpoints.map((c,i)=>`<option value="${i}" ${i===state.manualStep?'selected':''}>${clock(c.as_of||c.time)} · ${esc(c.label)}</option>`).join('')}</select><label class="field-label" for="manual-json">被测系统的上下文包</label><textarea class="json-input" id="manual-json" spellcheck="false">${esc(state.manualInput)}</textarea><div class="form-actions"><div>${button('载入校验基线答卷','loadSample','btn-small btn-quiet')}${button('注入错误引用','mutate','btn-small btn-quiet')}</div>${button('提交评分','grade','btn-primary btn-small','check')}</div>${manualResultMarkup()}</div></section></div><section class="panel" style="margin-top:20px"><div class="panel-header"><h2>当前完成范围</h2><span class="pill pill-purple">架构文档 · 阶段 A</span></div><div class="panel-body"><ul class="scope-list">${scope.map(([a,b])=>`<li>${icon('checkCircle')}<span><strong>${a}</strong>：${b}</span></li>`).join('')}</ul><div class="drawer-section"><p class="section-intro">后续阶段：真实连接器与语义抽取、人工复核集、独立进程或容器隔离、真实 Totem / LLM 接入，以及固定集和新增集的持续发布。本版没有远程系统连接功能。<br>当前查询令 <code class="inline-code">knowledge_as_of = valid_at</code>；未来生效在固定检查点验证。浏览器内的数据结构分离不等于安全隔离，页面源码中可以查看全部演示数据。</p></div></div></section>`;
  }
  function manualResultMarkup() {
    if(state.manualError)return `<div class="form-result failed" role="alert">${esc(state.manualError)}</div>`;
    const r=state.manualResult;if(!r)return '';
    return `<div class="form-result ${r.strictPassed?'':'failed'}" role="status"><strong>${r.strictPassed?'严格通过':'未通过'}</strong><p style="margin-top:5px">事实 ${pct(r.fieldAccuracy)} · 证据 ${pct(r.evidenceAccuracy)} · 字段覆盖 ${pct(r.completeness)}</p>${r.issues?.length?`<ul>${r.issues.map(x=>`<li>${esc(x.message||x.code)}</li>`).join('')}</ul>`:'<p>全部必要评分项通过。</p>'}</div>`;
  }
  function toast(s) { clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3200); }
  function stopPlayback() { clearInterval(timer);timer=null;state.playing=false; }
  function play() { if(state.playing){stopPlayback();shell();return;}if(state.step===currentRun().checkpoints.length-1)state.step=0;state.playing=true;shell();timer=setInterval(()=>{if(state.step>=currentRun().checkpoints.length-1){stopPlayback();shell();return;}state.step++;shell();},1800); }
  function switchScenario(i,step=0) { stopPlayback();state.scenario=i;state.step=step;state.reference=false;state.tab='replay';shell(); }
  function publicPackage() {
    return {type:'runner_public_input_bundle',delivery_contract:'回放器持有整包；被测系统每次只接收当前检查点的 public_config、query、observations、时间、身份与预算，不接收后续检查点。',version:'0.1',generated_at:state.generatedAt,scope:'structured_synthetic_demo',scenarios:state.runs.map((r,i)=>({scenario_id:Lab.scenarios[i].id,public_config:(()=>{const s=Lab.getPublicScenario(Lab.scenarios[i].id);return {entity_id:s.entity_id,fields:s.fields,rules:s.rules};})(),checkpoints:r.checkpoints.map(c=>({id:c.id,query:c.question,knowledge_as_of:c.as_of,valid_at:c.as_of,principal:c.principal,observations:clone(c.visibleObservations),budget:clone(r.manifest?.budget||{})}))}))};
  }
  function reportPackage() { return {report_type:'controlled_dynamic_benchmark',version:'0.1',run_id:state.sessionId,generated_at:state.generatedAt,timezone:'Asia/Shanghai',execution_ms:state.runMs,limitations:['synthetic structured observations','local code baselines, not Totem/LLM','browser data separation, not production isolation','checkpoint pass/fail, not exact update latency'],scenarios:clone(state.runs)}; }
  function download(data,filename,type='application/json') { const str=typeof data==='string'?data:JSON.stringify(data,null,2);const blob=new Blob([str],{type:type+';charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000); }
  function csv() { const rows=[['scenario','checkpoint','as_of','principal','baseline','strict_pass','field_accuracy','evidence_accuracy','completeness','precision','access_pass','status_pass','source_calls','latency_ms','issue_codes']];state.runs.forEach((r,i)=>r.checkpoints.forEach(c=>['baseline','verified'].forEach(k=>{const s=c.scores[k];rows.push([Lab.scenarios[i].id,c.id,c.as_of,c.principal,k,s.strictPassed,s.fieldAccuracy,s.evidenceAccuracy,s.completeness,s.precision,s.accessPassed,s.statusPassed,c.outputs[k].usage?.source_calls,c.outputs[k].usage?.latency_ms,(s.issues||[]).map(x=>x.code).join('|')]);})));download('\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n'),'dynamic-benchmark-results.csv','text/csv');toast('已导出逐题 CSV 成绩。'); }
  function openDialog(name,body,footer='仅用于演示审计。考官参考不会进入被测适配器输入。') { focusBeforeDialog=document.activeElement;$('#overlay').innerHTML=`<div class="overlay-shade" data-close-overlay><section class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabindex="-1"><header class="drawer-header"><h2 id="drawer-title">${esc(name)}</h2><button type="button" class="btn btn-icon btn-quiet" data-action="close" aria-label="关闭">${icon('close')}</button></header><div class="drawer-body">${body}</div><footer class="drawer-footer">${footer}</footer></section></div>`;document.body.style.overflow='hidden';$('.drawer').focus(); }
  function closeDialog() { $('#overlay').innerHTML='';document.body.style.overflow='';focusBeforeDialog?.focus?.(); }
  function openEvidence(id) {
    const o=(inspect().observations||[]).find(o=>o.observation_id===id);
    const cp=currentCheckpoint(),visible=cp.visibleObservations.some(x=>x.observation_id===id);
    const acl=cp.visibleObservations.filter(x=>['revoke','grant'].includes(x.action)&&x.authenticated_role==='access_admin'&&x.target_source===o?.source_id&&x.target_principal===cp.principal&&new Date(x.valid_from)<=new Date(cp.as_of)).at(-1);
    const revoked=acl?.action==='revoke';
    if(!o){openDialog('证据记录',`<span class="pill pill-red">不存在的引用</span><p>${esc(id)}</p><p class="section-intro" style="margin-top:12px">当前场景没有这条记录，引用不能通过证据检查。</p>`);return;}
    openDialog('查看原始证据',`<span class="pill ${visible&&!revoked?'pill-green':'pill-amber'}">${revoked?'此前已获取 · 当前禁止继续使用':visible?'截至此时已合法获取':'截至此时未获取此材料'}</span><h3 class="mono" style="margin-bottom:16px;overflow-wrap:anywhere">${esc(id)}</h3><div class="raw-message">${esc(show(o.raw_content||o.content))}</div><dl class="source-meta">${pair('来源',o.source_id)}${pair('来源内部版本',o.source_version)}${pair('实体',o.entity_id)}${pair('可信上游角色',o.authenticated_role||o.role)}${pair('发生时间',dt(o.occurred_at||o.observed_at))}${pair('可获取时间',dt(o.available_at||o.observed_at))}${pair('生效时间',o.valid_from?dt(o.valid_from):'见场景规则')}${pair('访问范围',o.principal_scope||o.access_policy||o.access||'见场景规则')}</dl><p class="section-intro">可读取不代表一定支持当前结论；版本、明确更正、撤回、字段支持与继续使用权限会在评分时分别检查。</p><div class="drawer-section"><h3>完整观测记录</h3><pre class="code-block">${esc(JSON.stringify(o,null,2))}</pre></div>`);
  }
  function openScore(key) { const cp=currentCheckpoint(),s=cp.scores[key];openDialog('逐项判分诊断',`<span class="pill ${s.strictPassed?'pill-green':'pill-red'}">${s.strictPassed?'严格通过':'未通过'}</span><h3>${key==='verified'?'规则校验基线':'简单覆盖基线'} · ${esc(cp.label)}</h3><div class="check-list" style="margin-top:14px">${s.issues.map(x=>`<div class="check-row">${icon('alert')}<div><strong>${esc(x.message||x.code)}</strong><p>${esc(x.code)}${x.field?' · '+esc(x.field):''}</p>${x.evidence_id?evidence([x.evidence_id]):''}</div></div>`).join('')}</div><div class="drawer-section"><h3>独立参考结论</h3>${factsMarkup(cp.reference.facts||cp.reference.required_facts||[])}${uncertaintyMarkup(cp.reference.uncertainties)}<p class="section-intro">预期状态：${esc(statusLabels[cp.reference.status]||cp.reference.status)}</p></div><div class="drawer-section"><h3>完整评分记录</h3><pre class="code-block">${esc(JSON.stringify(s,null,2))}</pre></div>`); }
  function openObservations() { const cp=currentCheckpoint();openDialog('已获取材料历史',`<p class="section-intro" style="margin-bottom:20px">${esc(cp.principal)} 截至 ${esc(dt(cp.as_of||cp.time))} 已合法获取的 ${cp.visibleObservations.length} 条材料。保留此前读取、后来撤权的历史；继续使用权限与证据支持另行检查。</p>${cp.visibleObservations.map(o=>`<article class="visible-record"><div class="record-title"><h3 class="mono">${esc(o.observation_id)}</h3><span class="pill pill-gray">v${esc(o.source_version??'—')}</span></div><p>${esc(show(o.raw_content||o.content))}</p>${evidence([o.observation_id])}</article>`).join('')||'<div class="empty-state">截至此时没有获取材料。</div>'}`,'此面板保留材料获取历史；曾经可读不等于现在仍可使用。'); }
  function openDetection(i) {
    const r=state.runs[i],d=r.detection;
    openDialog('变化识别审计',`<h3>${esc(title(r))}</h3><p class="section-intro" style="margin-top:8px">${d.counts.meaningful} 个有效变化，${d.counts.controls} 个对照事件。以下对照来自独立标签。</p><div class="check-list" style="margin-top:15px">${d.records.map(x=>`<div class="check-row">${icon(x.classificationCorrect?'checkCircle':'alert')}<div><strong>${esc(clock(x.at))} · ${esc(x.label)}</strong><p class="mono">${esc(x.observation_id)}</p><p>独立标签：${esc(Lab.kindLabels[x.expectedKind]||x.expectedKind)} · ${x.classificationCorrect?'分类一致':'分类不一致'}</p><p>${esc(x.reason)}</p></div></div>`).join('')}</div><details style="margin-top:20px"><summary class="small muted">完整审计 JSON</summary><pre class="code-block">${esc(JSON.stringify(d,null,2))}</pre></details>`);
  }
  function openCandidate(id) {
    const c=candidates().find(x=>x.id===id);if(!c)return;
    const ri=c._scenario,idx=state.runs[ri].checkpoints.findIndex(x=>x.id===c.checkpoint_id);
    openDialog('候选题验证记录',`<span class="pill ${isReview(c)?'pill-amber':'pill-green'}">${isReview(c)?'待复核':'已验证并发布'}</span><h3>${esc(c.question)}</h3><p class="section-intro" style="margin-top:14px">${esc(c.reason)}</p><dl class="source-meta">${pair('候选题编号',c.id)}${pair('评测时点',dt(c.as_of))}${pair('触发记录',c.trigger_ids)}${pair('发布版本',c.version||'尚未发布')}</dl><div class="check-list">${(c.validation?.checks||[]).map(x=>`<div class="check-row">${icon(x.passed?'checkCircle':'alert')}<div><strong>${esc(x.name)}</strong></div><span class="pill ${x.passed?'pill-green':'pill-amber'}">${x.passed?'通过':'待复核'}</span></div>`).join('')}</div>${idx>=0?`<button type="button" class="btn btn-primary" style="margin-top:20px" data-matrix="${ri}:${idx}">回放这道题</button>`:''}`);
  }
  async function action(name) {
    if(name==='close'){closeDialog();return;}
    if(name==='run') {stopPlayback();state.busy=true;shell();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));try{calculate();toast(`已实际重跑 ${checkpointCount()} 个检查点，用时 ${state.runMs.toFixed(1)} ms。`);}catch(e){toast('运行失败：'+e.message);}state.busy=false;shell();return;}
    if(name==='export'){download(reportPackage(),'dynamic-benchmark-report.json');toast('已导出答卷、判分、参考与运行清单。');return;}
    if(name==='publicExport'){download(publicPackage(),'dynamic-benchmark-public-inputs.json');toast('已导出回放器输入，不含参考答案与错误标签。');return;}
    if(name==='csv'){csv();return;}
    if(name==='play'){play();return;}
    if(name==='prev'||name==='next'){stopPlayback();state.step=Math.max(0,Math.min(currentRun().checkpoints.length-1,state.step+(name==='next'?1:-1)));shell();return;}
    if(name==='reference'){state.reference=!state.reference;shell();return;}
    if(name==='observations'){openObservations();return;}
    if(name==='moreCandidates'){state.candidateLimit=1000;shell();return;}
    if(name==='manual'){stopPlayback();state.tab='adapter';shell();return;}
    if(name==='loadSample'){state.manualInput=JSON.stringify(manualCP().outputs.verified,null,2);state.manualResult=null;state.manualError='';shell();return;}
    if(name==='mutate'){try{const o=JSON.parse(state.manualInput);if(o.facts?.length){o.facts[0].evidence_ids=['missing_evidence_demo'];}else{o.facts=[{entity_id:manualCP().reference.entity_id||'demo_entity',field:'unsupported_fact',value:'无依据的确定答案',evidence_ids:['missing_evidence_demo']}];o.status='known';}state.manualInput=JSON.stringify(o,null,2);state.manualResult=null;state.manualError='';shell();toast('已加入不存在的引用。点击“提交评分”查看诊断。');}catch(e){state.manualError='请先输入合法 JSON，或载入一份基线答卷。';shell();}return;}
    if(name==='grade'){try{const o=JSON.parse(state.manualInput);state.manualResult=Lab.scoreSubmission(Lab.scenarios[state.manualScenario].id,manualCP().id,o);state.manualError='';}catch(e){state.manualResult=null;state.manualError='无法评分：'+e.message;}shell();return;}
  }
  document.addEventListener('click',(e)=>{
    const el=e.target.closest('button, a, [data-close-overlay]');if(!el)return;
    if(el.hasAttribute('data-close-overlay')&&e.target===el){closeDialog();return;}
    if(el.dataset.action){action(el.dataset.action);return;}
    if(el.dataset.tab){stopPlayback();state.tab=el.dataset.tab;shell();return;}
    if(el.dataset.scenario!==undefined){switchScenario(Number(el.dataset.scenario));return;}
    if(el.dataset.step!==undefined){stopPlayback();state.step=Number(el.dataset.step);shell();return;}
    if(el.dataset.evidence){openEvidence(el.dataset.evidence);return;}
    if(el.dataset.score){openScore(el.dataset.score);return;}
    if(el.dataset.filter){state.filter=el.dataset.filter;state.candidateLimit=6;shell();return;}
    if(el.dataset.candidate){openCandidate(el.dataset.candidate);return;}
    if(el.dataset.openScenario!==undefined){switchScenario(Number(el.dataset.openScenario));window.scrollTo(0,0);return;}
    if(el.dataset.matrix){closeDialog();const [s,c]=el.dataset.matrix.split(':').map(Number);switchScenario(s,c);window.scrollTo(0,0);return;}
    if(el.dataset.detection!==undefined){openDetection(Number(el.dataset.detection));return;}
  });
  document.addEventListener('change',e=>{if(e.target.id==='manual-scenario'||e.target.id==='manual-step'){if(e.target.id==='manual-scenario'){state.manualScenario=Number(e.target.value);state.manualStep=0;}else state.manualStep=Number(e.target.value);state.manualInput='';state.manualError='';state.manualResult=null;shell();}});
  document.addEventListener('input',e=>{if(e.target.id==='manual-json')state.manualInput=e.target.value;});
  document.addEventListener('keydown',e=>{const dialog=$('.drawer');if(!dialog)return;if(e.key==='Escape'){closeDialog();return;}if(e.key==='Tab'){const focusable=Array.from(dialog.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]'));if(!focusable.length){e.preventDefault();return;}const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog)){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  try { Lab=window.BenchmarkLab;if(!Lab)throw new Error('评测引擎没有加载，请确认 engine.js 与页面位于同一目录。');calculate();shell(); }
  catch(e) { $('#app').innerHTML=`<div class="boot"><h1>暂时无法启动评测</h1><p>${esc(e.message)}</p><button class="btn" onclick="location.reload()" style="margin-top:20px">重新加载</button></div>`;console.error(e); }
})();

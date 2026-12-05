const SKILLS = window.SKILLS || [];
const CHANGELOG = window.CHANGELOG || [];
const navEl = document.getElementById('skill-nav');
const contentEl = document.getElementById('content');
const themeToggleEl = document.getElementById('theme-toggle');
const changelogToggleEl = document.getElementById('changelog-toggle');
const changelogCloseEl = document.getElementById('changelog-close');
const changelogDrawerEl = document.getElementById('changelog-drawer');
const changelogBackdropEl = document.getElementById('changelog-backdrop');
const changelogBodyEl = document.getElementById('changelog-body');

function initTheme() {
  const saved = localStorage.getItem('skills-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }

  themeToggleEl.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const isLight = current ? current === 'light' : prefersLight;
    const next = isLight ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('skills-theme', next);
  });
}

function buildPreview(isAfter) {
  const wrap = document.createElement('div');
  wrap.className = isAfter ? 'preview-good' : 'preview-bad';

  const head = document.createElement('div');
  head.className = isAfter ? 'preview-good-head' : 'preview-bad-head';

  const title = document.createElement('span');
  title.className = isAfter ? 'preview-good-title' : '';
  title.textContent = isAfter ? 'Deploy v2.4' : '🚀 Deploy v2.4!!';

  const status = document.createElement('span');
  status.className = isAfter ? 'meta' : '';
  status.textContent = isAfter ? 'Produção' : '✅ Tudo ok!';

  head.append(title, status);

  const tabs = document.createElement('div');
  tabs.className = isAfter ? 'preview-good-tabs' : 'preview-bad-tabs';
  const tabLabels = isAfter
    ? ['Resumo', 'Logs', 'Métricas', 'Variáveis']
    : ['📊 Resumo', '📜 Logs', '📈 Métricas', '⚙️ Variáveis'];

  tabLabels.forEach((label, idx) => {
    const tab = document.createElement('span');
    tab.className = isAfter
      ? `preview-good-tab${idx === 0 ? ' preview-good-tab--active' : ''}`
      : 'preview-bad-tab';
    tab.textContent = label;
    tabs.appendChild(tab);
  });

  const list = document.createElement('div');
  list.className = isAfter ? 'preview-good-list' : 'preview-bad-list';

  if (isAfter) {
    const rows = [
      ['API', 'Online', 'preview-good-ok'],
      ['Worker', 'Online', 'preview-good-ok'],
      ['Webhook', 'Falha 502', 'preview-good-err']
    ];
    for (const [name, state, cls] of rows) {
      const row = document.createElement('div');
      row.className = 'preview-good-row';
      const k = document.createElement('span');
      k.textContent = name;
      const v = document.createElement('span');
      v.className = cls;
      v.textContent = state;
      row.append(k, v);
      list.appendChild(row);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preview-good-btn';
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
      <span>Abrir logs</span>
    `;
    wrap.append(head, tabs, list, btn);
  } else {
    list.innerHTML = '<span>🟢 API: Online</span><span>🟢 Worker: Online</span><span>🔴 Webhook: Erro 502!</span>';

    const actions = document.createElement('div');
    actions.className = 'preview-bad-actions';

    const btn1 = document.createElement('button');
    btn1.type = 'button';
    btn1.className = 'preview-bad-btn';
    btn1.textContent = '👀 Ver Logs';

    const btn2 = document.createElement('button');
    btn2.type = 'button';
    btn2.className = 'preview-bad-btn';
    btn2.textContent = '📋 Abrir Logs';

    actions.append(btn1, btn2);
    wrap.append(head, tabs, list, actions);
  }

  return wrap;
}

function createComparisonCard(item) {
  const card = document.createElement('article');
  card.className = 'comparison-card';

  const head = document.createElement('div');
  head.className = 'comparison-head';

  const rule = document.createElement('span');
  rule.className = 'rule-name';
  rule.textContent = item.rule;

  const meta = document.createElement('span');
  meta.className = 'meta';
  meta.textContent = item.meta;

  head.append(rule, meta);

  const grid = document.createElement('div');
  grid.className = 'comparison-grid';

  const beforePane = document.createElement('div');
  beforePane.className = 'pane';
  const beforeLabel = document.createElement('span');
  beforeLabel.className = 'pane-label pane-label--before';
  beforeLabel.textContent = 'Sem a skill';

  const afterPane = document.createElement('div');
  afterPane.className = 'pane';
  const afterLabel = document.createElement('span');
  afterLabel.className = 'pane-label pane-label--after';
  afterLabel.textContent = 'Com a skill';

  if (item.kind === 'preview') {
    beforePane.append(beforeLabel, buildPreview(false));
    afterPane.append(afterLabel, buildPreview(true));
  } else {
    const contentClass = item.kind === 'code' ? 'pane-code' : 'pane-text';
    const beforeBody = document.createElement(item.kind === 'code' ? 'pre' : 'p');
    beforeBody.className = contentClass;
    beforeBody.textContent = item.before;
    beforePane.append(beforeLabel, beforeBody);

    const afterBody = document.createElement(item.kind === 'code' ? 'pre' : 'p');
    afterBody.className = contentClass;
    afterBody.textContent = item.after;
    afterPane.append(afterLabel, afterBody);
  }

  grid.append(beforePane, afterPane);
  card.append(head, grid);
  return card;
}

function renderNav(activeId) {
  navEl.innerHTML = '';
  for (const skill of SKILLS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-btn';
    btn.textContent = skill.name;
    btn.setAttribute('aria-selected', String(skill.id === activeId));
    btn.addEventListener('click', () => selectSkill(skill.id));
    navEl.appendChild(btn);
  }
}

function renderChangelog() {
  changelogBodyEl.innerHTML = '';
  for (const entry of CHANGELOG) {
    const article = document.createElement('article');
    article.className = 'changelog-entry';

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = entry.date;

    const title = document.createElement('h3');
    title.className = 'changelog-title';
    title.textContent = entry.title;

    const text = document.createElement('p');
    text.className = 'changelog-text';
    text.textContent = entry.text;

    article.append(meta, title, text);
    changelogBodyEl.appendChild(article);
  }
}

function openChangelog() {
  changelogBackdropEl.hidden = false;
  changelogDrawerEl.hidden = false;
  changelogToggleEl.setAttribute('aria-expanded', 'true');
  changelogCloseEl.focus();
}

function closeChangelog() {
  if (changelogDrawerEl.hidden) return;
  changelogBackdropEl.hidden = true;
  changelogDrawerEl.hidden = true;
  changelogToggleEl.setAttribute('aria-expanded', 'false');
  changelogToggleEl.focus();
}

function initChangelog() {
  renderChangelog();
  changelogToggleEl.addEventListener('click', openChangelog);
  changelogCloseEl.addEventListener('click', closeChangelog);
  changelogBackdropEl.addEventListener('click', closeChangelog);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeChangelog();
  });
}

function selectSkill(skillId) {
  const skill = SKILLS.find((s) => s.id === skillId) || SKILLS[0];
  if (!skill) return;

  window.location.hash = skill.id;
  renderNav(skill.id);
  contentEl.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'skill-header';
  const title = document.createElement('h2');
  title.textContent = skill.name;
  const summary = document.createElement('p');
  summary.className = 'meta';
  summary.textContent = skill.summary;
  header.append(title, summary);

  const compSection = document.createElement('section');
  compSection.className = 'section';
  const compList = document.createElement('div');
  compList.className = 'comparisons';
  for (const item of skill.comparisons) {
    compList.appendChild(createComparisonCard(item));
  }
  compSection.append(compList);

  const mdSection = document.createElement('section');
  mdSection.className = 'section';

  const mdBox = document.createElement('div');
  mdBox.className = 'markdown-box';

  const copyIcon = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  `;
  const checkIcon = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  `;

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'copy-btn';
  copyBtn.setAttribute('aria-label', 'Copiar Markdown');
  copyBtn.innerHTML = copyIcon;

  const pre = document.createElement('pre');
  pre.className = 'raw-markdown';
  const code = document.createElement('code');
  code.textContent = skill.markdown;
  pre.appendChild(code);

  mdBox.append(copyBtn, pre);
  mdSection.append(mdBox);
  contentEl.append(header, mdSection, compSection);

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(skill.markdown);
      copyBtn.innerHTML = checkIcon;
      setTimeout(() => {
        copyBtn.innerHTML = copyIcon;
      }, 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  });
}

initTheme();
initChangelog();
const initialId = window.location.hash.replace('#', '') || 'linguistic-economy';
selectSkill(initialId);

import './style.css'

const groups = [
  {
    name: 'Foundations',
    key: 'foundations',
    color: '#d99a22',
    icon: 'filter',
    items: [
      { mark: 'MIT', title: 'The Missing Semester', url: 'missing.csail.mit.edu', type: 'Docs', color: '#202631' },
      { mark: 'Git', title: 'Pro Git Book', url: 'git-scm.com', type: 'Book', color: '#f14e32' },
      { mark: 'CS50', title: 'CS50x Harvard', url: 'harvard.edu', type: 'Course', color: '#a70b15' },
      { mark: 'GNU', title: 'GNU Bash Manual', url: 'gnu.org', type: 'Docs', color: '#313947' },
    ],
  },
  {
    name: 'Web Development',
    key: 'web',
    color: '#23b9e7',
    icon: 'window',
    items: [
      { mark: 'MDN', title: 'MDN Web Docs', url: 'developer.mozilla.org', type: 'Docs', color: '#0879e9' },
      { mark: 'JS', title: 'The Modern JS Tutorial', url: 'javascript.info', type: 'Book', color: '#eed52e' },
      { mark: 'TW', title: 'Tailwind CSS Docs', url: 'tailwindcss.com', type: 'Course', color: '#2da9c7' },
    ],
  },
  {
    name: 'Networking & OS',
    key: 'network',
    color: '#7654ed',
    icon: 'network',
    items: [
      { mark: 'B', title: "Beej's Guide to Networking", url: 'beej.us', type: 'Docs', color: '#7547f1' },
      { mark: 'LPI', title: 'Linux Programming Interface', url: 'man7.org', type: 'Book', color: '#13884f' },
      { mark: 'OS', title: 'Operating Systems: Three Easy Pieces', url: 'wisc.edu', type: 'Book', color: '#8632dd' },
      { mark: 'LJ', title: 'Linux Journey', url: 'linuxjourney.com', type: 'Docs', color: '#28a745' },
      { mark: 'WS', title: 'Wireshark Documentation', url: 'wireshark.org', type: 'Docs', color: '#1679a7' },
      { mark: 'CCNA', title: 'Cisco Networking Academy', url: 'netacad.com', type: 'Course', color: '#049fd9' },
      { mark: 'NM', title: 'NanangMrk', url: 'https://www.youtube.com/@NanangMrk', type: 'Video Course', color: '#ff0000' },
      { mark: 'BH', title: 'Bilhanet', url: 'https://www.youtube.com/@BILHANET', type: 'Video Course', color: '#ff0000' },
      { mark: 'ASL', title: 'Adi Setiawan Linux', url: 'https://www.youtube.com/@AdiSetiawanLinux', type: 'Video Course', color: '#ff0000' },
      { mark: 'AD', title: 'Aji Diyantoro', url: 'https://www.youtube.com/@ajidiyantoro', type: 'Video Course', color: '#ff0000' },
    ],
  },
  {
    name: 'Security & CTF',
    key: 'security',
    color: '#dd3c54',
    icon: 'shield',
    items: [
      { mark: 'OTW', title: 'OverTheWire Wargames', url: 'overthewire.org', type: 'Docs', color: '#dd2f54' },
      { mark: '⌁', title: 'Web Security Academy', url: 'portswigger.net', type: 'Course', color: '#ff5b2e' },
      { mark: 'THM', title: 'TryHackMe', url: 'tryhackme.com', type: 'Course', color: '#ff5b2e' },
      { mark: 'HTB', title: 'Hack The Box', url: 'hackthebox.com', type: 'Practice', color: '#9fef00' },
      { mark: 'WG', title: 'OWASP WebGoat', url: 'owasp.org/www-project-webgoat', type: 'Practice', color: '#388e3c' },
    ],
  },
  {
    name: 'Algorithms & Practice',
    key: 'algorithms',
    color: '#18b675',
    icon: 'nodes',
    items: [
      { mark: 'NC', title: 'NeetCode Roadmap', url: 'neetcode.io', type: 'Practice', color: '#16a985' },
      { mark: 'CP', title: 'CP-Algorithms', url: 'cp-algorithms.com', type: 'Practice', color: '#1d9c91' },
    ],
  },
  {
    name: 'Databases & Backend',
    key: 'database',
    color: '#24b8e4',
    icon: 'database',
    items: [
      { mark: 'PG', title: 'PostgreSQL Documentation', url: 'postgresql.org', type: 'Docs', color: '#337fa5' },
      { mark: 'RM', title: 'Backend Developer Roadmap', url: 'roadmap.sh', type: 'Book', color: '#171b26' },
      { mark: 'SQL', title: 'Use The Index, Luke', url: 'use-the-index-luke.com', type: 'Course', color: '#1596b4' },
    ],
  },
  {
    name: 'Programming & Scripting',
    key: 'programming',
    color: '#3776ab',
    icon: 'code',
    items: [
      { mark: 'PY', title: 'Python Documentation', url: 'docs.python.org', type: 'Docs', color: '#3776ab' },
      { mark: 'FCC', title: 'freeCodeCamp', url: 'freecodecamp.org', type: 'Course', color: '#0a0a23' },
      { mark: 'GH', title: 'GitHub Skills', url: 'https://github.com', type: 'Course', color: '#24292e' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    key: 'devops',
    color: '#2496ed',
    icon: 'cloud',
    items: [
      { mark: 'DK', title: 'Docker Documentation', url: 'https://docker.com', type: 'Docs', color: '#2496ed' },
      { mark: 'AWS', title: 'AWS Skill Builder', url: 'skillbuilder.aws', type: 'Course', color: '#ff9900' },
    ],
  },
  {
    name: 'Cybersecurity Reference',
    key: 'cybersec_ref',
    color: '#d32f2f',
    icon: 'book',
    items: [
      { mark: 'NIST', title: 'NIST NICE Resources', url: 'nist.gov', type: 'Docs', color: '#1a237e' },
      { mark: 'OWASP', title: 'OWASP', url: 'owasp.org', type: 'Docs', color: '#000000' },
      { mark: 'MS', title: 'Microsoft Security 101', url: 'microsoft.github.io/Security-101', type: 'Docs', color: '#00a4ef' },
    ],
  },
  {
    name: 'Student Productivity Tools',
    key: 'productivity_tools',
    color: '#5e35b1',
    icon: 'tool',
    items: [
      { mark: 'NT', title: 'Notion', url: 'notion.com', type: 'Docs', color: '#000000' },
      { mark: 'TT', title: 'TickTick', url: 'ticktick.com', type: 'Docs', color: '#4772fa' },
      { mark: 'TD', title: 'Todoist', url: 'todoist.com', type: 'Docs', color: '#e44332' },
      { mark: 'MTD', title: 'Microsoft To Do', url: 'https://office.com', type: 'Docs', color: '#2564cf' },
      { mark: 'GC', title: 'Google Calendar', url: 'https://google.com', type: 'Docs', color: '#4285f4' },
      { mark: 'NC', title: 'Notion Calendar', url: 'https://notion.com', type: 'Docs', color: '#000000' },
      { mark: 'AD', title: 'Any.do', url: 'any.do', type: 'Docs', color: '#0084ff' },
    ],
  },  
];

function getIcon(name, size = 16) {
  const paths = {
    external: `<path d="M14 5h5v5" /><path d="m19 5-9 9" /><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />`,
    filter: `<path d="M4 5h16l-6 7v5l-4 2v-7Z" />`,
    window: `<rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 9h16" />`,
    network: `<circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="m8 8 8 8M13 7l4-1 1 4M7 13l-1 4 4 1" />`,
    shield: `<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z" /><path d="M12 7v9" />`,
    nodes: `<circle cx="6" cy="7" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="17" cy="18" r="2" /><circle cx="6" cy="18" r="2" /><path d="m8 7 8-1M8 17l7-8M8 18h7" />`,
    angle: `<path d="m5 19 3-13 11 13Z" /><path d="m8 15 5 4" />`,
    database: `<ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ''}</svg>`;
}

// State & Selector
let query = '';
let active = 'all';

const container = document.querySelector('#cards-container');
const searchInput = document.querySelector('#search-input');
const filterContainer = document.querySelector('#filter-container');

// Render kategori
function renderFilters() {
  const shortNames = {
    'Web Development': 'Web Dev',
    'Algorithms & Practice': 'Algorithms',
    'Math & CS Theory': 'Math & CS',
  };

  const buttons = [{ key: 'all', label: 'All (24)' }, ...groups.map(g => ({ key: g.key, label: shortNames[g.name] || g.name }))];

  filterContainer.innerHTML = buttons.map(btn => `
    <button
      data-filter="${btn.key}"
      class="px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
        active === btn.key
          ? 'bg-[#242c3d] border-white/25 text-white shadow'
          : 'bg-[#131823] border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20'
      }"
    >
      ${btn.label}
    </button>
  `).join('');
}

// Render card with filter & pencarian
function renderCards() {
  const normalized = query.toLowerCase().trim();
  const visible = groups
    .filter(g => active === 'all' || g.key === active)
    .map(g => ({
      ...g,
      items: g.items.filter(item => !normalized || `${item.title} ${item.url} ${item.type}`.toLowerCase().includes(normalized))
    }))
    .filter(g => g.items.length > 0);

  container.className = active !== 'all'
    ? 'mt-8 w-full max-w-xl mx-auto px-4 text-left'
    : 'mt-8 w-full px-4 sm:px-6 columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-5 text-left';

  if (!visible.length) {
    container.innerHTML = `<p class="text-center text-slate-400 py-12 text-sm">No resources match your search.</p>`;
    return;
  }

  container.innerHTML = visible.map(group => `
    <section class="break-inside-avoid mb-5 bg-[#11151f] border border-white/[0.08] rounded-xl overflow-hidden" style="--accent: ${group.color}">
      <header class="card-header px-4 py-3 border-b border-white/[0.06] flex items-center gap-2.5 text-sm font-semibold text-slate-100">
        ${getIcon(group.icon, 16)}
        <strong>${group.name}</strong>
      </header>
      <div class="p-2.5 space-y-1">
        ${group.items.map(item => `
          <a href="https://${item.url}" target="_blank" rel="noreferrer" class="flex items-center gap-3 p-2 rounded-lg hover:bg-white/[0.04] transition group">
            <span class="relative w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-[11px] font-bold overflow-hidden" style="background: ${item.color}; color: ${item.mark === 'JS' ? '#171717' : '#fff'}">
              <span>${item.mark}</span>
              <img src="https://www.google.com/s2/favicons?domain=${item.url}&sz=64" alt="" class="absolute inset-0 w-full h-full object-contain p-1.5 bg-white" onerror="this.style.display='none'" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-[13px] font-semibold text-slate-100 truncate group-hover:text-white">${item.title}</p>
              <p class="text-[11px] text-slate-500 truncate">${item.url}</p>
            </div>
            <span class="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.04] border border-white/[0.08] text-slate-400">${item.type}</span>
            <span class="shrink-0 text-slate-600 group-hover:text-slate-300 transition">${getIcon('external', 14)}</span>
          </a>
        `).join('')}
      </div>
    </section>
  `).join('');
}

// Event Listeners (Search, Filter, Cmd+K)
searchInput?.addEventListener('input', (e) => {
  query = e.target.value;
  renderCards();
});

filterContainer?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-filter]');
  if (!btn) return;
  active = btn.dataset.filter;
  renderFilters();
  renderCards();
});

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput?.focus();
  }
});

renderFilters();
renderCards();
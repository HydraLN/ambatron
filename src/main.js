import './style.css'

// Organize cards into explicit vertical columns (just like your reference screenshot!)
const columns = [
  // Column 1
  [
    {
      title: "Foundations",
      icon: "🌱",
      links: [
        { name: "The Missing Semester", url: "https://mit.edu", badge: "MIT", color: "bg-slate-900" },
        { name: "Pro Git Book", url: "https://git-scm.com", badge: "Git", color: "bg-orange-600" },
        { name: "CS50x Harvard", url: "https://harvard.edu", badge: "CS50", color: "bg-red-700" },
        { name: "GNU Bash Manual", url: "https://gnu.org", badge: "GNU", color: "bg-slate-700" },
      ]
    }
  ],
  // Column 2 (2 cards stacked tightly!)
  [
    {
      title: "Web Development",
      icon: "🌐",
      links: [
        { name: "MDN Web Docs", url: "https://mozilla.org", badge: "MDN", color: "bg-blue-600" },
        { name: "The Modern JS Tutorial", url: "https://javascript.info", badge: "JS", color: "bg-amber-500" },
        { name: "Tailwind CSS Docs", url: "https://tailwindcss.com", badge: "TW", color: "bg-sky-500" },
      ]
    },
    {
      title: "Security & CTF",
      icon: "🛡️",
      links: [
        { name: "OverTheWire Wargames", url: "https://overthewire.org", badge: "OTW", color: "bg-rose-600" },
        { name: "Web Security Academy", url: "https://portswigger.net", badge: "PS", color: "bg-orange-500" },
      ]
    }
  ],
  // Column 3
  [
    {
      title: "Networking & OS",
      icon: "🔌",
      links: [
        { name: "Beej's Guide to Networking", url: "https://beej.us", badge: "B", color: "bg-indigo-600" },
        { name: "Linux Programming Interface", url: "https://man7.org", badge: "LPI", color: "bg-emerald-700" },
        { name: "Operating Systems: Three Easy Pieces", url: "https://wisc.edu", badge: "OS", color: "bg-purple-700" },
      ]
    }
  ],
  // Column 4 (2 cards stacked tightly!)
  [
    {
      title: "Algorithms & Practice",
      icon: "🧠",
      links: [
        { name: "NeetCode Roadmap", url: "https://neetcode.io", badge: "NC", color: "bg-emerald-600" },
        { name: "CP-Algorithms", url: "https://cp-algorithms.com", badge: "CP", color: "bg-cyan-700" },
      ]
    },
    {
      title: "Math & CS Theory",
      icon: "📐",
      links: [
        { name: "3Blue1Brown", url: "https://3blue1brown.com", badge: "3B1B", color: "bg-sky-600" },
        { name: "Discrete Mathematics", url: "https://openmathbooks.org", badge: "DM", color: "bg-violet-600" },
      ]
    }
  ],
  // Column 5
  [
    {
      title: "Databases & Backend",
      icon: "🗄️",
      links: [
        { name: "PostgreSQL Documentation", url: "https://postgresql.org", badge: "PG", color: "bg-blue-800" },
        { name: "Backend Developer Roadmap", url: "https://roadmap.sh", badge: "RM", color: "bg-slate-800" },
        { name: "Use The Index, Luke", url: "https://use-the-index-luke.com", badge: "SQL", color: "bg-teal-600" },
      ]
    }
  ]
];

const container = document.querySelector('#cards-container');

container.innerHTML = columns.map(column => `
  <div class="flex flex-col gap-4">
    ${column.map(category => `
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm w-full">
        <div class="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
          <h2 class="font-bold text-sm text-slate-900 flex items-center gap-2">
            <span>${category.icon}</span> ${category.title}
          </h2>
          <span class="text-slate-400 text-xs">•••</span>
        </div>
        <div class="space-y-1">
          ${category.links.map(link => `
            <a href="${link.url}" target="_blank" class="flex items-center gap-3 p-1.5 -mx-1.5 rounded-lg hover:bg-slate-50 transition group">
              <span class="w-7 h-7 rounded-md shrink-0 ${link.color} text-white text-[11px] font-bold flex items-center justify-center">${link.badge}</span>
              <div class="min-w-0 flex-1">
                <p class="text-xs font-medium text-slate-900 truncate group-hover:text-blue-600 transition">${link.name}</p>
                <p class="text-[11px] text-slate-500 truncate">${link.url.replace(/^https?:\/\/(www\.)?/, '')}</p>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `).join('')}
  </div>
`).join('');

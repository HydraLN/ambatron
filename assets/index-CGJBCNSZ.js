(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[[{title:`Foundations`,icon:`🌱`,links:[{name:`The Missing Semester`,url:`https://mit.edu`,badge:`MIT`,color:`bg-slate-900`},{name:`Pro Git Book`,url:`https://git-scm.com`,badge:`Git`,color:`bg-orange-600`},{name:`CS50x Harvard`,url:`https://harvard.edu`,badge:`CS50`,color:`bg-red-700`},{name:`GNU Bash Manual`,url:`https://gnu.org`,badge:`GNU`,color:`bg-slate-700`}]}],[{title:`Web Development`,icon:`🌐`,links:[{name:`MDN Web Docs`,url:`https://mozilla.org`,badge:`MDN`,color:`bg-blue-600`},{name:`The Modern JS Tutorial`,url:`https://javascript.info`,badge:`JS`,color:`bg-amber-500`},{name:`Tailwind CSS Docs`,url:`https://tailwindcss.com`,badge:`TW`,color:`bg-sky-500`}]},{title:`Security & CTF`,icon:`🛡️`,links:[{name:`OverTheWire Wargames`,url:`https://overthewire.org`,badge:`OTW`,color:`bg-rose-600`},{name:`Web Security Academy`,url:`https://portswigger.net`,badge:`PS`,color:`bg-orange-500`}]}],[{title:`Networking & OS`,icon:`🔌`,links:[{name:`Beej's Guide to Networking`,url:`https://beej.us`,badge:`B`,color:`bg-indigo-600`},{name:`Linux Programming Interface`,url:`https://man7.org`,badge:`LPI`,color:`bg-emerald-700`},{name:`Operating Systems: Three Easy Pieces`,url:`https://wisc.edu`,badge:`OS`,color:`bg-purple-700`}]}],[{title:`Algorithms & Practice`,icon:`🧠`,links:[{name:`NeetCode Roadmap`,url:`https://neetcode.io`,badge:`NC`,color:`bg-emerald-600`},{name:`CP-Algorithms`,url:`https://cp-algorithms.com`,badge:`CP`,color:`bg-cyan-700`}]},{title:`Math & CS Theory`,icon:`📐`,links:[{name:`3Blue1Brown`,url:`https://3blue1brown.com`,badge:`3B1B`,color:`bg-sky-600`},{name:`Discrete Mathematics`,url:`https://openmathbooks.org`,badge:`DM`,color:`bg-violet-600`}]}],[{title:`Databases & Backend`,icon:`🗄️`,links:[{name:`PostgreSQL Documentation`,url:`https://postgresql.org`,badge:`PG`,color:`bg-blue-800`},{name:`Backend Developer Roadmap`,url:`https://roadmap.sh`,badge:`RM`,color:`bg-slate-800`},{name:`Use The Index, Luke`,url:`https://use-the-index-luke.com`,badge:`SQL`,color:`bg-teal-600`}]}]],t=document.querySelector(`#cards-container`);t.innerHTML=e.map(e=>`
  <div class="flex flex-col gap-4">
    ${e.map(e=>`
      <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm w-full">
        <div class="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
          <h2 class="font-bold text-sm text-slate-900 flex items-center gap-2">
            <span>${e.icon}</span> ${e.title}
          </h2>
          <span class="text-slate-400 text-xs">•••</span>
        </div>
        <div class="space-y-1">
          ${e.links.map(e=>`
            <a href="${e.url}" target="_blank" class="flex items-center gap-3 p-1.5 -mx-1.5 rounded-lg hover:bg-slate-50 transition group">
              <span class="w-7 h-7 rounded-md shrink-0 ${e.color} text-white text-[11px] font-bold flex items-center justify-center">${e.badge}</span>
              <div class="min-w-0 flex-1">
                <p class="text-xs font-medium text-slate-900 truncate group-hover:text-blue-600 transition">${e.name}</p>
                <p class="text-[11px] text-slate-500 truncate">${e.url.replace(/^https?:\/\/(www\.)?/,``)}</p>
              </div>
            </a>
          `).join(``)}
        </div>
      </div>
    `).join(``)}
  </div>
`).join(``);
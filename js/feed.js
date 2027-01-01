document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  if (page === "news" && window.SANKI_CONFIG) {
    const cfg = window.SANKI_CONFIG, box = document.getElementById("newsFeed");
    const items = [];
    const upSong = (cfg.releases || []).find(r => r.status === "upcoming");
    if (upSong) items.push({
      tag: "Upcoming Song", date: "Official Announcement",
      title: upSong.title + " — Dropping Any Time",
      body: (upSong.desc || upSong.description || "") + "\n\nThe next song by Indian rapper Tera Sanki, " + upSong.title + " is coming soon. The release news will appear here first.",
      img: upSong.poster ? "assets/images/music/" + upSong.poster + ".svg" : "",
      link: upSong.youtube || "music.html", cta: upSong.youtube ? "Watch on YouTube" : "View on Music page"});
    (cfg.news || []).forEach(n => items.push({
      tag: n.tag || "News", date: n.date || "", title: n.title || "",
      body: n.body || "", img: n.img || "", link: n.link || "", cta: n.cta || "Aur padho"}));
    box.innerHTML = items.map(n => `<article class="news-article">
      <span class="news-tag">${esc(n.tag)}</span>
      <h2>${esc(n.title)}</h2>
      <p class="news-byline">Tera Sanki • Official News${n.date ? " • " + esc(n.date) : ""}</p>
      ${n.img ? `<img src="${esc(n.img)}" alt="${esc(n.title)}" loading="lazy">` : ""}
      ${String(n.body).split(/\n+/).filter(Boolean).map(t => `<p>${esc(t)}</p>`).join("")}
      ${n.link ? `<a class="btn" href="${esc(n.link)}" ${String(n.link).startsWith("http") ? 'target="_blank"' : ""}>${esc(n.cta)}</a>` : ""}
      </article>`).join("");
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"ItemList",
      "itemListElement": items.map((n,i)=>({"@type":"ListItem","position":i+1,
        "item":{"@type":"NewsArticle","headline":n.title,"description":String(n.body).slice(0,200),
        "author":{"@type":"Person","name":"Tera Sanki","jobTitle":"Indian Rapper"},
        "publisher":{"@type":"Organization","name":"Tera Sanki"}}}))});
    document.head.appendChild(ld);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "").replace(".html", "");
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  if (page === "lyrics" && window.SANKI_CONFIG) {
    const items = window.SANKI_CONFIG.lyrics || [];
    const box = document.getElementById("lyricsFeed");
    if (!items.length) {
      const songs=(window.SANKI_CONFIG.releases||[]);
      box.innerHTML = songs.map(n=>`<article class="news-article"><span class="news-tag">${n.status==="upcoming"?"Upcoming Song":"Song"}</span>
        <h2>${esc(n.title)} Lyrics</h2><p class="news-byline">Tera Sanki • Official Lyrics</p>
        <p class="sub">Lyrics jald yahan aayenge.</p></article>`).join("");
      return;
    }
    box.innerHTML = items.map(n => `<article class="news-article lyrics-article">
      <span class="news-tag">Lyrics</span><h2>${esc(n.title)} Lyrics</h2>
      <p class="news-byline">Tera Sanki${n.artist ? " • " + esc(n.artist) : ""} • Official Lyrics</p>
      ${n.img ? `<img src="${esc(n.img)}" alt="${esc(n.title)}" loading="lazy">` : ""}
      <div class="lyrics-body">${String(n.body || "").split(/\n/).map(t => t.trim() ? `<p>${esc(t)}</p>` : "<br>").join("")}</div>
      ${n.link ? `<a class="btn" href="${esc(n.link)}" target="_blank">Watch on YouTube</a>` : ""}
      </article>`).join("");
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({"@context":"https://schema.org","@type":"ItemList",
      "itemListElement": items.map((n,i)=>({"@type":"ListItem","position":i+1,
        "item":{"@type":"MusicComposition","name":n.title,
        "composer":{"@type":"Person","name":"Tera Sanki","jobTitle":"Indian Rapper"},
        "lyrics":{"@type":"CreativeWork","text":String(n.body || "").slice(0,5000)}}}))});
    document.head.appendChild(ld);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "").replace(".html", "");
  if (page !== "beats") return;
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const chat = document.createElement("div"); chat.className = "bargain-chat";
  chat.innerHTML = `<div class="bc-head"><b>Rodax</b><span>Sanki Beats</span><button class="bc-close">✕</button></div>
    <div class="bc-body"></div>
    <div class="bc-quick"><button data-q="discount">Any discount?</button><button data-q="student">I am a student</button><button data-q="final">Final price?</button></div>`;
  document.body.appendChild(chat);
  const body = chat.querySelector(".bc-body");
  let beat = {title:"", price:0}, round = 0;
  const say = (t, me) => { const d = document.createElement("div"); d.className = "bc-msg" + (me ? " me" : ""); d.textContent = t; body.appendChild(d); body.scrollTop = body.scrollHeight; };
  const openChat = (title, price) => {
    beat = {title, price: Number(price) || 0}; round = 0; body.innerHTML = "";
    chat.classList.add("open");
    say("Hey! " + title + (beat.price ? " is priced at ₹" + beat.price + "." : " — liked it?") + " Full WAV + stems are delivered after payment. What do you think?");
  };
  document.addEventListener("click", e => { const b = e.target.closest(".beat-bargain"); if (b) openChat(b.dataset.title, b.dataset.price); });
  chat.querySelector(".bc-close").addEventListener("click", () => chat.classList.remove("open"));
  chat.querySelectorAll(".bc-quick button").forEach(b => b.addEventListener("click", () => {
    say(b.textContent, true); round++;
    if (!beat.price) { say("This is a preview beat, bro. Real beats with prices are coming soon — do not use this preview in any song."); return; }
    if (round === 1) say("For you, 5% off — ₹" + Math.round(beat.price * 0.95) + ". That is already a good deal, this beat took real work.");
    else if (round === 2) say("Okay, friend price — 10% off, ₹" + Math.round(beat.price * 0.90) + ". Use code SANKI10 at payment.");
    else say("Final offer — I cannot go beyond 15%, Sanki would lose money. ₹" + Math.round(beat.price * 0.85) + " with code SANKI15. Full WAV + stems right after payment.");
  }));
});

/* ---------- Beats page security ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "").replace(".html", "");
  if (page !== "beats") return;
  document.body.classList.add("secure-page");
  ["contextmenu","selectstart","dragstart","copy","cut"].forEach(ev =>
    document.addEventListener(ev, e => e.preventDefault()));
  document.addEventListener("keydown", e => {
    const k = e.key.toLowerCase();
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && ["i","j","c"].includes(k)) ||
        (e.ctrlKey && ["u","s","p"].includes(k)) || e.key === "PrintScreen") {
      e.preventDefault();
      document.body.classList.add("secure-blur");
      setTimeout(() => document.body.classList.remove("secure-blur"), 1600);
    }
  });
  document.addEventListener("visibilitychange", () =>
    document.body.classList.toggle("secure-blur", document.hidden));
  window.addEventListener("blur", () => document.body.classList.add("secure-blur"));
  window.addEventListener("focus", () => document.body.classList.remove("secure-blur"));
});

/* ---------- Videos / Music / Gallery / Beats feeds ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "index").replace(".html", "");
  const cfg = window.SANKI_CONFIG || {};
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const ytId = u => { const m = String(u || "").match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{6,})/); return m ? m[1] : ""; };
  const main = document.querySelector("main"); if (!main) return;
  const mount = html => {
    let sec = document.getElementById("feedMount");
    if (!sec) { sec = document.createElement("section"); sec.className = "section"; sec.id = "feedMount";
      sec.innerHTML = '<div class="container"></div>'; main.appendChild(sec); }
    sec.querySelector(".container").innerHTML = html;
    document.querySelectorAll(".sub").forEach(el => { if (/LOAD SOON/i.test(el.textContent)) el.remove(); });
  };
  if (page === "videos") {
    const rel = (cfg.releases || []).filter(r => r.youtube && r.status !== "upcoming");
    mount(`<div class="yt-feed">${rel.map(r => `<article class="yt-card">
      <div class="yt-thumb" data-yt="${ytId(r.youtube)}">
        <img src="https://i.ytimg.com/vi/${ytId(r.youtube)}/hqdefault.jpg" alt="${esc(r.title)}" loading="lazy">
        <span class="yt-play">▶</span></div>
      <div class="yt-meta"><img class="yt-avatar-img" src="data:image/jpeg;base64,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" alt="Tera Sanki">
        <div><h4>${esc(r.title)} | Tera Sanki | Official Video</h4>
        <p>Tera Sanki<br>${esc(r.desc || "Official music video")}</p></div>
        <span class="yt-dots">⋮</span></div></article>`).join("")}</div>
      <div class="yt-player" id="ytPlayer"><button class="yt-close">✕</button><div class="yt-frame"></div></div>`);
    const player = document.getElementById("ytPlayer");
    document.querySelectorAll("[data-yt]").forEach(el => el.addEventListener("click", () => {
      player.querySelector(".yt-frame").innerHTML =
        `<iframe src="https://www.youtube.com/embed/${el.dataset.yt}?autoplay=1&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      player.classList.add("open");
    }));
    const close = () => { player.classList.remove("open"); player.querySelector(".yt-frame").innerHTML = ""; };
    player.querySelector(".yt-close").addEventListener("click", close);
    player.addEventListener("click", e => { if (e.target === player) close(); });
  }
  if (page === "beats") {
    const beats = (cfg.beats && cfg.beats.length) ? cfg.beats : ((cfg.sankiBeats || {}).samples || []);
    mount(`<div class="preview-banner">PREVIEW BEATS ONLY — These are demo previews. Real beats for sale are coming soon. Do not use these previews in any song.</div><div class="feed-grid">${beats.map((b, i) => `<article class="feed-card beat-card">
      <div class="beat-art"><div class="wave">${"<i></i>".repeat(28)}</div>
      <button class="beat-play" data-i="${i}">▶</button></div>
      <div class="feed-meta"><img class="yt-avatar-img" src="data:image/jpeg;base64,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" alt="Sanki Beats"><div><h4>${esc(b.title)}</h4>
      <p>${esc(b.genre)} • ${esc(b.bpm)} BPM • ${esc(b.key)}<br>30 sec preview${b.price ? " • ₹" + esc(b.price) : ""}</p></div></div>
      <div class="beat-actions">
        ${b.razorpay ? `<a class="btn beat-buy" href="${esc(b.razorpay)}" target="_blank">Buy Full Beat${b.price ? " — ₹" + esc(b.price) : ""}</a>` : ""}
        <button class="btn beat-bargain" data-title="${esc(b.title)}" data-price="${esc(b.price || "")}">Bargain</button>
      </div><p class="beat-note">Full WAV + stems download after payment.</p></article>`).join("")}</div>`);
    let audio = null, timer = null, playing = -1;
    document.querySelectorAll(".beat-play").forEach(btn => btn.addEventListener("click", () => {
      const i = Number(btn.dataset.i), b = beats[i];
      if (playing === i && audio) { audio.pause(); window.dispatchEvent(new CustomEvent("beat-stop")); btn.textContent = "▶"; playing = -1; return; }
      if (audio) audio.pause(); clearTimeout(timer);
      document.querySelectorAll(".beat-play").forEach(x => x.textContent = "▶");
      const src = b.preview && (b.preview.startsWith("http") || b.preview.startsWith("data:")) ? b.preview : "assets/music/" + encodeURIComponent(b.preview || "");
      audio = new Audio(src); audio.play().catch(() => {}); window.dispatchEvent(new CustomEvent("beat-play",{detail:{bpm:Number(b.bpm)||90}})); btn.textContent = "❚❚"; playing = i;
      timer = setTimeout(() => { if (audio) audio.pause(); btn.textContent = "▶"; playing = -1; }, 30000);
    }));
  }
  if (page === "music") {
    const rel = cfg.releases || [];
    const up = rel.find(r => r.status === "upcoming");
    const rest = rel.filter(r => r !== up);
    mount(`${up ? `<div class="upcoming-glass"><img src="assets/images/music/${esc(up.poster || "brutal")}.svg" alt="${esc(up.title)}">
      <div><span class="news-tag">Upcoming Rap Song</span><h2>${esc(up.title)}</h2>
      <p class="sub">${esc(up.desc || "Dropping any time in the first week of 2027.")}</p>
      <div class="eq">${"<i></i>".repeat(12)}</div><a class="btn glass-btn presave-btn" href="https://distrokid.com/hyperfollow/terasanki/brutal" target="_blank" rel="noopener">Pre-Save BRUTAL</a></div></div>` : ""}
      <div class="feed-grid">${rest.map((r, i) => `<article class="feed-card">
      <div class="feed-thumb square"><img src="assets/images/music/${esc(r.poster)}.svg" alt="${esc(r.title)}" loading="lazy" onerror="this.parentElement.classList.add('no-img')">
      <span class="num-badge">${String(i + 1).padStart(2, "0")}</span></div>
      <div class="feed-meta"><div><h4>${esc(r.title)}</h4><p>${esc(r.desc || "Tera Sanki")}</p>
      ${r.youtube ? `<a class="btn glass-btn" href="${esc(r.youtube)}" target="_blank">Watch</a>` : ""}
      ${r.spotify ? `<a class="btn glass-btn" href="${esc(r.spotify)}" target="_blank">Spotify</a>` : ""}</div></div></article>`).join("")}</div>`);
  }
  if (page === "gallery") {
    const imgs = ["6296503716609201499","6296503716609201500","6296503716609201501","6296503716609201502"];
    mount(`<div class="masonry">${imgs.map((n, i) => `<figure class="masonry-item">
      <img src="assets/images/gallery/${n}.jpg" alt="Tera Sanki photo ${i + 1}" loading="lazy">
      <figcaption>TERA SANKI</figcaption></figure>`).join("")}</div>
      <div class="lightbox" id="lb"><button class="lb-close">✕</button><img alt=""><p></p></div>`);
    const lb = document.getElementById("lb");
    document.querySelectorAll(".masonry-item img").forEach(img => img.addEventListener("click", () => {
      lb.querySelector("img").src = img.src; lb.classList.add("open"); }));
    lb.addEventListener("click", () => lb.classList.remove("open"));
  }
});

/* BRUTAL pre-save button — Music page */
document.addEventListener("DOMContentLoaded", () => {
  if (!location.pathname.includes("music")) return;
  const add = () => {
    const box = document.querySelector("[data-upcoming] .upcoming-info") || document.querySelector("[data-upcoming]");
    if (box && !box.querySelector(".presave-btn")) {
      const a = document.createElement("a");
      a.className = "btn glass-btn presave-btn";
      a.href = "https://distrokid.com/hyperfollow/terasanki/brutal";
      a.target = "_blank"; a.rel = "noopener"; a.textContent = "Pre-Save BRUTAL";
      box.appendChild(a);
    }
    document.querySelectorAll("main .btn").forEach(b => b.classList.add("glass-btn"));
  };
  add(); setTimeout(add, 600); setTimeout(add, 1600);
});

/* Music buttons premium icons, emoji hatao */
document.addEventListener("DOMContentLoaded", () => {
  if (!/music|index|^\/$/.test(location.pathname) && location.pathname !== "/") return;
  const icons = {
    watch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>',
    spotify:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 10.2c2.7-.8 5.5-.6 8 .7M8.3 13c2.2-.6 4.4-.4 6.4.7M8.6 15.6c1.7-.4 3.4-.3 5 .6"/></svg>',
    music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    journey:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    presave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v10m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>'
  };
  const fix = () => document.querySelectorAll("main .btn, main a").forEach(b => { if(!/explore|journey|discover|youtube|instagram|watch|spotify|pre-?save|more about/i.test(b.textContent)) return;
    if (b.dataset.iconDone) return;
    const t = b.textContent.replace(/[^\x00-\x7F]/g, "").trim();
    const key = /spotify/i.test(t) ? "spotify" : /pre-?save/i.test(t) ? "presave" : /journey/i.test(t) ? "journey" : /music/i.test(t) ? "music" : "watch";
    b.innerHTML = `<span class="btn-ic">${icons[key]}</span><span>${t}</span>`;
    b.dataset.iconDone = "1"; b.classList.add("glass-btn","red-glass-btn");
  });
  fix(); setTimeout(fix, 700); setTimeout(fix, 1800);
});

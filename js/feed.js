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
  chat.innerHTML = `<div class="bc-head"><b>Rodax</b><span>Sanki Beats dost</span><button class="bc-close">✕</button></div>
    <div class="bc-body"></div>
    <div class="bc-quick"><button data-q="discount">Discount milega?</button><button data-q="student">Student hoon bhai</button><button data-q="final">Final price bata</button></div>`;
  document.body.appendChild(chat);
  const body = chat.querySelector(".bc-body");
  let beat = {title:"", price:0}, round = 0;
  const say = (t, me) => { const d = document.createElement("div"); d.className = "bc-msg" + (me ? " me" : ""); d.textContent = t; body.appendChild(d); body.scrollTop = body.scrollHeight; };
  const openChat = (title, price) => {
    beat = {title, price: Number(price) || 0}; round = 0; body.innerHTML = "";
    chat.classList.add("open");
    say("Bhai, " + title + (beat.price ? " ka price ₹" + beat.price + " hai." : " pasand aaya?") + " Full WAV + stems payment ke baad milenge. Bol, kya soch raha hai?");
  };
  document.querySelectorAll(".beat-bargain").forEach(b => b.addEventListener("click", () => openChat(b.dataset.title, b.dataset.price)));
  chat.querySelector(".bc-close").addEventListener("click", () => chat.classList.remove("open"));
  chat.querySelectorAll(".bc-quick button").forEach(b => b.addEventListener("click", () => {
    say(b.textContent, true); round++;
    if (!beat.price) { say("Bhai is beat ka price abhi set nahi hai. Sanki ko bol, jald aa jayega."); return; }
    if (round === 1) say("Tere liye 5% off kar deta hoon — ₹" + Math.round(beat.price * 0.95) + ". Isse zyada mushkil hai bhai, beat mehnat se bana hai.");
    else if (round === 2) say("Chal dost ke naate 10% off — ₹" + Math.round(beat.price * 0.90) + ". Code: SANKI10. Payment link par ye code likh ke bhej dena.");
    else say("Bhai final hai — 15% se upar nahi ja sakta, Sanki ka nuksaan ho jayega. ₹" + Math.round(beat.price * 0.85) + " me done kar, code: SANKI15. Full WAV + stems turant milenge payment ke baad.");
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
      <div class="yt-meta"><span class="yt-avatar">TS</span>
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
    mount(`<div class="feed-grid">${beats.map((b, i) => `<article class="feed-card beat-card">
      <div class="beat-art"><div class="wave">${"<i></i>".repeat(28)}</div>
      <button class="beat-play" data-i="${i}">▶</button></div>
      <div class="feed-meta"><span class="feed-avatar sm">SB</span><div><h4>${esc(b.title)}</h4>
      <p>${esc(b.genre)} • ${esc(b.bpm)} BPM • ${esc(b.key)}<br>30 sec preview${b.price ? " • ₹" + esc(b.price) : ""}</p></div></div>
      <div class="beat-actions">
        ${b.razorpay ? `<a class="btn beat-buy" href="${esc(b.razorpay)}" target="_blank">Buy Full Beat${b.price ? " — ₹" + esc(b.price) : ""}</a>` : ""}
        <button class="btn beat-bargain" data-title="${esc(b.title)}" data-price="${esc(b.price || "")}">Bargain Karo</button>
      </div><p class="beat-note">Payment ke baad full WAV + stems download milenge.</p></article>`).join("")}</div>`);
    let audio = null, timer = null, playing = -1;
    document.querySelectorAll(".beat-play").forEach(btn => btn.addEventListener("click", () => {
      const i = Number(btn.dataset.i), b = beats[i];
      if (playing === i && audio) { audio.pause(); btn.textContent = "▶"; playing = -1; return; }
      if (audio) audio.pause(); clearTimeout(timer);
      document.querySelectorAll(".beat-play").forEach(x => x.textContent = "▶");
      const src = b.preview && (b.preview.startsWith("http") || b.preview.startsWith("data:")) ? b.preview : "assets/music/" + encodeURIComponent(b.preview || "");
      audio = new Audio(src); audio.play().catch(() => {}); btn.textContent = "❚❚"; playing = i;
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
      <div class="eq">${"<i></i>".repeat(12)}</div></div></div>` : ""}
      <div class="feed-grid">${rest.map((r, i) => `<article class="feed-card">
      <div class="feed-thumb square"><img src="assets/images/music/${esc(r.poster)}.svg" alt="${esc(r.title)}" loading="lazy" onerror="this.parentElement.classList.add('no-img')">
      <span class="num-badge">${String(i + 1).padStart(2, "0")}</span></div>
      <div class="feed-meta"><div><h4>${esc(r.title)}</h4><p>${esc(r.desc || "Tera Sanki")}</p>
      ${r.youtube ? `<a class="btn" href="${esc(r.youtube)}" target="_blank">Watch</a>` : ""}
      ${r.spotify ? `<a class="btn" href="${esc(r.spotify)}" target="_blank">Spotify</a>` : ""}</div></div></article>`).join("")}</div>`);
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

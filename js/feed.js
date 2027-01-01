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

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
      <div class="feed-meta"><img class="yt-avatar-img" src="data:image/jpeg;base64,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" alt="Sanki Beats"><div><h4>${esc(b.title)}</h4>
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

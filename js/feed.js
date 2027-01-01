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

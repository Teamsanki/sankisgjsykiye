document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* ---------- VIDEOS: YouTube jaisi feed ---------- */
  if (page === "videos") {
    const hero = document.querySelector(".hero .container");
    if (hero) hero.querySelector(".sub").textContent = "Official videos, visuals aur behind-the-scenes — sab ek feed mein.";
    const rel = ((window.SANKI_CONFIG || {}).releases || []).filter(r => r.youtube);
    const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/); return m ? m[1] : ""; };
    const vids = rel.map(r => ({id: ytId(r.youtube), url: r.youtube, title: r.title + " — Official Video", tag: "Official Video"}));
    const sec = document.createElement("section");
    sec.className = "section feed-section";
    sec.innerHTML = `<div class="container">
      <div class="feed-chips"><button class="chip on">All</button><button class="chip">Official Video</button></div>
      <div class="feed-grid">${vids.map(v => `
        <article class="feed-card" data-tag="${esc(v.tag)}" data-url="${esc(v.url)}">
          <div class="feed-thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.title)}">
          <span class="feed-play">▶</span><span class="feed-dur">YouTube</span></div>
          <div class="feed-meta"><img class="feed-avatar sm" src="data:image/jpeg;base64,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" alt="Tera Sanki"><div><h4>${esc(v.title)}</h4><p>Tera Sanki<br>${esc(v.tag)} • YouTube par khulega</p></div></div>
        </article>`).join("")}</div></div>`;
    document.querySelector("main").appendChild(sec);
    sec.querySelectorAll(".feed-card").forEach(card => {
      card.addEventListener("click", () => window.open(card.dataset.url, "_blank"));
    });
    sec.querySelectorAll(".chip").forEach(ch => ch.addEventListener("click", () => {
      sec.querySelectorAll(".chip").forEach(c => c.classList.remove("on")); ch.classList.add("on");
    }));
  }

  /* ---------- BEATS: feed cards + waveform preview ---------- */
  if (page === "beats" && window.SANKI_CONFIG) {
    const samples = (window.SANKI_CONFIG.sankiBeats || {}).samples || [];
    if (samples.length) {
      const sec = document.createElement("section");
      sec.className = "section feed-section";
      sec.innerHTML = `<div class="container"><div class="eyebrow">Sanki Beats</div><h2>BEAT FEED</h2>
        <div class="feed-grid">${samples.map((b, i) => `
        <article class="feed-card beat-card" data-i="${i}">
          <div class="beat-art"><div class="wave">${Array.from({length:28},(_,k)=>`<span style="height:${18+((k*37+i*13)%58)}%"></span>`).join("")}</div>
          <button class="beat-play" aria-label="Play preview">▶</button></div>
          <div class="feed-meta"><span class="feed-avatar sm">SB</span><div><h4>${esc(b.title)}</h4>
          <p>${esc(b.genre)} • ${esc(b.bpm)} BPM • ${esc(b.key)}<br>30 sec preview</p></div></div>
        </article>`).join("")}</div></div>`;
      document.querySelector("main").appendChild(sec);
      let audio = null, btn = null;
      sec.querySelectorAll(".beat-card").forEach(card => {
        const b = samples[+card.dataset.i], playBtn = card.querySelector(".beat-play");
        playBtn.addEventListener("click", () => {
          if (audio && btn === playBtn && !audio.paused) { audio.pause(); playBtn.textContent = "▶"; card.classList.remove("playing"); return; }
          if (audio) { audio.pause(); if (btn) btn.textContent = "▶"; sec.querySelectorAll(".beat-card").forEach(c=>c.classList.remove("playing")); }
          audio = new Audio("assets/music/" + encodeURIComponent(b.preview));
          btn = playBtn; playBtn.textContent = "❚❚"; card.classList.add("playing");
          audio.play().catch(()=>{});
          audio.addEventListener("timeupdate", () => { if (audio.currentTime >= 30) { audio.pause(); playBtn.textContent = "▶"; card.classList.remove("playing"); } });
          audio.addEventListener("ended", () => { playBtn.textContent = "▶"; card.classList.remove("playing"); });
        });
      });
    }
  }

  /* ---------- MUSIC: track numbers + equalizer ---------- */
  if (page === "music") {
    document.querySelectorAll("[data-release-grid] .card").forEach((card, i) => {
      const n = document.createElement("span"); n.className = "track-no";
      n.textContent = String(i + 1).padStart(2, "0"); card.prepend(n);
    });
    const up = document.querySelector(".upcoming");
    if (up) { const eq = document.createElement("div"); eq.className = "eq";
      eq.innerHTML = "<span></span>".repeat(5); up.appendChild(eq); }
  }

  /* ---------- GALLERY: lightbox ---------- */
  if (page === "gallery") {
    const box = document.createElement("div"); box.className = "lightbox";
    box.innerHTML = `<button class="lb-close" aria-label="Close">✕</button><img alt=""><p></p>`;
    document.body.appendChild(box);
    const img = box.querySelector("img"), cap = box.querySelector("p");
    document.querySelectorAll(".gallery-item").forEach(item => {
      item.addEventListener("click", () => {
        const im = item.querySelector("img");
        img.src = im.src; cap.textContent = (item.querySelector(".gallery-caption") || {}).textContent || "";
        box.classList.add("open");
      });
    });
    box.addEventListener("click", e => { if (e.target !== img) box.classList.remove("open"); });
  }
});

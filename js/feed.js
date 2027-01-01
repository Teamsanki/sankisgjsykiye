document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  /* ---------- VIDEOS: YouTube jaisi feed ---------- */
  if (page === "videos") {
    const hero = document.querySelector(".hero .container");
    if (hero) hero.querySelector(".sub").textContent = "Official videos, visuals aur behind-the-scenes — sab ek feed mein.";
    const vids = [
      {src: window.BRUTAL_BG, title: "BRUTAL — Dropping Any Time", tag: "Upcoming Rap Song"},
      {src: "assets/videos/video1.mp4", title: "Tera Sanki — Visual 01", tag: "Official Visual"},
      {src: "assets/videos/video2.mp4", title: "Tera Sanki — Visual 02", tag: "Official Visual"},
      {src: "assets/videos/video3.mp4", title: "Tera Sanki — Visual 03", tag: "Behind The Scenes"},
      {src: "assets/videos/video4.mp4", title: "Tera Sanki — Visual 04", tag: "Behind The Scenes"}
    ];
    const sec = document.createElement("section");
    sec.className = "section feed-section";
    sec.innerHTML = `<div class="container">
      <div class="feed-chips"><button class="chip on">All</button><button class="chip">Upcoming</button><button class="chip">Official Visual</button><button class="chip">Behind The Scenes</button></div>
      <div class="feed-player"><video id="feedMain" controls playsinline preload="metadata"></video>
        <div class="feed-now"><span class="feed-avatar">TS</span><div><h3 id="feedTitle"></h3><p>Tera Sanki • Official</p></div></div></div>
      <div class="feed-grid">${vids.map((v, i) => `
        <article class="feed-card" data-i="${i}" data-tag="${esc(v.tag)}">
          <div class="feed-thumb"><video muted loop playsinline preload="metadata" src="${v.src}#t=0.5"></video>
          <span class="feed-play">▶</span><span class="feed-dur"></span></div>
          <div class="feed-meta"><span class="feed-avatar sm">TS</span><div><h4>${esc(v.title)}</h4><p>Tera Sanki<br>${esc(v.tag)}</p></div></div>
        </article>`).join("")}</div></div>`;
    document.querySelector("main").appendChild(sec);
    const main = sec.querySelector("#feedMain"), title = sec.querySelector("#feedTitle");
    const play = i => { main.src = vids[i].src; title.textContent = vids[i].title; main.play().catch(()=>{}); };
    main.src = vids[0].src; title.textContent = vids[0].title;
    sec.querySelectorAll(".feed-card").forEach(card => {
      const v = card.querySelector("video");
      v.addEventListener("loadedmetadata", () => {
        const d = Math.round(v.duration || 0);
        card.querySelector(".feed-dur").textContent = Math.floor(d/60) + ":" + String(d%60).padStart(2,"0");
      });
      card.addEventListener("mouseenter", () => v.play().catch(()=>{}));
      card.addEventListener("mouseleave", () => { v.pause(); });
      card.addEventListener("click", () => { play(+card.dataset.i); sec.querySelector(".feed-player").scrollIntoView({behavior:"smooth", block:"center"}); });
    });
    sec.querySelectorAll(".chip").forEach(ch => ch.addEventListener("click", () => {
      sec.querySelectorAll(".chip").forEach(c => c.classList.remove("on")); ch.classList.add("on");
      const f = ch.textContent;
      sec.querySelectorAll(".feed-card").forEach(card => {
        card.style.display = (f === "All" || card.dataset.tag.includes(f) || (f === "Upcoming" && card.dataset.tag.includes("Upcoming"))) ? "" : "none";
      });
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

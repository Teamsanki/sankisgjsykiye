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
      body: (upSong.desc || upSong.description || "") + "\n\nIndian rapper Tera Sanki ka agla gaana " + upSong.title + " jald aa raha hai. Release ki khabar sabse pehle yahi milegi.",
      img: upSong.poster ? "assets/images/music/" + upSong.poster + ".svg" : "",
      link: upSong.youtube || "music.html", cta: upSong.youtube ? "YouTube par dekho" : "Music page par dekho"});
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

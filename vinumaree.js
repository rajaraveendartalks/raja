(function () {
  const platforms = {
    spotify: "Spotify",
    kukuFm: "KuKu FM",
    applePodcasts: "Apple Podcasts",
    amazonMusic: "Amazon Music",
    youtubeMusic: "YouTube Music",
    jioSaavn: "JioSaavn"
  };

  function listeningUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch {
      return "";
    }
  }

  function thumbnailUrl(value) {
    return typeof value === "string" && /^\/uploads\/[\w.% -]+\.(?:jpg|jpeg|png|webp|gif|avif)$/i.test(value)
      ? value
      : listeningUrl(value);
  }

  window.RR_VINUMAREE = { platforms, listeningUrl, thumbnailUrl };

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("vinumaree-grid");
    if (!grid) return;

    const episodes = window.RR_DATA.vinumaree || [];
    for (const episode of episodes) {
      const cover = thumbnailUrl(episode.thumbnail);
      const links = Object.entries(platforms)
        .map(([key, name]) => ({ name, url: listeningUrl(episode.links?.[key]) }))
        .filter(({ url }) => url);
      if (!episode.title || !episode.description || !cover || !links.length) continue;

      const card = document.createElement("article");
      card.className = "vinumaree-card";
      const image = document.createElement("img");
      image.src = cover;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      const detail = document.createElement("div");
      detail.className = "vinumaree-detail";
      const heading = document.createElement("h3");
      heading.textContent = episode.title;
      const description = document.createElement("p");
      description.textContent = episode.description;
      const listen = document.createElement("ul");
      listen.className = "vinumaree-links";
      listen.setAttribute("aria-label", "Listen to " + episode.title);
      for (const { name, url } of links) {
        const item = document.createElement("li");
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.textContent = name;
        item.append(anchor);
        listen.append(item);
      }
      detail.append(heading, description, listen);
      card.append(image, detail);
      grid.append(card);
    }
    document.getElementById("vinumaree-empty").hidden = grid.childElementCount > 0;
  });
})();

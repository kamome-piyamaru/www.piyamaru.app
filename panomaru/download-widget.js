(() => {
  const base = "https://download.piyamaru.app";
  const dateFormat = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  document.querySelectorAll("[data-release-product]").forEach(async (details) => {
    const product = details.dataset.releaseProduct;
    const dateLabel = details.querySelector("[data-release-date]");
    const versionLabel = details.querySelector("[data-release-version]");

    try {
      const response = await fetch(`${base}/${product}/latest.json`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const { version, published_at: publishedAt } = await response.json();
      if (typeof version !== "string" || !version.trim() || typeof publishedAt !== "string") {
        throw new Error("Invalid release metadata");
      }
      const date = dateFormat.format(new Date(publishedAt));
      dateLabel.textContent = date;
      versionLabel.textContent = version;
    } catch {
      dateLabel.textContent = "取得できません";
      versionLabel.textContent = "取得できません";
    }
  });
})();

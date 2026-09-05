function renderChestTable() {
  const tableBody = document.querySelector("#chest-table-body");

  tableBody.innerHTML = chestData.map((item) => `
    <tr>
      <td class="area">${item.area}</td>
      <td class="num">${item.chests}</td>
      <td class="num">${item.seelie}</td>
      <td class="num">${item.electroSeelie}</td>
      <td class="num">${item.challenges}</td>
    </tr>
  `).join("");
}

function renderFishingCards() {
  const fishingGrid = document.querySelector("#fishing-grid");

  fishingGrid.innerHTML = fishingData.map((item) => `
    <section class="fishing-card" id="fish-${item.id}">
      <div class="fishing-card-head">
        <h3>🎣 ${item.name}</h3>
        <span>釣りスポット</span>
      </div>
      <div class="image-placeholder" style="aspect-ratio: 1 / 1; overflow: hidden;">
        <img
          src="images/fishing/${item.fileName}.webp"
          alt="${item.name}の釣りスポット"
          style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px; display: block;"
          onerror="this.style.display='none'; this.parentElement.style.aspectRatio='1 / 1'; this.parentElement.innerHTML='<div style=\'width:100%;height:100%;border:2px dashed #b9d7eb;border-radius:16px;display:grid;place-items:center;align-content:center;text-align:center;background:linear-gradient(135deg, rgba(238,248,255,.9), rgba(250,252,255,.95));color:#557f9d;\'><div style=\'font-size:2.5rem;margin-bottom:8px;\'>🗺️</div><strong>釣りスポット画像</strong><p style=\'margin:6px 0 0;color:#6f8394;font-size:.8rem;\'>${item.fileName}.webp がまだありません</p></div>'"
        >
      </div>
      <div class="fishing-meta">
        ${item.memo ? `<div><strong>メモ:</strong> ${item.memo}</div>` : ""}
      </div>
    </section>
  `).join("");
}

renderChestTable();
renderFishingCards();

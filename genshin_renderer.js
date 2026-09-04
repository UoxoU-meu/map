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
        <span>画像はあとから追加できます</span>
      </div>
      <div class="image-placeholder">
        <div class="placeholder-icon">🗺️</div>
        <strong>釣りスポット画像</strong>
        <p>ここに <code>${item.fileName}.webp</code> / <code>${item.fileName}.png</code> などの画像を入れる想定</p>
      </div>
      <p class="fishing-note">※ 画像を用意したら、この枠を画像に差し替えればOK。</p>
    </section>
  `).join("");
}

renderChestTable();
renderFishingCards();

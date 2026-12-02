const chestData = [
  { area: "モンド1 ", chests: "519", seelie: "51", electroSeelie: "-", challenges: "17" },
  { area: "璃月", chests: "1135", seelie: "81", electroSeelie: "-", challenges: "47" },
  { area: "ドラゴンスパイン", chests: "234", seelie: "32", electroSeelie: "-", challenges: "-" },
  { area: "稲妻1 ", chests: "357", seelie: "21", electroSeelie: "43", challenges: "35" },
  { area: "稲妻2 ", chests: "204", seelie: "-", electroSeelie: "19", challenges: "29" },
  { area: "鶴観", chests: "169", seelie: "-", electroSeelie: "-", challenges: "16" },
  { area: "淵下宮", chests: "185", seelie: "36", electroSeelie: "-", challenges: "18" },
  { area: "層岩巨淵", chests: "248", seelie: "37", electroSeelie: "-", challenges: "20" },
  { area: "スメール雨林 ", chests: "575", seelie: "54", electroSeelie: "-", challenges: "45" },
  { area: "スメール砂漠1 ", chests: "354", seelie: "52", electroSeelie: "-", challenges: "52" },
  { area: "スメール砂漠2 ", chests: "290", seelie: "27", electroSeelie: "-", challenges: "37" },
  { area: "スメール砂漠3 ", chests: "256", seelie: "21", electroSeelie: "-", challenges: "26" },
  { area: "フォンテーヌ1 ", chests: "344", seelie: "42", electroSeelie: "-", challenges: "53" },
  { area: "フォンテーヌ2 ", chests: "243", seelie: "13", electroSeelie: "-", challenges: "28" },
  { area: "フォンテーヌ3 ", chests: "207", seelie: "13", electroSeelie: "-", challenges: "30" },
  { area: "沈玉の谷 ", chests: "333", seelie: "20", electroSeelie: "-", challenges: "63" },
  { area: "フォンテーヌ4 ", chests: "151", seelie: "-", electroSeelie: "-", challenges: "33" },
  { area: "ナタ1 ", chests: "411", seelie: "40", electroSeelie: "-", challenges: "17" },
  { area: "ナタ2 ", chests: "202", seelie: "12", electroSeelie: "-", challenges: "11" },
  { area: "ナタ3 ", chests: "217", seelie: "14", electroSeelie: "-", challenges: "14" },
  { area: "ナタ4 ", chests: "169", seelie: "-", electroSeelie: "-", challenges: "32" },
  { area: "ナド・クライ1 ", chests: "299", seelie: "-", electroSeelie: "-", challenges: "13" },
  { area: "ナド・クライ2 ", chests: "229", seelie: "-", electroSeelie: "-", challenges: "-" },
  { area: "モンド2 ", chests: "222", seelie: "-", electroSeelie: "-", challenges: "37" },
  { area: "ナド・クライ3 ", chests: "224", seelie: "-", electroSeelie: "-", challenges: "-" },
  { area: "スネージナヤ1 ", chests: "345", seelie: "13", electroSeelie: "-", challenges: "31" },
  { area: "スネージナヤ2 ", chests: "232", seelie: "27", electroSeelie: "-", challenges: "17" }
];

const fishingData = [
  { id: "mondstadt", name: "モンド", fileName: "mondstadt" },
  { id: "liyue", name: "璃月", fileName: "liyue" },
  { id: "inazuma", name: "稲妻", fileName: "inazuma" },
  { id: "sumeru", name: "スメール", fileName: "sumeru" },
  { id: "fontaine", name: "フォンテーヌ", fileName: "fontaine" },
  { id: "natlan", name: "ナタ", fileName: "natlan" },
  { id: "nod-krai", name: "ナド・クライ", fileName: "nod-krai" },
  {
    id: "other-1",
    name: "その他1",
    fileName: "other-1",
    memo: "淵下宮"
  },
  {
    id: "other-2",
    name: "その他2",
    fileName: "other-2",
    memo: "層岩巨淵"
  },
  {
    id: "other-3",
    name: "その他3",
    fileName: "other-3",
    memo: "古の聖山"
  },
  {
    id: "other-4",
    name: "その他4",
    fileName: "other-4",
    memo: "霜月"
  }
];

// 追加したいときは、上の配列に次の形式を追加するだけでOK
// { id: "other-4", name: "その他4", fileName: "other-4", memo: "メモ" }

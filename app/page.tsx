"use client"; // 👈 Next.jsでボタンやクリックの動きを使うための呪文

import { useState } from "react";

// 👈 猫の画像データの「型」を定義（TypeScriptの安全ネット！）
interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

export default function Home() {
  // 👈 画像のURLを記憶しておくスペース（初期値は空っぽ）
  const [imageUrl, setImageUrl] = useState("");

  // 👈 世界の猫画像サーバー（API）からデータを1枚取ってくる関数
  const fetchCatImage = async (): Promise<CatImage> => {
    const res = await fetch("https://api.thecatapi.com/v1/images/search");
    const images = await res.json();
    return images[0];
  };

  // 👈 ボタンがクリックされた時に動く処理
  const handleClick = async () => {
    const image = await fetchCatImage();
    setImageUrl(image.url); // 取ってきた猫画像のURLを記憶スペースに保存！
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "50px" }}>
      <h1>猫画像ジェネレーター🐈</h1>
      <button 
        onClick={handleClick} 
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer", marginBottom: "20px" }}
      >
        きょうの猫さんを連れてくる
      </button>
      {/* 👈 画像URLがある時だけ、画面に写真を表示する */}
      {imageUrl && <img src={imageUrl} alt="ねこ" style={{ width: "500px", height: "auto", borderRadius: "10px" }} />}
    </div>
  );
}
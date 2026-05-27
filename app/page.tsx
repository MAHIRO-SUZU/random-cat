"use client";

import { useState } from "react";
import { fetchImage } from "./fetch-image"; // 👈 さっき作ったファイルをインポート！

export default function Home() {
  const [imageUrl, setImageUrl] = useState("");

  const handleClick = async () => {
    const image = await fetchImage(); // 👈 分割した関数を呼び出す！
    setImageUrl(image.url);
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
      {imageUrl && <img src={imageUrl} alt="ねこ" style={{ width: "500px", height: "auto", borderRadius: "10px" }} />}
    </div>
  );
}
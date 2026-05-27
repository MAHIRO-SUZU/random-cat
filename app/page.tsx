import { fetchImage } from "./fetch-image";

// 👈 ここがプロの設計！「async」をつけてサーバー側で猫を連れてくる！
export default async function Home() {
  const image = await fetchImage();

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "50px", backgroundColor: "#111", color: "#fff", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>猫画像ジェネレーター🐈</h1>
      
      {/* 👇 ページを開くたびに、サーバーが取ってきた最新の可愛い猫ちゃんが表示される！ */}
      <img 
        src={image.url} 
        alt="ねこ" 
        style={{ width: "500px", height: "auto", borderRadius: "15px", boxShadow: "0 4px 20px rgba(0,0,0,0.5)", marginBottom: "20px" }} 
      />

      <p style={{ color: "#aaa" }}>ブラウザを更新（Command + R）すると、次の猫さんが来るよ！</p>
    </div>
  );
}
// 画像情報の型定義（必要なurlだけを定義）
type Image = {
  url: string;
};

// APIから画像を取得する関数
export async function fetchImage(): Promise<Image> {
  const res = await fetch("https://api.thecatapi.com/v1/images/search");
  const images = await res.json();
  return images[0]; // 配列の1番目の猫データを返す
}
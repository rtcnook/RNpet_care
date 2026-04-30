import heroImage from "../assets/images/ai-hero-main.png";
import spaceOne from "../assets/images/ai-store-space-1.png";
import spaceTwo from "../assets/images/ai-store-space-2.png";
import spaceThree from "../assets/images/ai-store-space-3.png";
import spaceFour from "../assets/images/ai-store-space-4.png";
import storyImage from "../assets/images/ai-store-story.png";

export const storePhone = "13800000000";

export const homeImages = {
  hero: heroImage,
  story: storyImage
};

export const services = [
  { title: "基础洗护", desc: "温和清洁、吹干梳理、耳部清洁和指甲修剪。", price: "¥88 起" },
  { title: "精致美容", desc: "根据体型和毛量做修剪造型，保留可爱轮廓。", price: "¥168 起" },
  { title: "皮毛护理", desc: "针对干燥、打结和换毛期做深层护理。", price: "¥128 起" }
];

export const spaces = [
  { src: spaceOne, title: "独立洗护区" },
  { src: spaceTwo, title: "低噪烘干整理区" },
  { src: spaceThree, title: "接待等待区" },
  { src: spaceFour, title: "精细护理区" }
];

export const packages = [
  { name: "轻柔净洗", price: "¥88", items: ["基础清洁", "吹干梳理", "耳爪护理"] },
  { name: "蓬松护理", price: "¥168", items: ["精洗护理", "护毛修复", "局部修剪"] },
  { name: "造型套餐", price: "¥268", items: ["全身修剪", "造型设计", "护理复查"] }
];

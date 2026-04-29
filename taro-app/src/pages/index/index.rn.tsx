import { useEffect, useState } from "react";
import { Button, Image, Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { StyleSheet } from "react-native";
import heroImage from "../../assets/images/ai-hero-main.png";
import spaceOne from "../../assets/images/ai-store-space-1.png";
import spaceTwo from "../../assets/images/ai-store-space-2.png";
import spaceThree from "../../assets/images/ai-store-space-3.png";
import spaceFour from "../../assets/images/ai-store-space-4.png";
import storyImage from "../../assets/images/ai-store-story.png";

const services = [
  { title: "基础洗护", desc: "温和清洁、吹干梳理、耳部清洁和指甲修剪。", price: "¥88 起" },
  { title: "精致美容", desc: "根据体型和毛量做修剪造型，保留可爱轮廓。", price: "¥168 起" },
  { title: "皮毛护理", desc: "针对干燥、打结和换毛期做深层护理。", price: "¥128 起" }
];

const spaces = [
  { src: spaceOne, title: "独立洗护区" },
  { src: spaceTwo, title: "低噪烘干整理区" },
  { src: spaceThree, title: "接待等待区" },
  { src: spaceFour, title: "精细护理区" }
];

const packages = [
  { name: "轻柔净洗", price: "¥88", items: ["基础清洁", "吹干梳理", "耳爪护理"] },
  { name: "蓬松护理", price: "¥168", items: ["精洗护理", "护毛修复", "局部修剪"] },
  { name: "造型套餐", price: "¥268", items: ["全身修剪", "造型设计", "护理复查"] }
];

const styles: Record<string, any> = StyleSheet.create({
  page: {
    minHeight: "100%",
    paddingTop: 20,
    paddingRight: 16,
    paddingBottom: 34,
    paddingLeft: 16,
    backgroundColor: "#fff8ef"
  },
  hero: {
    paddingTop: 18,
    paddingBottom: 26
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ff8f5b"
  },
  logoText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700"
  },
  brand: {
    marginLeft: 10,
    fontSize: 17,
    fontWeight: "700",
    color: "#2b2622"
  },
  heroTitle: {
    fontSize: 30,
    lineHeight: 35,
    fontWeight: "700",
    color: "#2b2622"
  },
  heroText: {
    marginTop: 14,
    fontSize: 15,
    lineHeight: 26,
    color: "#6b625a"
  },
  heroImage: {
    width: "100%",
    height: 240,
    marginTop: 22,
    borderRadius: 18
  },
  primaryButton: {
    height: 48,
    marginTop: 18,
    borderRadius: 24,
    justifyContent: "center",
    backgroundColor: "#ef6f39"
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    lineHeight: 48
  },
  section: {
    marginTop: 28
  },
  sectionTitle: {
    marginBottom: 14,
    fontSize: 22,
    fontWeight: "700",
    color: "#2b2622"
  },
  card: {
    marginBottom: 12,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff"
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2b2622"
  },
  cardDesc: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 23,
    color: "#6b625a"
  },
  price: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: "700",
    color: "#ef6f39"
  },
  spaceSlide: {
    position: "relative",
    height: 252,
    overflow: "hidden",
    borderRadius: 18,
    backgroundColor: "#ffffff"
  },
  spaceImage: {
    width: "100%",
    height: 252
  },
  carouselControls: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  carouselDot: {
    width: 8,
    height: 8,
    marginRight: 5,
    marginLeft: 5,
    borderRadius: 4,
    backgroundColor: "#e6d5c9"
  },
  carouselDotActive: {
    width: 18,
    backgroundColor: "#ef6f39"
  },
  spaceTitle: {
    position: "absolute",
    left: 14,
    bottom: 14,
    paddingTop: 7,
    paddingRight: 12,
    paddingBottom: 7,
    paddingLeft: 12,
    borderRadius: 18,
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
    backgroundColor: "#2b2622"
  },
  packageCard: {
    marginBottom: 12,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  packageInfo: {
    flex: 1
  },
  packagePrice: {
    minWidth: 64,
    marginLeft: 14,
    textAlign: "right",
    fontSize: 18,
    fontWeight: "700",
    color: "#ef6f39"
  },
  story: {
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff"
  },
  storySection: {
    marginTop: 28,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    borderRadius: 16,
    backgroundColor: "#ffffff"
  },
  storyImage: {
    width: "100%",
    height: 190,
    marginBottom: 16,
    borderRadius: 14
  }
});

export default function Index() {
  const [spaceIndex, setSpaceIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpaceIndex((current) => (current + 1) % spaces.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const callStore = () => {
    Taro.makePhoneCall({ phoneNumber: "13800000000" }).catch(() => undefined);
  };

  const currentSpace = spaces[spaceIndex];

  return (
    <View style={styles.page}>
      <View style={styles.hero}>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>爪</Text>
          </View>
          <Text style={styles.brand}>泡泡爪爪宠物洗护</Text>
        </View>
        <Text style={styles.heroTitle}>温柔一点，干净一点，也让等待的人放心一点。</Text>
        <Text style={styles.heroText}>为猫狗提供洗护、美容修剪、皮毛护理和预约到店服务。</Text>
        <Image style={styles.heroImage} mode="aspectFill" src={heroImage} />
        <Button style={styles.primaryButton} onClick={callStore}>
          <Text style={styles.primaryButtonText}>立即预约</Text>
        </Button>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>服务项目</Text>
        {services.map((item) => (
          <View style={styles.card} key={item.title}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>门店环境</Text>
        <View style={styles.spaceSlide}>
          <Image style={styles.spaceImage} mode="aspectFill" src={currentSpace.src} />
          <Text style={styles.spaceTitle}>{currentSpace.title}</Text>
        </View>
        <View style={styles.carouselControls}>
          {spaces.map((item, index) => (
            <View
              key={item.title}
              onClick={() => setSpaceIndex(index)}
              style={index === spaceIndex ? { ...styles.carouselDot, ...styles.carouselDotActive } : styles.carouselDot}
            >
              <Text />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>洗护套餐</Text>
        {packages.map((item) => (
          <View style={styles.packageCard} key={item.name}>
            <View style={styles.packageInfo}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.items.join(" / ")}</Text>
            </View>
            <Text style={styles.packagePrice}>{item.price}</Text>
          </View>
        ))}
      </View>

      <View style={styles.storySection}>
        <Image style={styles.storyImage} mode="aspectFill" src={storyImage} />
        <Text style={styles.sectionTitle}>预约到店</Text>
        <Text style={styles.cardDesc}>建议提前一天预约。到店后会先评估毛量、皮肤状态和宠物情绪，再确认护理方案。</Text>
        <Button style={styles.primaryButton} onClick={callStore}>
          <Text style={styles.primaryButtonText}>电话咨询</Text>
        </Button>
      </View>
    </View>
  );
}

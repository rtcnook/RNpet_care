import { Button, Image, Swiper, SwiperItem, Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import heroImage from "../../assets/images/ai-hero-main.png";
import spaceOne from "../../assets/images/ai-store-space-1.png";
import spaceTwo from "../../assets/images/ai-store-space-2.png";
import spaceThree from "../../assets/images/ai-store-space-3.png";
import spaceFour from "../../assets/images/ai-store-space-4.png";
import storyImage from "../../assets/images/ai-store-story.png";
import "./index.css";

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

export default function Index() {
  const callStore = () => {
    Taro.makePhoneCall({ phoneNumber: "13800000000" }).catch(() => undefined);
  };

  return (
    <View className="page">
      <View className="hero">
        <View className="brandRow">
          <View className="logo">爪</View>
          <Text className="brand">泡泡爪爪宠物洗护</Text>
        </View>
        <Text className="heroTitle">温柔一点，干净一点，也让等待的人放心一点。</Text>
        <Text className="heroText">为猫狗提供洗护、美容修剪、皮毛护理和预约到店服务。</Text>
        <Image className="heroImage" mode="aspectFill" src={heroImage} />
        <Button className="primaryButton" onClick={callStore}>
          立即预约
        </Button>
      </View>

      <View className="section">
        <Text className="sectionTitle">服务项目</Text>
        <View className="serviceGrid">
          {services.map((item) => (
            <View className="card" key={item.title}>
              <Text className="cardTitle">{item.title}</Text>
              <Text className="cardDesc">{item.desc}</Text>
              <Text className="price">{item.price}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="section">
        <Text className="sectionTitle">门店环境</Text>
        <Swiper className="spaceSwiper" indicatorDots autoplay circular>
          {spaces.map((item) => (
            <SwiperItem key={item.title}>
              <View className="spaceSlide">
                <Image className="spaceImage" mode="aspectFill" src={item.src} />
                <Text className="spaceTitle">{item.title}</Text>
              </View>
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      <View className="section">
        <Text className="sectionTitle">洗护套餐</Text>
        {packages.map((item) => (
          <View className="packageCard" key={item.name}>
            <View>
              <Text className="cardTitle">{item.name}</Text>
              <Text className="cardDesc">{item.items.join(" / ")}</Text>
            </View>
            <Text className="packagePrice">{item.price}</Text>
          </View>
        ))}
      </View>

      <View className="section story">
        <Image className="storyImage" mode="aspectFill" src={storyImage} />
        <Text className="sectionTitle">预约到店</Text>
        <Text className="cardDesc">建议提前一天预约。到店后会先评估毛量、皮肤状态和宠物情绪，再确认护理方案。</Text>
        <Button className="primaryButton" onClick={callStore}>
          电话咨询
        </Button>
      </View>
    </View>
  );
}

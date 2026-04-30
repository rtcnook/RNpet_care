import { Button, Image, Swiper, SwiperItem, Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { homeImages, packages, services, spaces, storePhone } from "../../data/home";
import "./index.css";

export default function Index() {
  const callStore = () => {
    Taro.makePhoneCall({ phoneNumber: storePhone }).catch(() => undefined);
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
        <Image className="heroImage" mode="aspectFill" src={homeImages.hero} />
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
        <Image className="storyImage" mode="aspectFill" src={homeImages.story} />
        <Text className="sectionTitle">预约到店</Text>
        <Text className="cardDesc">建议提前一天预约。到店后会先评估毛量、皮肤状态和宠物情绪，再确认护理方案。</Text>
        <Button className="primaryButton" onClick={callStore}>
          电话咨询
        </Button>
      </View>
    </View>
  );
}

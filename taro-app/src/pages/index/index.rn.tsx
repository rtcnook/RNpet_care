import { useEffect, useState } from "react";
import { Button, Image, Text, View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { Platform, ScrollView, StatusBar, StyleSheet } from "react-native";
import { homeImages, packages, services, spaces, storePhone } from "../../data/home";

const styles: Record<string, any> = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff8ef"
  },
  scroll: {
    flex: 1,
    backgroundColor: "#fff8ef"
  },
  page: {
    flexGrow: 1,
    paddingTop: 12,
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
    Taro.makePhoneCall({ phoneNumber: storePhone }).catch(() => undefined);
  };

  const currentSpace = spaces[spaceIndex];

  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>爪</Text>
            </View>
            <Text style={styles.brand}>泡泡爪爪宠物洗护</Text>
          </View>
          <Text style={styles.heroTitle}>温柔一点，干净一点，也让等待的人放心一点。</Text>
          <Text style={styles.heroText}>为猫狗提供洗护、美容修剪、皮毛护理和预约到店服务。</Text>
          <Image style={styles.heroImage} mode="aspectFill" src={homeImages.hero} />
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
          <Image style={styles.storyImage} mode="aspectFill" src={homeImages.story} />
          <Text style={styles.sectionTitle}>预约到店</Text>
          <Text style={styles.cardDesc}>建议提前一天预约。到店后会先评估毛量、皮肤状态和宠物情绪，再确认护理方案。</Text>
          <Button style={styles.primaryButton} onClick={callStore}>
            <Text style={styles.primaryButtonText}>电话咨询</Text>
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

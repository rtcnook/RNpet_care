# 泡泡爪爪 RN App

这个仓库现在只保留 React Native App 路线，不再使用 Capacitor 壳，也不再维护根目录旧 Next/Web 入口作为运行目标。

项目上下文和改造记录在：

```text
PROJECT_CONTEXT.md
```

## 目录

```text
taro-app/                 Taro + React Native 应用
taro-app/android/         RN Android 原生工程
taro-app/ios/             RN iOS 原生工程
taro-app/harmony/         鸿蒙原生工程
taro-app/src/pages/index  首页
taro-app/src/assets       App 图片资源
```

## 安装

在仓库根目录执行：

```powershell
npm install
npm run multi:install
```

## 检查和构建

```powershell
npm run multi:typecheck
npm run build:rn
npm run build:harmony
```

## 运行到 Android 模拟器

先启动 Android 模拟器，然后在仓库根目录执行：

```powershell
npm run rn:reset-cache
```

Metro 显示 `Dev server ready` 后，另开一个 PowerShell：

```powershell
npm run rn:android
```

如果已经有旧 Metro 终端，先 `Ctrl + C` 关闭旧服务，再重新执行上面的命令。

## 运行到 iOS 模拟器

iOS 必须在 macOS + Xcode 环境运行。先安装 Xcode、CocoaPods，并确认 `node`、`pod` 可用。

在 macOS 的仓库根目录执行：

```bash
npm install
npm run multi:install
npm run ios:pods
npm run rn:ios
```

也可以打开 Xcode 工程：

```bash
open taro-app/ios/PetCareTaro.xcodeproj
```

选择 `PetCareTaro` scheme 后运行。

## 构建鸿蒙 Hybrid

在 Windows 或 macOS 的仓库根目录执行：

```powershell
npm install
npm run multi:install
npm run build:harmony
```

开发监听模式：

```powershell
npm run dev:harmony
```

构建产物自动同步到：

```text
taro-app/harmony/entry/src/main/resources/rawfile/
```

然后在 DevEco Studio 中打开 `taro-app/harmony/` 工程，连接模拟器或真机即可直接运行鸿蒙应用。

## 当前技术选择

- App 技术：React Native
- RN 工程：`taro-app/android`、`taro-app/ios`、`taro-app/harmony`
- 鸿蒙构建：Taro Harmony Hybrid，自动输出到鸿蒙工程的 `rawfile` 目录
- 页面入口：`taro-app/src/pages/index/index.rn.tsx`
- Node：建议使用 Node 20 或 22；脚本使用当前终端里的 `node`

## 说明

RN 页面使用 `StyleSheet.create` 和数字样式，避免 Taro RN CSS 转换产生 `NaNpx`。门店环境轮播为 RN 自定义轮播，不使用 Taro RN 的 `Swiper`。

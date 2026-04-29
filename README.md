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

## 当前技术选择

- App 技术：React Native
- RN 工程：`taro-app/android`
- 页面入口：`taro-app/src/pages/index/index.rn.tsx`
- 本地 Node：根目录使用 `node-win-x64@22.22.2`，脚本会优先调用本地 Node

## 说明

RN 页面使用 `StyleSheet.create` 和数字样式，避免 Taro RN CSS 转换产生 `NaNpx`。门店环境轮播为 RN 自定义轮播，不使用 Taro RN 的 `Swiper`。

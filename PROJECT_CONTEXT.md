# 项目上下文固化

更新时间：2026-04-30

这个文件用于给后续开发者或 Codex 快速恢复上下文，避免每次重新分析项目结构、RN 构建方式和今天已经处理过的问题。

## 当前目标

项目现在以 React Native App 路线为主，同时补充 iOS 原生工程和 Taro Harmony Hybrid 产物链路：

- 不使用 Capacitor WebView 壳
- 不再把根目录旧 Next/Web 入口作为运行目标
- 根目录只作为 RN/Taro 子工程的命令入口
- App 主体在 `taro-app/`
- iOS 原生工程在 `taro-app/ios/`
- 鸿蒙侧使用 Taro Harmony Hybrid 构建，产物接入华为工程 rawfile

## 当前结构

```text
taro-app/                 Taro + React Native 应用
taro-app/android/         RN Android 原生工程
taro-app/ios/             RN iOS 原生工程
taro-app/harmony/         鸿蒙原生工程
taro-app/src/pages/index  首页
taro-app/src/data         首页共享业务数据
taro-app/src/assets       图片资源
```

历史清理：

- 已移除根目录 Capacitor `android/`、`ios/`
- 已移除 `capacitor.config.ts`
- 已移除 `@capacitor/*` 依赖
- 根目录脚本已收窄到 RN 安装、检查、构建和 Android 运行

旧 Next/Web 源码是否彻底从 Git 中删除，需要用户明确确认后再执行，因为那是较大的业务源码删除。

## 常用命令

根目录执行：

```powershell
npm run multi:install
npm run multi:typecheck
npm run build:rn
npm run build:harmony
npm run rn:reset-cache
npm run rn:android
```

iOS 在 macOS 上执行：

```bash
npm install
npm run multi:install
npm run ios:pods
npm run rn:ios
```

鸿蒙构建在仓库根目录执行：

```powershell
npm run build:harmony
```

产物位置：

```text
taro-app/dist/
```

执行 `npm run build:harmony` 后，产物会自动同步到：

```text
taro-app/harmony/entry/src/main/resources/rawfile
```

官方接入方式使用 `TaroWebContainer` 加载：

```text
resource://rawfile/index.html
```

注意：如果华为工程里仍调用 `TaroHybridManager.init()`，`rawFileName` 不能写 `rawfile`，否则会在 `getRawFileListSync` 报 `Invalid relative path`。如需保留该初始化，可写 rawfile 内的相对子目录，例如当前产物存在 `rawfile/static/`，应写：

```ts
rawFileName: 'static'
```

RN Android 调试推荐流程：

```powershell
npm run rn:reset-cache
```

Metro 显示 `Dev server ready` 后，另开一个 PowerShell：

```powershell
npm run rn:android
```

如果已经有旧 Metro 终端，先 `Ctrl + C` 关掉，否则容易继续加载旧 bundle 或旧缓存。

## Node 策略

建议使用 Node 20 或 22。根目录仍保留本地 Node 22 依赖：

- `node@22.22.2`
- `node-win-x64@22.22.2`

当前脚本使用终端中的 `node`，便于 Windows 和 macOS 共用同一套命令。

## Taro/RN 关键约束

RN 目标不要完全相信 Web CSS。Taro RN 的 CSS 转换链对以下写法很敏感：

- `padding`、`margin`、`border`、`border-radius` 简写
- `font-weight: 800/900/850`
- 小数 `line-height`
- `display: block`
- 伪元素如 `::after`
- `box-sizing`
- 渐变、阴影、部分 Web-only 样式

这些写法可能构建时报 `Unexpected token type: word`，或运行时报：

```text
Invalid prop `fontSize` of type `string`
"NaNpx"
```

当前处理方式：

- RN 使用平台专用页面 `src/pages/index/index.rn.tsx`
- RN 页面使用 `StyleSheet.create` 和数字样式，避免 CSS 转换产生 `NaNpx`

## 当前 RN 页面状态

RN 专用文件：

```text
taro-app/src/pages/index/index.rn.tsx
```

当前 RN 页面里：

- 首页、服务项目、洗护套餐、预约到店使用 RN 数字样式
- 门店环境使用自定义轮播，不使用 Taro RN 的 `Swiper`
- 自定义轮播每 3 秒切换图片，圆点可点击切换
- 按钮优先用自绘 `View + Text`，避免 Taro/RN 默认 `Button` 样式和 H5 不一致
- 首页服务、套餐、图片、电话等共享数据抽到 `taro-app/src/data/home.ts`
- RN 页面使用 `SafeAreaView` 和 `ScrollView`，兼容 iOS 安全区和长页面滚动

注意：如果 RN 运行时仍看到旧样式或旧警告，优先清 Metro 缓存：

```powershell
npm run rn:reset-cache
```

## RN 依赖兼容处理

今天已经处理过的 RN Android 依赖坑：

- `@tarojs/cli` 缺失
- `babel-preset-taro` 缺失
- `metro-react-native-babel-preset` 缺失
- `react-native-gesture-handler` 缺失
- `react-native-device-info` 缺失
- `react-native-screens` 缺失
- `@react-native-async-storage/async-storage` Kotlin 版本过高
- `@react-native-community/slider` codegen 失败
- `react-native-svg` 与 RN 0.73 不兼容
- `react-native-pager-view` 与 RN 0.73 不兼容
- `androidx.core:core/core-ktx:1.16.0` 要求 compileSdk 35 和 AGP 8.6
- `stylelint-taro-rn` 读取 `declarationValueIndex.cjs` 失败

当前固定策略：

- RN 版本固定在 0.73 系列
- 相关 RN 插件降到与 RN 0.73 兼容的版本
- Android Gradle 仍用 RN 0.73 模板匹配的 AGP/Kotlin 体系
- `taro-app/android/build.gradle` 里锁定 AndroidX core 到 `1.12.0`
- `stylelint` 固定到 14 系列，并通过 `postinstall` 补 `declarationValueIndex.cjs`

## Android 原生工程信息

RN Android 工程位置：

```text
taro-app/android
```

关键配置：

- appName: `PetCareTaro`
- applicationId: `com.petcare.tarorn`
- MainActivity package: `com.petcare.tarorn`
- 应用名：`泡泡爪爪`

如果 Android 构建进入奇怪状态，优先：

```powershell
cd taro-app\android
gradlew.bat clean
cd ..\..
npm run rn:android
```

## iOS 原生工程信息

RN iOS 工程位置：

```text
taro-app/ios
```

关键配置：

- Xcode project: `PetCareTaro.xcodeproj`
- scheme: `PetCareTaro`
- bundle id: `com.petcare.tarorn`
- AppDelegate moduleName: `PetCareTaro`
- 应用名：`泡泡爪爪`

macOS 上运行：

```bash
npm run ios:pods
npm run rn:ios
```

## 鸿蒙 Hybrid 信息

Taro 侧构建命令：

```powershell
npm run build:harmony
```

Taro Harmony Hybrid 必须有 HTML 模板：

```text
taro-app/src/index.html
```

构建产物会自动同步到：

```text
taro-app/harmony/entry/src/main/resources/rawfile/
```

华为工程路径：

```text
taro-app/harmony
```

官方接入建议：

- `EntryAbility.ets` 里只初始化 web-container 所需环境
- `pages/Index.ets` 里使用 `TaroWebContainer`
- `webUrl` 使用 `resource://rawfile/index.html`
- 将 `taro-app/dist/` 内容复制到 `entry/src/main/resources/rawfile`
- 若保留 `TaroHybridManager.init({ rawFileName })`，不要写 `rawfile`，应写 rawfile 内部相对子目录，例如 `static`

## 已验证过的命令

2026-04-29 已通过：

```powershell
npm run multi:typecheck
npm run build:rn
npm run rn:android
```

`npm run rn:android` 曾成功安装并启动到 Android 模拟器：

```text
BUILD SUCCESSFUL
Installed on 1 device.
Starting: Intent ... com.petcare.tarorn/.MainActivity
```

2026-04-30 已通过：

```powershell
npm run multi:typecheck
npm run build:rn
npm run build:harmony
```

`npm run build:harmony` 会出现图片和入口体积超过 Webpack 推荐值的 warning，原因是当前图片素材约 1.7 MB 到 2.1 MB 一张，不影响产物生成。

### 变更归档 (2026-04-30)

1. **鸿蒙布局适配问题修复**：移除了 `react-native-safe-area-context` 的 `SafeAreaView` 包装层，因为在鸿蒙系统（RNOH）上，这个库可能导致异常的内边距重叠或无法正确充满屏幕。现在的替代方案是判断 `Platform.OS === 'harmony'`，然后直接给根级 View 添加 `paddingTop: StatusBar.currentHeight` 来避开状态栏。
2. **鸿蒙工程内部化整合**：废弃了原先游离于主工作区之外的 `RNHmPetCare` 鸿蒙壳工程。将其原封不动地移动到了 `taro-app/harmony`。
3. **引入自动化构建同步脚本**：新建了 `taro-app/scripts/sync-harmony.mjs`。现在的 `npm run build:harmony` 成功构建完 `taro-app/dist` 之后，会自动执行该脚本，把文件同步复制到鸿蒙侧的 `rawfile` 目录下，彻底消除了手动复制和同步的繁琐。

## 后续维护建议

1. 跨端公共业务数据可以抽到 `taro-app/src/data/`，减少页面重复。
2. RN 页面样式优先用数字 style，不要重新引入 Web CSS。
3. 每次改 RN 页面后，至少跑：

```powershell
npm run multi:typecheck
npm run build:rn
```

4. 如果要真机/模拟器验证，再跑：

```powershell
npm run rn:android
```

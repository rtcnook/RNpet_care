# 泡泡爪爪 Taro RN 应用

这个目录是当前 App 的主体工程，目标平台为 React Native 和 Taro Harmony Hybrid。

完整上下文见仓库根目录：

```text
PROJECT_CONTEXT.md
```

## 常用命令

建议在仓库根目录执行：

```powershell
npm run multi:install
npm run multi:typecheck
npm run build:rn
npm run build:harmony
npm run rn:reset-cache
npm run rn:android
npm run rn:harmony
```

iOS 需要在 macOS 执行：

```bash
npm run ios:pods
npm run rn:ios
```

当前目录也可以执行：

```powershell
npm install
npm run typecheck
npm run build:rn
```

## 主要目录

```text
src/pages/index/index.rn.tsx  RN 首页
src/pages/index/index.tsx     Taro 页面源文件，保留作跨端参考
src/assets/images             图片资源
android                       RN Android 原生工程
ios                           RN iOS 原生工程
config/index.js               Taro 编译配置
src/index.html                Harmony Hybrid/H5 HTML 模板
```

## RN 注意事项

RN 页面不要重新引入 Web CSS 写法。优先使用 `StyleSheet.create` 和数字样式，避免运行时出现 `"NaNpx"`、`display: block`、字符串 `fontSize` 等警告。

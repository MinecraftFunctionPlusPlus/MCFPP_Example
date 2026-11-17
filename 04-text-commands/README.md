# 文本与原版命令

text 样式、悬停/点击、翻译、命令语句块及插值。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/text` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.text:main
```

## 预期结果

显示金色标题、绿色积分、悬停说明和点击填入 /help；#points showcase_text 为 25。

## 插件操作

在命令块中体验命令/选择器补全、折叠和缩进；在插值 points 上导航、重命名。游戏内悬停/点击文本。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

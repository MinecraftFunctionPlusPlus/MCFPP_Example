# 数据模型与泛型

组合继承、工厂、结构类型、泛型和可选字段。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/models` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.models:main
```

## 预期结果

输出 `spawn`、`7`、`7`、`0`、`13`。缺失的 `amount` 使用默认值 `7`，已有的 `0` 保持为零。最后一项来自运行时坐标 `5 + 8`。

## 插件操作

在 marker、box 后输入点体验补全；查看 Marker 的类型层次；从 new 跳转工厂；对 Reward.amount 查找用法。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

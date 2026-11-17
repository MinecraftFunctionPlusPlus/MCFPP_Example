# 原版资源整合

数据文件、函数标签、advancement 回调和资源包。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/resources` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.resources:main
```

## 预期结果

输出 build/resources 数据包及 build/resources-resources 资源包。main 显示欢迎消息/粒子；使用望远镜触发 advancement 回调，#uses showcase_resources 加一。

## 插件操作

在 .mcfunction 中补全粒子/坐标；在 advancement、predicate 和函数标签中体验 JSON Schema；在游戏同时加载两种包并切换中英文。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

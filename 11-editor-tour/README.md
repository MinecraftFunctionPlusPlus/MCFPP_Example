# 编辑器与文档导览

跨文件导入/别名、文档悬停、重命名、格式化和 API 文档。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/editor` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.editor:main
```

## 预期结果

跨文件解析 Mission 别名、Task 工厂和 reward，输出任务名与 30。mcfpp doc --format both 生成 build/docs 的 HTML 和 JSON 文档。

## 插件操作

按插件导览练习导航、重命名、Find Usages、Call/Type Hierarchy、结构视图、格式化、导入优化和快速修复。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

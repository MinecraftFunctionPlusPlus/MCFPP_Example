# 实体模板与上下文

实体字段、类型化引用、选择器和 forEachAt。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/entities` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.entities:main
```

## 预期结果

生成两个方块展示实体，独立字段分别为 19、20，两个实体都有 showcase_visited 标签；cleanup 清理它们。

main 调用 spawnFromTemplate，使用构造函数、模板默认值与 template.summon() 生成实体，再通过类型化 EntityRef 写入和调用实体成员。DSB 需要包含本仓库随附运行时补丁的版本，见[重建说明](../tools/runtime/README.md)。

## 插件操作

在 template 与 first 后分别输入点，查看模板值和实体引用的成员；导航 entity var、entity func 和 forEachAt 的上下文参数。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

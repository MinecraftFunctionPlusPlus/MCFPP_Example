# 展示实体与调度

26.3 浮点、属性 setter、tick/loop/schedule 和渲染预览。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/animation` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.animation:main
```

## 预期结果

生成石头物品展示实体，从高度 4 弹跳下降，50 tick 后到达 0。timers 演示每隔 10 tick 重复三次，以及 20 tick 后的延迟任务。

## 插件操作

main 旁选择 Run (Render)，按 Play。尝试暂停、单 tick、自由镜头、Reset、PNG 导出；对 previewDisplay 使用 Test (Render)。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

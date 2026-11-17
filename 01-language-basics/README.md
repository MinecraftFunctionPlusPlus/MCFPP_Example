# 语言基础与 26.3 浮点

变量、范围循环、条件、递归、默认参数和版本指令。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/basics` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.basics:main
```

## 预期结果

聊天输出 15、120、2.5。默认参数奖励为 15，显式奖励为 17。

## 插件操作

悬停 sumTo 看文档；在 award(10, 7) 查看参数提示；开启 Inlay Hints；观察 #if 的活动分支和折叠分支。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

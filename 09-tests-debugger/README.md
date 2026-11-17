# 源码测试与调试

测试生命周期、禁用测试、递归、断点和结构值观察。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/debugger` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.debugger:main
```

## 预期结果

main 输出 4、6、9。两个源码测试通过，一个禁用测试跳过；每条测试执行 BeforeEach/AfterEach。

## 插件操作

在 result = recurse(3) 处断点，选择 Debug；尝试 Step Into/Over/Out，Watches 添加 payload.values[1]，应为 9。移除 Disabled 可体验失败定位，练习后恢复。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

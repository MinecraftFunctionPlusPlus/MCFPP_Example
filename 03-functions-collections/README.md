# 函数值与集合

lambda、函数引用、捕获、map/filter/fold 和字符串。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/collections` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.collections:main
```

## 预期结果

输出 5、8、6、10、mcfpp。两个输入值 1、2 演示奇偶过滤和映射；map 返回新集合，原列表保持原值。

## 插件操作

查看 map 的 lambda 签名；对 doubled 查找用法或重命名；在回调中设置断点，观察 multiplier 捕获值。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

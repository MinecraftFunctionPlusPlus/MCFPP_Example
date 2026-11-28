# ScoreRef 与 NBTRef

显式地址、同步读取、复制引用和值缺失处理。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/references` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.references:main
```

## 预期结果

#player showcase_points 为 11；storage showcase:references 的 first 为 21、second 为 99；missing 的 tryRead 返回 false。

## 用枚举读取原生 NBT

在 [round_state.mcfpp](src/main/mcfpp/round_state.mcfpp) 中，`RoundState.running` 是第二个成员，声明序号为 `1`，绑定的 NBT 为 `5b`。运行 `main` 后会打印 `running`。在游戏里执行以下命令，分别可以看到输入的整数 `5` 和写回的字节 `5b`。

```mcfunction
/data get storage showcase:references roundInput
/data get storage showcase:references roundOutput
```

## 插件操作

在回调里输入 `state.` 可补全 `value`、`identifier`、`data`。在[枚举测试](src/test/mcfpp/round_state_test.mcfpp)的 `var state: RoundState = running` 中，对 `running` 执行“转到定义”会跳到枚举声明。测试还验证了未知值和缺失值会保留上一次成功写出的结果。

查看 ScoreRef、NBTRef<int> 与 tryRead 的签名；跳转标准库源码；在读取回调内调试实际数值。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[src/test/mcfpp](src/test/mcfpp)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

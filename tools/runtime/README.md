# 示例所需的 DSB 运行时

这些补丁来自 [DatapackSandbox](https://github.com/Alumopper/DatapackSandbox)，基线提交为 `cc9ae9634813b0087be0d9d41384f679ec240ca5`。上游许可证见 [LICENSE](LICENSE)。仓库保存源码补丁，不分发工具 JAR。

按以下顺序应用：live-debug → render-nbt → render-ui → render-performance → quoted-nbt → examples-runtime → uuid-origin → enum-root-match → block-display-state → numeric-nbt-text → score-read。前五个补丁恢复插件使用的 26.3、JSONL 调试和渲染能力。后续补丁覆盖示例用到的命令行为。

- `execute summon` 使用新实体作为执行者，并保持原执行位置和维度。
- 末尾的 `execute if/unless` 返回结果，支持 `float_value_check` 和实体计数；连续的 `store` 写入同一次执行结果。
- 实体 NBT 的 `UUID` 返回四个有符号整数。物品实体的 `execute on origin` 用当前 `Thrower` 查找实体，支持跨维度访问。
- 根复合标签匹配保留标量的 NBT 类型和数值精度。Example 05 用它读取枚举的各个数字表示。
- `scoreboard players get` 读取缺失分数时报告失败，已有的零分仍然读取成功。
- 方块展示实体接受字符串方块 ID 和含 `id` 的复合标签。Example 06 使用字符串指定默认方块状态。
- 26.1 起，NBT 数字文本保留类型后缀，默认以金色显示数字、红色显示后缀。
- 命令追踪的差异和输出只保存本命令新增内容，避免复制历史及子函数输出。
- CLI `check` 默认关闭命令追踪；显式追踪参数、清单 trace 断言和 trace 导出步骤启用完整追踪。普通截图也按需关闭追踪；世界状态、输出与覆盖统计继续记录。

## 重建

需要 Git、JDK 25；首次构建需要联网获取 Gradle 和依赖。在示例仓库根目录执行：

```sh
git clone -c core.autocrlf=false https://github.com/Alumopper/DatapackSandbox.git build/DatapackSandbox
cd build/DatapackSandbox
git checkout cc9ae9634813b0087be0d9d41384f679ec240ca5
git apply ../../tools/runtime/mcfpp-live-debug.patch
git apply ../../tools/runtime/mcfpp-render-nbt.patch
git apply ../../tools/runtime/mcfpp-render-ui.patch
git apply ../../tools/runtime/mcfpp-render-performance.patch
git apply ../../tools/runtime/mcfpp-quoted-nbt.patch
git apply ../../tools/runtime/mcfpp-examples-runtime.patch
git apply ../../tools/runtime/mcfpp-uuid-origin.patch
git apply ../../tools/runtime/mcfpp-enum-root-match.patch
git apply ../../tools/runtime/mcfpp-block-display-state.patch
git apply ../../tools/runtime/mcfpp-numeric-nbt-text.patch
git apply ../../tools/runtime/mcfpp-score-read.patch
./gradlew :cli:fatJar
```

Windows PowerShell 使用 `.\gradlew.bat :cli:fatJar`。输出为 `cli/build/libs/datapack-sandbox-cli.jar`，在示例验证命令中通过 `--dsb` 指定，也可通过插件的 DSB 运行时配置使用。

针对修复的检查：

```sh
./gradlew :core:test --tests moe.afox.dpsandbox.core.ExecuteCompositionTest --tests moe.afox.dpsandbox.core.CommandTraceOutputTest --tests moe.afox.dpsandbox.core.CommandExecuteAndSelectorTest --tests moe.afox.dpsandbox.core.NbtSchemaTest --tests moe.afox.dpsandbox.core.JsonValuesTest --tests moe.afox.dpsandbox.core.SpecialEntitiesTest
./gradlew :core:test --tests "moe.afox.dpsandbox.core.SandboxBehaviorTest.renders numeric nbt text with its type suffix and styles"
./gradlew :cli:test --tests moe.afox.dpsandbox.cli.CheckCommandTest --tests moe.afox.dpsandbox.cli.RenderCommandTest
```

此前应用前六个补丁时，验证二进制 SHA-256 为
`6041464481ca6017316e4d08c65a08cb2fc304aa8c5585a7a37ffc64b2352d44`。JDK 发行版和构建依赖会影响重新构建的二进制字节。

语义依据：[1.19.4 的 execute summon](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-19-4)、[26.3 的浮点谓词](https://feedback.minecraft.net/hc/en-us/articles/48913133328013-Minecraft-Java-Edition-26-3)、[20w12a 的 UUID 整数数组](https://www.minecraft.net/en-us/article/minecraft-snapshot-20w12a)。

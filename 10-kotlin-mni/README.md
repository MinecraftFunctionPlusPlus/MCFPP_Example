# Kotlin MNI 宏

显式绑定、类型化 quote DSL、内联回调和 Kotlin/JUnit。目标 **Minecraft 26.3**，**JDK 25**。

## 运行

IDEA 单独打开本目录；或在终端执行：

```sh
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

把 `build/mni` 放入世界的 `datapacks`，执行：

```mcfunction
/reload
/function showcase.mni:main
```

## 预期结果

answer 展开为 42；repeatFold 在数据包中计算 0+1+2+3=6。Kotlin/JUnit 验证 helper；[verify.dps.json](verify.dps.json) 执行生成的 main 并断言两项记分板结果。

完整运行验证使用仓库根目录的工具：

```sh
node tools/verify.mjs --example 10 --mode test --compiler /path/to/MCFPP-0.1.0.jar --dsb /path/to/datapack-sandbox-cli.jar
```

也可在本目录执行 mcfpp test 运行 Kotlin/JUnit，再用 DSB check verify.dps.json 检查已构建的数据包。当前开发版编译器在多文件源码测试的宏展开保存点中会触发 ConcurrentModificationException；这个例子采用独立 DSB 清单验证同一份实际宏输出。IDEA 中 Kotlin 测试可直接运行。

## 插件操作

先同步依赖；从显式 func 绑定跳转 Kotlin @JvmStatic 方法；查看注解类型字符串导航/补全与 quote DSL 类型提示。运行 ShowcaseMacrosTest，再用独立 DSB 清单验证宏输出。

源码：[main.mcfpp](src/main/mcfpp/main.mcfpp)。测试：[Kotlin/JUnit](src/test/kotlin/showcase/mni/ShowcaseMacrosTest.kt)、[DSB 清单](verify.dps.json)。Build 生成数据包；游戏或 DSB 执行数据包。工具配置见 [仓库首页](../README.md)，编辑器交互见 [插件导览](../docs/editor-tour.md)。

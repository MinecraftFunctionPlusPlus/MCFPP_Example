# 示例所需的 DSB 运行时

示例使用 Datapack Sandbox `1.3.0` 的统一运行时，默认 profile 为 Minecraft `26.3`。源码提交为 `95515fc77621c6bd7af100ec4ec676b46bbb16dc`。[DatapackSandbox 源码](https://github.com/Alumopper/DatapackSandbox) · [MIT 许可证](LICENSE)

从该提交以 JDK 25 执行 `./gradlew :cli:fatJar`，在 Windows 上使用 `.\gradlew.bat :cli:fatJar`。输出位于 `cli/build/libs/datapack-sandbox-cli.jar`。使用发布产物时可按同批次的 `SHA256SUMS.txt` 核对。

```sh
node tools/verify.mjs --compiler /path/to/MCFPP-0.1.0.jar --mode test --dsb /path/to/datapack-sandbox-cli.jar
node tools/render-animation.mjs --dsb /path/to/datapack-sandbox-cli.jar
```

`mcfpp test` 可以通过 `--dsb-jar` 或 `DSB_JAR` 读取这份 JAR。MCFPP 的 IntelliJ 插件内置相同版本的 CLI。

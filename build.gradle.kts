plugins { base }

// Each numbered directory is a standalone CLI project.
val verifyExamples by tasks.registering(Exec::class) {
    group = "verification"
    description = "Build showcases and run source tests when a DSB JAR is configured."
    val compilerJar = providers.gradleProperty("compilerJar").orElse(providers.environmentVariable("MCFPP_COMPILER_JAR"))
    val dsbJar = providers.gradleProperty("dsbJar").orElse(providers.environmentVariable("DSB_JAR"))
    commandLine("node", "tools/verify.mjs")
    compilerJar.orNull?.let { args("--compiler", it) }
    dsbJar.orNull?.let { args("--mode", "build", "--mode", "test", "--dsb", it) }
    if (providers.gradleProperty("offlineExamples").orNull == "true") args("--offline")
}

tasks.check { dependsOn(verifyExamples) }

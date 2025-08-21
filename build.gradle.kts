plugins {
    kotlin("jvm") version "1.9.23"
    id("mcfpp-gradle") version "1.0.2-SNAPSHOT"
}

mcfpp {
    version = "1.21.4"
    description = "MCFPP Example Project"

}

repositories {
    mavenCentral()
    maven("https://nexus.mcfpp.top/repository/maven-public/")
    maven("https://jitpack.io")
    maven("https://maven.aliyun.com/nexus/content/groups/public/")
    maven("https://libraries.minecraft.net")
}

group = "top.mcfpp"
version = "1.0-SNAPSHOT"

dependencies {
    testImplementation("org.jetbrains.kotlin:kotlin-test")
    implementation("top.mcfpp:mcfpp:1.0.2-SNAPSHOT")
}

tasks.test {
    useJUnitPlatform()
}
kotlin {
    jvmToolchain(21)
}
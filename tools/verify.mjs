#!/usr/bin/env node
// Run public CLI commands; keep every command's output and exit status.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const options = { modes: [], examples: [], java: "java", compiler: process.env.MCFPP_COMPILER_JAR, dsb: process.env.DSB_JAR };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--offline") options.offline = true;
    else if (flag === "--list") options.list = true;
    else if (["--compiler", "--java", "--dsb", "--mode", "--example"].includes(flag)) {
        const value = argv[++i];
        if (!value || value.startsWith("--")) throw new Error(flag + " requires a value");
        if (flag === "--mode") options.modes.push(value);
        else if (flag === "--example") options.examples.push(value);
        else options[flag.slice(2)] = value;
    } else if (flag === "--help" || flag === "-h") {
        console.log("node tools/verify.mjs [--compiler JAR] [--java JAVA] [--dsb JAR] [--offline]\n" +
            "  --example 01|directory-name  Select a project; repeatable\n" +
            "  --mode build|check|test|ide|docs|debug|render  Default: build; repeatable\n" +
            "  --list  Print the selected projects\n" +
            "MCFPP_COMPILER_JAR and DSB_JAR supply default JAR paths. Requires Node.js 20+ and JDK 25.");
        process.exit(0);
    } else throw new Error("Unknown option: " + flag);
}
let projects = fs.readdirSync(root).filter(name => /^\d\d-/.test(name) &&
    fs.existsSync(path.join(root, name, "mcfpp.toml"))).sort();
if (options.examples.length) projects = projects.filter(name =>
    options.examples.some(selected => selected === name || name.startsWith(selected + "-")));
if (!projects.length) throw new Error("No example matches --example");
if (options.list) { console.log(projects.join("\n")); process.exit(0); }
const modes = [...new Set(options.modes.length ? options.modes : ["build"])];
const commands = {
    build: ["build"], check: ["check"], test: ["test"], ide: ["ide-model", "--json"],
    docs: ["doc", "--format", "both"], debug: ["build", "--debug-info"], render: ["build", "--render-info"],
};
for (const mode of modes) if (!(mode in commands)) throw new Error("Unknown mode: " + mode);
if (modes.includes("test") && !options.dsb) throw new Error("--mode test requires --dsb or DSB_JAR");
for (const key of ["compiler", "dsb"]) if (options[key]) {
    options[key] = path.resolve(options[key]);
    if (!fs.statSync(options[key]).isFile()) throw new Error("Missing " + key + " JAR: " + options[key]);
}
const executable = options.compiler ? options.java : "mcfpp";
const prefix = options.compiler ? ["-Dfile.encoding=UTF-8", "-jar", options.compiler] : [];
const destination = path.join(root, "build", "verification");
fs.mkdirSync(destination, { recursive: true });
const results = [];
for (const name of projects) for (const mode of modes) {
    const project = path.join(root, name);
    const args = [...prefix, ...commands[mode]];
    if (mode === "test") args.push("--dsb-jar", options.dsb, "--dsb-java", options.java);
    if (options.offline) args.push("--offline");
    const log = path.join(destination, name + "-" + mode + ".log");
    console.log("[" + name + "] " + mode);
    const started = Date.now();
    const output = fs.openSync(log, "w");
    let processResult;
    try {
        processResult = spawnSync(executable, args, {
            cwd: project, stdio: ["ignore", output, output],
            shell: !options.compiler && process.platform === "win32",
        });
        // MNI combines Kotlin/JUnit with a DSB manifest over the exported datapack.
        const manifest = path.join(project, "verify.dps.json");
        if (mode === "test" && processResult.status === 0 && fs.existsSync(manifest)) {
            processResult = spawnSync(executable, [...prefix, "build", ...(options.offline ? ["--offline"] : [])], {
                cwd: project, stdio: ["ignore", output, output],
                shell: !options.compiler && process.platform === "win32",
            });
            if (processResult.status === 0) processResult = spawnSync(options.java, [
                "-jar", options.dsb, "check", manifest,
                "--report-file", path.join(project, "build/dsb-report.json"),
            ], { cwd: project, stdio: ["ignore", output, output] });
        }
    } finally { fs.closeSync(output); }
    let failure = processResult.error?.message;
    if (processResult.status === 0) {
        try {
            if (mode === "debug" || mode === "render") {
                const subdirectory = mode === "debug" ? "debug" : "preview";
                const metadata = path.join(project, "build", subdirectory, "mcfpp." + mode + ".json");
                JSON.parse(fs.readFileSync(metadata, "utf8"));
            } else if (mode === "ide") {
                const model = JSON.parse(fs.readFileSync(path.join(project, ".mcfpp/ide-model.json"), "utf8"));
                if (model.minecraftVersion !== "26.3") failure = "IDE model does not target 26.3";
            } else if (mode === "build") {
                const config = fs.readFileSync(path.join(project, "mcfpp.toml"), "utf8");
                const packName = config.match(/^name\s*=\s*"([^"]+)"/m)?.[1];
                const metadata = JSON.parse(fs.readFileSync(path.join(project, "build", packName, "pack.mcmeta"), "utf8"));
                if (JSON.stringify(metadata.pack.min_format) !== "[121,0]") failure = "Datapack does not target 26.3";
            }
        } catch (error) { failure = error.message; }
    }
    const record = { example: name, mode, passed: processResult.status === 0 && !failure,
        exitCode: processResult.status, seconds: (Date.now() - started) / 1000,
        log: path.relative(root, log).replaceAll("\\", "/") };
    if (failure) record.error = failure;
    if (mode === "test") {
        const report = path.join(project, "build/tests/mcfpp/results.json");
        if (fs.existsSync(report)) record.sourceTests = JSON.parse(fs.readFileSync(report, "utf8"));
        const datapackReport = path.join(project, "build/dsb-report.json");
        if (fs.existsSync(datapackReport)) record.datapackTests = JSON.parse(fs.readFileSync(datapackReport, "utf8"));
    }
    results.push(record);
    fs.writeFileSync(path.join(destination, "results.json"), JSON.stringify(results, null, 2) + "\n");
    console.log("  " + (record.passed ? "PASS" : "FAIL") + " (" + record.seconds.toFixed(1) + "s): " + record.log);
    if (!record.passed) {
        if (failure) console.log("  " + failure);
        console.log(fs.readFileSync(log, "utf8").split(/\r?\n/).slice(-22).join("\n"));
    }
}
const failures = results.filter(result => !result.passed);
console.log((results.length - failures.length) + "/" + results.length + " checks passed; build/verification/results.json");
process.exitCode = failures.length ? 1 : 0;

#!/usr/bin/env node
// Generate actual DSB screenshots with a load-tag overlay that starts the sample before ticking.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
let dsb = process.env.DSB_JAR, java = "java";
for (let i = 0; i < args.length; i++) {
    if (args[i] === "--dsb") dsb = args[++i];
    else if (args[i] === "--java") java = args[++i];
    else throw new Error("Usage: node tools/render-animation.mjs --dsb JAR [--java JAVA]");
}
if (!dsb) throw new Error("Set --dsb or DSB_JAR");
dsb = path.resolve(dsb);
const destination = path.join(root, "build/verification/render");
const overlay = path.join(destination, "overlay");
fs.mkdirSync(path.join(overlay, "data/minecraft/tags/function"), { recursive: true });
fs.writeFileSync(path.join(overlay, "pack.mcmeta"), JSON.stringify({
    pack: { description: "MCFPP screenshot entrypoint", min_format: [121, 0], max_format: [121, 0] },
}, null, 2));
fs.writeFileSync(path.join(overlay, "data/minecraft/tags/function/load.json"),
    JSON.stringify({ values: ["showcase.animation:main"] }, null, 2));
const results = [];
for (const ticks of [0, 50]) {
    const stem = path.join(destination, "animation-" + ticks);
    const log = fs.openSync(stem + ".log", "w");
    let execution;
    try {
        execution = spawnSync(java, [
            "-jar", dsb, "run", "--version", "26.3",
            "--pack", path.join(root, "07-display-animation/build/animation"), "--pack", overlay,
            "--world", path.join(root, "tools/animation-world.json"), "--load", "--ticks", String(ticks),
            "--snapshot-file", stem + ".json", "--screenshot-file", stem + ".png",
            "--camera-position", "6,68,-8", "--camera-yaw", "26.5", "--camera-pitch", "15",
            "--screenshot-width", "960", "--screenshot-height", "540",
            "--outputs-file", stem + "-outputs.jsonl", "--report-file", stem + "-report.json",
        ], { cwd: root, stdio: ["ignore", log, log] });
    } finally { fs.closeSync(log); }
    if (execution.status !== 0) throw new Error("DSB failed: " + stem + ".log");
    const snapshot = JSON.parse(fs.readFileSync(stem + ".json", "utf8"));
    const display = snapshot.entities.find(entity => entity.uuid === "00000000-0000-0000-0000-000000000049");
    if (!display) throw new Error("Display was not created");
    const translation = display.nbt.transformation.translation;
    const y = Array.isArray(translation) ? translation[1] : translation.y;
    const expected = ticks === 0 ? 4 : 0;
    if (Math.abs(y - expected) > 0.00001) throw new Error("At tick " + ticks + ": y=" + y + ", expected " + expected);
    results.push({ ticks, y, screenshot: path.relative(root, stem + ".png").replaceAll("\\", "/") });
    console.log("PASS tick " + ticks + ": y=" + y + "; " + stem + ".png");
}
fs.writeFileSync(path.join(destination, "results.json"), JSON.stringify(results, null, 2) + "\n");

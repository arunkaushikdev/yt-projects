// Checks our workflow files, before we push them to GitHub
import fs from "node:fs";
import yaml from "js-yaml";

let failed = false;
function check(file, ok, text) {
  console.log(`${file.padEnd(12)} ${ok ? "ok  " : "FAIL"} ${text}`);
  if (!ok) failed = true;
}

for (const file of ["test.yml", "release.yml"]) {
  const text = fs.readFileSync(`.github/workflows/${file}`, "utf8");
  const job = Object.values(yaml.load(text).jobs)[0];
  check(file, job["runs-on"] === "windows-latest", "runs on Windows");
  check(file, !/ghp_|-----BEGIN/.test(text), "no secret in the file");

  // The order of the steps matters: build, then test, then release
  const runs = job.steps.map((step) => step.run).filter(Boolean);
  const at = (name) => runs.findIndex((run) => run.includes(name));
  check(file, at("build") < at("npm test"), "build runs before test");
  if (file === "release.yml") {
    check(file, at("npm test") < at("release"), "test runs before release");
  }
}
process.exit(failed ? 1 : 0);

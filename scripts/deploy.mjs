// Deploy script: checks, builds and publishes the site to Cloudflare (npm run deploy)
// Only Ming Ming runs this. Agents never deploy (AGENTS.md).
import { execSync } from "node:child_process";

// Run a command and return what it prints
const read = (command) => execSync(command, { encoding: "utf8" }).trim();

// Run a command with its output on screen, and stop the deploy if it fails
// Each command is one string because npm and npx only start through a shell on Windows
function run(command) {
  try {
    execSync(command, { stdio: "inherit" });
  } catch (error) {
    console.error(`\nDeploy stopped: "${command}" failed.`);
    process.exit(error.status ?? 1); // pass on the command's own exit code
  }
}

// Clean tree only, so the live site always matches a commit
if (read("git status --porcelain")) {
  console.error(
    "Uncommitted files found. Commit them, move them, or list them in .git/info/exclude.\n" +
      "This repo may be public, so check before committing.",
  );
  process.exit(1);
}

// The commit being deployed, and whether GitHub has it yet
const commit = read("git rev-parse --short HEAD");
if (!read("git branch -r --contains HEAD")) {
  console.warn(`Warning: commit ${commit} hasn't been pushed yet.`);
}

// Check, build and publish
run("npm run lint");
run("npm run build");
run(`npx wrangler deploy --message "commit ${commit}"`); // the commit shows in Cloudflare's version list

// What to check by hand after every deploy
console.log(`
Deployed ${commit} on ${new Date().toLocaleDateString("en-CA")}
  1. Open the live page.
  2. Check the link preview in WhatsApp.
  3. If a speed figure is published for this site, measure it again today.
`);

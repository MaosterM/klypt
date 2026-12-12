// Hook: lints each JS or TS file Claude edits (PostToolUse on Edit and Write)
// Claude Code sends the finished tool call as JSON on stdin. Exit code 2 shows
// stderr to Claude, so lint problems get fixed in the same turn they appear.
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

// Read the tool call that just ran
const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path ?? "";

// Only lint the file types the ESLint config covers
if (!/\.(ts|tsx|js|jsx|mjs)$/.test(filePath)) process.exit(0);

// Use the project's own ESLint; skip quietly before npm install has run
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const eslintBin = path.join(projectDir, "node_modules", "eslint", "bin", "eslint.js");
if (!existsSync(eslintBin)) process.exit(0);

// Run ESLint on just this file, with node directly (no shell, so paths with spaces are safe)
const result = spawnSync(
  process.execPath,
  [eslintBin, "--max-warnings", "0", "--no-warn-ignored", filePath], // warnings fail too, per the definition of done
  { cwd: projectDir, encoding: "utf8" },
);

// Report problems to Claude; a clean file passes silently
if (result.status !== 0) {
  console.error(result.stdout || result.stderr || `ESLint exited with code ${result.status}`);
  process.exit(2);
}

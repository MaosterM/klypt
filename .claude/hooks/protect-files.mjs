// Hook: stops Claude from editing secret files and the npm lockfile (PreToolUse on Edit and Write)
// Claude Code sends the pending tool call as JSON on stdin. Exit code 2 blocks
// the edit and shows stderr to Claude, so it can suggest the right command instead.
import { readFileSync } from "node:fs";
import path from "node:path";

// Decide whether an agent may edit this file
// fileName: e.g. ".env.local"   relativePath: e.g. "app/page.tsx" (forward slashes)
function isProtected(fileName, relativePath) {
  // Real env files hold secrets; .env.example only documents variable names, so it stays editable
  const isEnvFile = /^\.env(\..+)?$/.test(fileName) && fileName !== ".env.example";
  // The lockfile changes only through npm install, never by hand
  const isLockfile = fileName === "package-lock.json";
  // Git's own files are never edited directly
  const isGitInternal = relativePath.startsWith(".git/");
  return isEnvFile || isLockfile || isGitInternal;
}

// Read the tool call that is about to run
const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path ?? "";
if (!filePath) process.exit(0);

// Work out the file name and its path inside the project
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const fileName = path.basename(filePath);
const relativePath = path.relative(projectDir, filePath).split(path.sep).join("/");

// Block the edit and tell Claude why
if (isProtected(fileName, relativePath)) {
  console.error(
    `Blocked: ${relativePath} is protected. Env files hold secrets, package-lock.json changes only through npm, and .git is managed by git.`,
  );
  process.exit(2);
}

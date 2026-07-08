/**
 * Auto-updates the metadata block at the top of CLAUDE.md with:
 * - last updated date (real time, when this script runs)
 * - the current git branch
 *
 * Run this:
 *   - manually: node scripts/update-doc-metadata.js
 *   - automatically on every commit via a Husky pre-commit hook (recommended — see README)
 *
 * It only touches the block between the METADATA_START / METADATA_END markers,
 * so the rest of CLAUDE.md is never overwritten.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const CLAUDE_MD_PATH = path.join(__dirname, '..', 'CLAUDE.md');

function getCurrentBranch() {
  if (process.env.GITHUB_REF_NAME) {
    return process.env.GITHUB_REF_NAME;
  }

  try {
    return execSync('git rev-parse --abbrev-ref HEAD').toString().trim();
  } catch {
    return 'unknown';
  }
}

function getFormattedDate() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

function updateMetadata() {
  const content = fs.readFileSync(CLAUDE_MD_PATH, 'utf8');

  const branch = getCurrentBranch();
  const date = getFormattedDate();

  const newBlock = `<!-- METADATA_START -->
> **Last updated:** ${date}
> **Current branch at last update:** \`${branch}\`
> **Maintainer:** You — see [Contacts & ownership](https://<your-docs-site-url>/contacts)
<!-- METADATA_END -->`;

  const updated = content.replace(
    /<!-- METADATA_START -->[\s\S]*?<!-- METADATA_END -->/,
    newBlock
  );

  fs.writeFileSync(CLAUDE_MD_PATH, updated, 'utf8');

  // Also write a small JSON file the docs site can import to show the same info on the website.
  const metadataJsonPath = path.join(__dirname, '..', 'docs-site-metadata.json');
  fs.writeFileSync(
    metadataJsonPath,
    JSON.stringify({ lastUpdated: date, branch }, null, 2)
  );

  console.log(`CLAUDE.md metadata updated — branch: ${branch}, date: ${date}`);
}

updateMetadata();

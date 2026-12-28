// Boost X entry: validate POSTS.json beside this file and publish a
// normalized copy for the grader. Node 22 standard library only; no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type PostsFile = { posts: string[] };

const POST_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function normalizePost(value: unknown, index: number): string {
  if (typeof value !== "string") {
    fail(`posts[${index}] must be a string URL`);
  }
  const match = POST_PATTERN.exec(value.trim());
  if (!match) {
    fail(
      `posts[${index}] must look like https://x.com/<handle>/status/<digits>, got: ${value}`,
    );
  }
  const [, handle, statusId] = match;
  return `https://x.com/${handle}/status/${statusId}`;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "POSTS.json");

  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("POSTS.json must be a JSON object");
  }

  const postsValue = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(postsValue)) {
    fail("POSTS.json must contain a \"posts\" array");
  }
  if (postsValue.length < 1 || postsValue.length > 4) {
    fail(`posts must contain 1 to 4 URLs, got ${postsValue.length}`);
  }

  const posts = postsValue.map((value, index) => normalizePost(value, index));

  if (new Set(posts).size !== posts.length) {
    fail("posts must not contain duplicates");
  }

  const output: PostsFile = { posts };
  const text = `${JSON.stringify(output, null, 2)}\n`;

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "POSTS.json"), text, "utf8");
  } catch (err) {
    fail(
      `cannot write POSTS.json to ${outputDir}: ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  process.stdout.write(text);
}

main();

import { readFileSync } from "node:fs";

const posts = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);

if (
  !Array.isArray(posts) ||
  posts.some((post) => typeof post !== "string" || post.trim() === "")
) {
  throw new Error("POSTS.json must be a JSON array of non-empty strings");
}

for (const post of posts) {
  console.log(post);
}

console.log(`total: ${posts.length}`);

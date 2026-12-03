import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);

const posts = data?.posts;

if (
  !Array.isArray(posts) ||
  posts.length === 0 ||
  posts.some((post) => typeof post !== "string" || post.trim() === "")
) {
  throw new Error(
    "POSTS.json must be an object with a non-empty posts array of non-empty strings",
  );
}

for (const post of posts) {
  console.log(post);
}

console.log(`total: ${posts.length}`);

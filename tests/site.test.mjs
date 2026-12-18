import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { after, before, test } from "node:test";

// Build real Astro routes without adding test posts to the author's collection.
const root = mkdtempSync(resolve(".blog-test-"));
const output = (path) => readFileSync(join(root, "dist", path), "utf8");

before(() => {
	for (const path of [
		"src",
		"public",
		"tsconfig.json",
		"astro.config.ts",
		"tailwind.config.ts",
		"postcss.config.cjs",
		"package.json",
	]) {
		cpSync(path, join(root, path), {
			recursive: true,
			filter: (file) => resolve(file) !== resolve("src/content/post"),
		});
	}
	const posts = join(root, "src/content/post");
	mkdirSync(posts, { recursive: true });
	for (let i = 0; i < 52; i++) {
		writeFileSync(
			join(posts, `entry-${i}.md`),
			`---
title: Entry ${i}
description: A sample post that exercises the production publishing pipeline.
publishDate: "${i === 0 ? "2024-12-31" : "2025-01-01"}"
updatedDate: "2025-02-05"
ogImage: "/icon.png"
draft: ${i === 51}
---
## First
### Nested
## Last
`,
		);
	}

	execFileSync(process.execPath, [resolve("node_modules/astro/astro.js"), "build"], {
		cwd: root,
		env: { ...process.env, TZ: "America/Los_Angeles", ASTRO_TELEMETRY_DISABLED: "1" },
		stdio: ["ignore", "ignore", "inherit"],
	});
});
after(() => rmSync(root, { recursive: true, force: true }));

test("archive pages link both ways and use the same calendar date across a UTC year boundary", () => {
	const first = output("posts/index.html");
	const second = output("posts/2/index.html");
	assert.match(first, /rel="next" href="\/posts\/2\/?"/);
	assert.match(second, /rel="prev" href="\/posts\/?"/);
	assert.match(first, />\s*2025\s*<\/span>/);
	assert.match(second, />\s*2024\s*<\/span>/);
	assert.match(second, /href="\/posts\/entry-0\/"/);
	assert.match(second, />12\/31<\/time>/);
	assert.doesNotMatch(first + second + output("rss.xml"), /entry-51/);
});

test("sharing metadata keeps the original date, modification date and custom image", () => {
	const post = output("posts/entry-1/index.html");
	assert.match(post, /content="2025-01-01T00:00:00.000Z" property="article:published_time"/);
	assert.match(post, /content="2025-02-05T00:00:00.000Z" property="article:modified_time"/);
	assert.match(post, /content="https:\/\/ianpark\.dev\/icon.png" property="og:image"/);
	assert.doesNotMatch(post, /og:image:width/);
});

test("nested headings are linked from the contents list", () => {
	const post = output("posts/entry-1/index.html");
	const toc = post.match(/<nav aria-label="Table of contents".*?<\/nav>/s)?.[0];
	assert.ok(toc);
	assert.match(toc, /href="#first".*?<ul.*?href="#nested".*?<\/ul>.*?href="#last"/s);
	assert.match(post, /<h3 id="nested"/);
});

test("only posts show a back-to-top link and every page has named controls", () => {
	for (const path of [
		"index.html",
		"about/index.html",
		"404.html",
		"posts/index.html",
		"posts/entry-0/index.html",
	]) {
		const html = output(path);
		assert.match(html, /aria-label="Search writings"/);
		assert.match(html, /role="switch"/);
		assert.equal(html.includes('href="#top"'), path === "posts/entry-0/index.html");
		if (html.includes('href="#top"')) assert.match(html, /id="top"/);
	}
	const home = output("index.html");
	assert.doesNotMatch(home, /href="\/about\/?"/);
	assert.doesNotMatch(home, /aria-label="Instagram"/);
	assert.match(home, /Work, and Inspirations/);
});

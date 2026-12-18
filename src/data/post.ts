import { type CollectionEntry, getCollection } from "astro:content";
import { menuLinks, siteConfig } from "@/site-config";

type Post = CollectionEntry<"post">;

export function postPath(post: Post) {
	return `${menuLinks.posts.path}${post.slug}/`;
}

export function getPostSortDate({ data }: Post) {
	return siteConfig.sortPostsByUpdatedDate && data.updatedDate
		? data.updatedDate
		: data.publishDate;
}

export async function getAllPosts() {
	const posts = await getCollection("post", ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => getPostSortDate(b).getTime() - getPostSortDate(a).getTime());
}

// Map preserves the archive's descending order, including across year boundaries.
export function groupPostsByYear(posts: Post[]) {
	const groups = new Map<number, Post[]>();
	for (const post of posts) {
		const year = getPostSortDate(post).getUTCFullYear();
		const group = groups.get(year);
		if (group) group.push(post);
		else groups.set(year, [post]);
	}
	return Array.from(groups);
}

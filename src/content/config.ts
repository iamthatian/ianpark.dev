import { defineCollection, z } from "astro:content";

const postDate = z.union([z.string().min(1), z.date()]).pipe(z.coerce.date());

const post = defineCollection({
	schema: ({ image }) =>
		z.object({
			coverImage: z
				.object({
					alt: z.string(),
					src: image(),
				})
				.optional(),
			description: z.string().min(50).max(160),
			draft: z.boolean().default(false),
			ogImage: z.string().optional(),
			publishDate: postDate,
			title: z.string().max(60),
			updatedDate: postDate.optional(),
		}),
	type: "content",
});

export const collections = { post };

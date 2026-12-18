import type { Root } from "mdast";
import { toString as mdastToString } from "mdast-util-to-string";
import getReadingTime from "reading-time";
import type { Plugin } from "unified";

export const remarkReadingTime: Plugin<[], Root> = () => (tree, file) => {
	const { frontmatter } = file.data.astro as { frontmatter: Record<string, unknown> };
	frontmatter.minutesRead = getReadingTime(mdastToString(tree)).text;
};

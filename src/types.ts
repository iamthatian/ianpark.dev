export interface SiteConfig {
	author: string;
	date: {
		locale: string | string[] | undefined;
		options: Intl.DateTimeFormatOptions;
	};
	description: string;
	lang: string;
	ogLocale: string;
	sortPostsByUpdatedDate: boolean;
	title: string;
}

export type SiteMeta = {
	title: string;
	description?: string;
	ogImage?: string;
} & (
	| { type: "home" | "about" | "posts" | "404" }
	| { type: "post"; publishDate: Date; updatedDate?: Date }
);

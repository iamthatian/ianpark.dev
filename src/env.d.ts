/// <reference types="astro/client" />
/// <reference path="../.astro/types.d.ts" />

declare module "@pagefind/default-ui" {
	declare class PagefindUI {
		constructor(arg: unknown);
		destroy(): void;
	}
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

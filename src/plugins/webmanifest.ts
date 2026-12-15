import { mkdir, writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";
import sharp from "sharp";
import { siteConfig } from "../site.config";

const icons = [
	{ src: "icons/apple-touch-icon.png", size: 180 },
	{ src: "icons/icon-192.png", size: 192 },
	{ src: "icons/icon-512.png", size: 512 },
];

export const webmanifest: AstroIntegration = {
	name: "webmanifest",
	hooks: {
		"astro:build:done": async ({ dir }) => {
			await mkdir(new URL("icons/", dir), { recursive: true });
			for (const { src, size } of [...icons, { src: "favicon-32x32.png", size: 32 }]) {
				const image = await sharp("public/icon.png")
					.resize(size, size, { fit: "contain", background: "transparent" })
					.png()
					.toBuffer();
				await writeFile(new URL(src, dir), image);
			}

			const manifest = {
				name: siteConfig.title,
				short_name: "Ian's Blog",
				description: siteConfig.description,
				lang: siteConfig.lang,
				icons: icons.map(({ src, size }) => ({ src, sizes: `${size}x${size}`, type: "image/png" })),
				start_url: "/",
				background_color: "#000000",
				theme_color: "#2bbc8a",
				display: "standalone",
			};
			await writeFile(new URL("manifest.webmanifest", dir), JSON.stringify(manifest, null, 2));
		},
	},
};

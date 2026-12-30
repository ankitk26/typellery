import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	staged: {
		"*": "vp check --fix",
	},
	lint: {
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",
			"vite-plus/vitest-matcher-types": "error",
		},
		jsPlugins: [
			{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
		],
		options: { typeAware: true, typeCheck: true },
	},
	fmt: {
		ignorePatterns: [".void/**", ".void-wrangler.jsonc"],
		useTabs: true,
		tabWidth: 4,
		printWidth: 80,
		sortImports: {
			newlinesBetween: false,
		},
		sortTailwindcss: {
			stylesheet: "./src/index.css",
			functions: ["clsx", "cn"],
		},
	},
	plugins: lazyPlugins(() => [react(), tailwindcss()]),
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});

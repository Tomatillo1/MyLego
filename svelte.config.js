import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Fonctions Node (sharp et argon2 sont des modules natifs : pas d'edge).
		// Région arn1 (Stockholm) : au plus près de la base Supabase (eu-north-1).
		adapter: adapter({ runtime: 'nodejs22.x', regions: ['arn1'] })
	}
};

export default config;

// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.olaverselab.com',
	// /v1/warmup was removed: models start on demand. Old links land on the quickstart.
	redirects: { '/get-started/warm-up': '/get-started/quickstart' },
	integrations: [
		starlight({
			title: 'Olaverse Lab Docs',
			description:
				'Documentation for the Olaverse API: decisions, document extraction, language identification, diacritic restoration, text to speech and question generation, built for English and African languages.',
			logo: { src: './src/assets/logo.png', alt: 'Olaverse Lab' },
			favicon: '/favicon.ico',
			customCss: ['./src/styles/olaverse.css'],
			// Dark by default, like the website and console: on a first visit, before Starlight
			// reads the saved theme, store "dark". A later choice in the theme picker (Light,
			// Auto) is kept, because this only runs once per browser.
			head: [
				{
					tag: 'script',
					content:
						"try{if(!localStorage.getItem('ola-theme-init')){localStorage.setItem('ola-theme-init','1');if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','dark')}}catch(e){}",
				},
			],
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Olaverse-Labs' },
				{ icon: 'external', label: 'Developer console', href: 'https://console.olaverselab.com' },
			],
			sidebar: [
				{
					label: 'Get started',
					items: [
						{ label: 'Introduction', link: '/' },
						{ label: 'Quickstart', slug: 'get-started/quickstart' },
						{ label: 'Agent skill', slug: 'get-started/agent-skill' },
						{ label: 'AI agents (MCP)', slug: 'get-started/mcp' },
						{ label: 'Example use cases', slug: 'get-started/use-cases' },
						{ label: 'Buy through Azure Marketplace', slug: 'get-started/azure-marketplace' },
					],
				},
				{
					label: 'Capabilities',
					items: [
						{ label: 'Decisions', slug: 'api/decisions' },
						{ label: 'Document extraction', slug: 'api/extraction' },
						{ label: 'Language identification', slug: 'api/language-id' },
						{ label: 'Diacritic restoration', slug: 'api/diacritics' },
						{ label: 'Text to speech', slug: 'api/speech' },
						{ label: 'Question generation', slug: 'api/questions' },
						{ label: 'Exam questions & quizzes', slug: 'api/exam-questions' },
					],
				},
				{
					label: 'Cookbooks',
					items: [
						{ label: 'Overview', slug: 'cookbooks' },
						{ label: 'Triage a support ticket', slug: 'cookbooks/support-ticket-triage' },
						{ label: 'Read a mobile-money message', slug: 'cookbooks/mobile-money-message' },
						{ label: 'Route messages by language', slug: 'cookbooks/language-routing' },
						{ label: 'Build an FAQ from articles', slug: 'cookbooks/faq-from-articles' },
					],
				},
				{
					label: 'Inference API',
					items: [
						{ label: 'Overview', slug: 'api/overview' },
						{ label: 'Authentication', slug: 'get-started/authentication' },
						{ label: 'OpenAI & OpenRouter clients', slug: 'get-started/compatibility' },
					],
				},
				{
					label: 'Troubleshooting',
					items: [
						{ label: 'Errors', slug: 'reference/errors' },
						{ label: 'Retries and timeouts', slug: 'troubleshooting/retries' },
					],
				},
				{
					label: 'Models',
					items: [
						{ label: 'Model catalog', slug: 'reference/models' },
						{ label: 'Supported languages', slug: 'reference/languages' },
					],
				},
				{
					label: 'Account',
					items: [{ label: 'Pricing', slug: 'reference/billing' }],
				},
			],
		}),
	],
});

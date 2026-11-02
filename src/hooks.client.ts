import type { HandleClientError } from '@sveltejs/kit/hooks';
import posthog from 'posthog-js';
import { PUBLIC_POSTHOG_PROJECT_TOKEN, PUBLIC_POSTHOG_HOST } from '$app/env/public';

export async function init() {
	const token = PUBLIC_POSTHOG_PROJECT_TOKEN;
	if (!token) return;

	posthog.init(token, {
		api_host: PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
		defaults: '2026-01-30',
		capture_exceptions: true,
		cookieless_mode: 'always',
		ui_host: 'https://us.posthog.com'
	});
}

export const handleError: HandleClientError = async ({ kind, error }) => {
	if (kind === 'app' || kind === 'framework') {
		return error;
	}
	posthog.captureException(error);
	return { message: error.message, status: 500 };
};

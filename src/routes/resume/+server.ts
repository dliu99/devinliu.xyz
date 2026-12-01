import { redirect } from '@sveltejs/kit';

export const prerender = false;

export function GET() {
	redirect(302, 'https://github.com/dliu99/resume/blob/main/resume.pdf');
}

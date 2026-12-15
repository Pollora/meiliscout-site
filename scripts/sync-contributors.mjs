// Writes src/data/contributors.json and public/contributors/<login>.png from the GitHub API.
// The avatars are served by the site itself (the CSP allows no third-party images).
// On any network failure the files already committed are kept and the build goes on.
import { writeFile, mkdir } from 'node:fs/promises';

const REPO = 'Pollora/MeiliScout';
const headers = { 'User-Agent': 'meiliscout-site', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };

try {
	const res = await fetch(`https://api.github.com/repos/${REPO}/contributors?per_page=100`, { headers });
	if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
	const people = (await res.json()).filter((c) => c.type === 'User');
	await mkdir('public/contributors', { recursive: true });
	for (const c of people) {
		const img = await fetch(`${c.avatar_url}${c.avatar_url.includes('?') ? '&' : '?'}s=192`, { headers });
		if (!img.ok) throw new Error(`avatar of ${c.login}: ${img.status}`);
		await writeFile(`public/contributors/${c.login}.png`, Buffer.from(await img.arrayBuffer()));
	}
	await writeFile('src/data/contributors.json', JSON.stringify(people.map((c) => ({ login: c.login, commits: c.contributions, url: c.html_url })), null, '\t') + '\n');
	console.log(`sync-contributors: ${people.length} contributors`);
} catch (e) {
	console.warn(`sync-contributors: kept the committed list (${e.message})`);
}

// Writes src/data/contributors.json and public/contributors/<login>.png from the GitHub API.
// Who counts: anyone with a merged pull request or a commit linked to their account, bots and the
// maintainers listed in EXCLUDE left out. (The contributors endpoint alone misses people whose commits
// use an e-mail that is not tied to their GitHub account, but whose pull requests were merged.)
// The list is alphabetical and carries no counts: it must not rank anyone.
// The avatars are served by the site itself (the CSP allows no third-party images).
// On any network failure the files already committed are kept and the build goes on.
import { writeFile, mkdir } from 'node:fs/promises';

const REPO = 'Pollora/MeiliScout';
// ogorzalka maintains the project; qhonnart-dot is the same person as quentinhnrt, who stays on the list.
const EXCLUDE = new Set(['ogorzalka', 'qhonnart-dot']);
const headers = { 'User-Agent': 'meiliscout-site', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
const api = async (path) => {
	const res = await fetch(`https://api.github.com${path}`, { headers });
	if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${path}`);
	return res.json();
};

try {
	const people = new Map();
	const get = (u) => people.get(u.login) ?? people.set(u.login, { login: u.login, prs: 0, commits: 0, url: u.html_url, avatar: u.avatar_url }).get(u.login);

	for (const c of await api(`/repos/${REPO}/contributors?per_page=100`)) if (c.type === 'User') get(c).commits = c.contributions;
	for (let page = 1; page <= 10; page++) {
		const prs = await api(`/repos/${REPO}/pulls?state=closed&per_page=100&page=${page}`);
		for (const pr of prs) if (pr.merged_at && pr.user.type === 'User') get(pr.user).prs++;
		if (prs.length < 100) break;
	}

	const list = [...people.values()].filter((p) => !EXCLUDE.has(p.login)).sort((a, b) => a.login.toLowerCase().localeCompare(b.login.toLowerCase()));
	await mkdir('public/contributors', { recursive: true });
	const out = [];
	for (const p of list) {
		const img = await fetch(`${p.avatar}${p.avatar.includes('?') ? '&' : '?'}s=192`, { headers });
		if (!img.ok) throw new Error(`avatar of ${p.login}: ${img.status}`);
		await writeFile(`public/contributors/${p.login}.png`, Buffer.from(await img.arrayBuffer()));
		const profile = await api(`/users/${p.login}`);
		out.push({ login: p.login, name: profile.name ?? null, url: p.url });
	}
	await writeFile('src/data/contributors.json', JSON.stringify(out, null, '\t') + '\n');
	console.log(`sync-contributors: ${out.length} contributors`);
} catch (e) {
	console.warn(`sync-contributors: kept the committed list (${e.message})`);
}

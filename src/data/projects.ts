export const types = ['Redesign', 'Web app', 'E-commerce'];
export const sectors = ['Culture', 'Health', 'Industry'];
export const years = ['2026', '2025', '2024'];

const names = ['Harbour Museum', 'Northside Clinic', 'Ferro Works', 'Open Stage', 'Greenleaf Pharmacy', 'Atlas Foundry', 'City Library', 'Pulse Physio', 'Kiln Ceramics', 'Riverside Festival', 'Bright Dental', 'Orbit Tooling'];

export const projects = names.map((title, i) => ({
	title,
	type: types[(i * 2 + Math.floor(i / 4)) % 3],
	sector: sectors[i % 3],
	year: years[Math.floor(i / 2) % 3],
}));

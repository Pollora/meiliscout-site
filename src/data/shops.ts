// Twelve real shops of the national database of open shops: https://www.data.gouv.fr/datasets/base-nationale-des-commerces-ouverte
// © OpenStreetMap contributors, ODbL. `node` is the shop's number there: https://www.openstreetmap.org/node/<node>
export const types = ['Bakery', 'Bicycle', 'Books', 'Cheese'];
export const regions = ['Auvergne-Rhône-Alpes', 'Bretagne', 'Île-de-France'];
export const wheelchair = ['Yes', 'Limited', 'No'];

export const shops = [
	{ name: 'Antoinette', type: 'Bakery', town: 'Lyon', region: 'Auvergne-Rhône-Alpes', wheelchair: 'Yes', node: 7409831466 },
	{ name: "L'Astrolabe", type: 'Books', town: 'Rennes', region: 'Bretagne', wheelchair: 'Yes', node: 13072147616 },
	{ name: 'Quatrehomme', type: 'Cheese', town: 'Paris', region: 'Île-de-France', wheelchair: 'Limited', node: 3177451578 },
	{ name: 'La Vie Cyclette', type: 'Bicycle', town: 'Rennes', region: 'Bretagne', wheelchair: 'Yes', node: 8892008522 },
	{ name: 'Le Phénix', type: 'Books', town: 'Paris', region: 'Île-de-France', wheelchair: 'No', node: 1430900295 },
	{ name: 'La Laiterie Grenobloise', type: 'Cheese', town: 'Grenoble', region: 'Auvergne-Rhône-Alpes', wheelchair: 'Limited', node: 1784965889 },
	{ name: 'BaraBio', type: 'Bakery', town: 'Quimper', region: 'Bretagne', wheelchair: 'Yes', node: 826841485 },
	{ name: 'À Vos Vélos', type: 'Bicycle', town: 'Paris', region: 'Île-de-France', wheelchair: 'No', node: 7925920826 },
	{ name: 'Librairie la Dérive', type: 'Books', town: 'Grenoble', region: 'Auvergne-Rhône-Alpes', wheelchair: 'Limited', node: 1403066375 },
	{ name: 'Copains', type: 'Bakery', town: 'Paris', region: 'Île-de-France', wheelchair: 'Yes', node: 1691558834 },
	{ name: 'Le Cyclub', type: 'Bicycle', town: 'Villeurbanne', region: 'Auvergne-Rhône-Alpes', wheelchair: 'No', node: 2133524478 },
	{ name: 'La Petite Librairie', type: 'Books', town: 'Brest', region: 'Bretagne', wheelchair: 'Limited', node: 1535416755 },
];

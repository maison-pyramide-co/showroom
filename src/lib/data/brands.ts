import baro from '$lib/assets/images/brands/baro.jpg';
import burc from '$lib/assets/images/brands/burc.jpg';
import celia from '$lib/assets/images/brands/celia.jpg';
import eera from '$lib/assets/images/brands/eera.jpg';
import esber from '$lib/assets/images/brands/esber.png';
import ilio from '$lib/assets/images/brands/ilio.webp';
import lehona from '$lib/assets/images/brands/lehona.webp';
import levuma from '$lib/assets/images/brands/levuma.webp';
import mantu from '$lib/assets/images/brands/mantu.jpg';
import morphine from '$lib/assets/images/brands/morphine.jpg';
import nawbar from '$lib/assets/images/brands/nawbar.webp';
import okhtein from '$lib/assets/images/brands/okhtein.webp';
import paris from '$lib/assets/images/brands/paris.jpg';
import pedro from '$lib/assets/images/brands/pedro.jpg';
import roksanda from '$lib/assets/images/brands/roksanda.jpg';
import salamoon from '$lib/assets/images/brands/salamoon.webp';
import sev from '$lib/assets/images/brands/sev.jpg';
import vivetta from '$lib/assets/images/brands/vivetta.jpg';
import yasmin from '$lib/assets/images/brands/yasmin.jpg';
import crida from '$lib/assets/images/brands/crida.webp';
import lacca from '$lib/assets/images/brands/lacca.webp';
import pn11 from '$lib/assets/images/brands/pn11.webp';
import rossi from '$lib/assets/images/brands/rossi.webp';

export type Brand = {
	id: number;
	name: string;
	category: string[];
	joorLink?: string;
	description: string;
	image: any;
};

const raw: Brand[] = [
	{
		id: 9,
		name: 'Roksanda',
		image: roksanda,
		category: ['rtw'],
		joorLink: '',
		description: `Founded in London by Roksanda Ilinčić, ROKSANDA is a luxury womenswear brand known for its woman-centered approach to dressing and unmistakable visual language. Defined by bold color, sculptural silhouettes, modern cuts and refined detailing, the brand creates sophisticated pieces that feel both empowering and instantly recognizable.`
	},
	{
		id: 16,
		name: 'Burc Akyol',
		image: burc,
		category: ['rtw'],
		joorLink: '',
		description: `Launched in Paris in 2019, Burc Akyol explores the tension between sensuality and austerity. The son of a tailor, the French-Turkish designer brings sharp tailoring, fluid draping and his Ottoman heritage into a wardrobe that moves freely between genders. Winner of the Fashion Trust Arabia Prize in 2022 and the ANDAM Pierre Bergé Prize in 2025, he was also a finalist for the LVMH Prize in 2023.`
	},
	{
		id: 3,
		name: 'Christopher Esber',
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/christopheresber',
		image: esber,
		description: `Christopher Esber is known for precise tailoring, sensual cut-outs and innovative textiles. Traditional techniques meet a restrained, modern hand in collections that feel confident, luxurious and easy to wear.`
	},
	{
		id: 24,
		name: 'Yasmin Mansour',
		image: yasmin,
		category: ['rtw'],
		joorLink: '',
		description: `Founded in Doha in 2014, Yasmin Mansour creates sculptural prêt-à-couture defined by intricate pleating and architectural volume. Her work won the Fashion Trust Arabia Prize for Eveningwear in 2024 and took her to the semi-finals of the LVMH Prize in 2025, confirming her as one of the region's leading voices in fashion.`
	},
	{
		id: 11,
		name: 'Vivetta',
		image: vivetta,
		category: ['rtw'],
		joorLink: '',
		description: `Vivetta is a Made in Italy brand where craftsmanship, visual culture and surrealist imagination come together. With nostalgic references, playful femininity and unexpected details such as embroidered hands and faces, the brand creates whimsical pieces with a distinctive sense of personality.`
	},
	{
		id: 10,
		name: 'Mantu',
		image: mantu,
		category: ['rtw'],
		joorLink: '',
		description: `Mantù is an Italian womenswear label named after Mantova, founded in 2008 by Castor. Built on meticulous Made in Italy craftsmanship, the brand delivers refined wardrobe pieces that combine clean design with an effortless, modern attitude.`
	},
	{
		id: 8,
		name: 'SEV',
		image: sev,
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/sophieetvoila',
		description: `SEV is the ready-to-wear evolution of Sophie et Voilà, the Bilbao bridal house. It brings the same precise cut and clean lines to a modern wardrobe, from sharp tailoring to occasion pieces.`
	},
	{
		id: 2,
		name: 'Morphine Archive',
		category: ['rtw'],
		joorLink: '',
		image: morphine,
		description: `Morphine is an archive of one-of-a-kind designer pieces, each individually sourced and chosen for its design, rarity and place in fashion history. From collectible runway pieces to iconic tailoring, it brings the most influential names in fashion back into today's wardrobe. Unique pieces, in a curated selection by Morphine x MP Showroom.`
	},
	{
		id: 4,
		name: 'Celia B',
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/celiab',
		image: celia,
		description: `Celia B is an ode to freedom, a celebration of the joy of life in all its forms. The brand designs fun, statement and timeless pieces with a passion for textiles, a slight obsession with quality and a sensibility for craftsmanship.`
	},
	{
		id: 26,
		name: 'Crida',
		image: crida,
		category: ['rtw'],
		joorLink: '',
		description: `Founded in 2020 by Cristina Parodi and Daniela Palazzi, CRIDA takes its name from the first letters of the two friends' names. The brand is known for feminine midi and long dresses, made entirely in Italy and named after Italian cities.`
	},

	{
		id: 28,
		name: 'Project N11',
		image: pn11,
		category: ['rtw'],
		joorLink: '',
		description: `Project N11 takes its inspiration from Argentina, between the calm of the countryside and the energy of Buenos Aires. European and English influences shape a contemporary wardrobe designed for comfort and confidence every day.`
	},
	{
		id: 27,
		name: 'Lacca',
		image: lacca,
		category: ['rtw'],
		joorLink: '',
		description: `Founded by Italian designer Claudio Ligato, LACCA made its debut at Milan Fashion Week in September 2026 with Collection 0. After a career that includes Roberto Cavalli, Maison Margiela, Jean Paul Gaultier and Elie Saab, Ligato brings together sculptural volumes, embroidery and macramé in pieces made in Italy, with removable sleeves and interchangeable collars that change the look of each garment.`
	},
	{
		id: 25,
		name: 'Sergio Rossi',
		image: rossi,
		category: ['ftw/acc'],
		joorLink: '',
		description: `Founded in 1951 by Sergio Rossi, who learned the craft from his shoemaker father, the house is one of the great names in Italian luxury footwear. Its shoes are still made in San Mauro Pascoli, in the heart of Romagna, where the brand's artisans pass their expertise from one generation to the next.`
	},
	{
		id: 13,
		name: 'Pedro Garcia',
		image: pedro,
		category: ['ftw/acc'],
		joorLink: '',
		description: `Pedro Garcia is a Spanish footwear brand rooted in a family shoemaking tradition dating back to 1925. Handcrafted in Elda, Spain, the brand combines artisanal expertise, refined materials and contemporary design to create timeless shoes and accessories with a distinctly modern Mediterranean spirit.`
	},
	{
		id: 12,
		name: 'Ilio Smeraldo',
		image: ilio,
		category: ['ftw/acc'],
		joorLink: '',
		description: `Made in Tuscany, Ilio Smeraldo reimagines the traditional Venetian furlana through a playful, contemporary lens. Combining Italian artisanal craftsmanship with unexpected colors, textures and distinctive details, the brand creates eclectic footwear that celebrates individuality, self-expression and effortless style, bringing a fresh perspective to Italian shoemaking heritage.`
	},
	{
		id: 6,
		name: "L'Atelier Nawbar",
		image: nawbar,
		category: ['jwl'],
		joorLink: 'https://www.jooraccess.com/lateliernawbar',
		description: `L'Atelier Nawbar is a fine jewelry house rooted in a family tradition that began in Beirut's gold souk in 1891. Sisters Tania and Dima, the fourth generation of Nawbar jewelers, bring a contemporary edge to this heritage.`
	},
	{
		id: 21,
		name: 'Okhtein',
		image: okhtein,
		category: ['jwl'],
		joorLink: '',
		description: `Okhtein, "two sisters" in Arabic, was founded in Cairo by Aya and Mounaz Abdelraouf. Known for sculptural bags in metal and leather, the house now brings the same bold language to fine jewelry.`
	},
	{
		id: 7,
		name: 'EÉRA',
		image: eera,
		category: ['jwl'],
		description: `Founded in Milan by Chiara Capitani and Romy Blanga, EÉRA redefines fine jewelry through bold, architectural designs inspired by industrial forms. Combining traditional Italian craftsmanship with a contemporary fashion sensibility, the house creates modern heirlooms in precious metals and natural stones, blending refined luxury with an unconventional, playful spirit.`
	},
	{
		id: 20,
		name: 'Levuma',
		image: levuma,
		category: ['jwl'],
		joorLink: '',
		description: `Founded in Antwerp by Ali Khalil, LEVUMA is a high jewelry maison rooted in a family diamond heritage that began in the 1930s. Named after a village in Sierra Leone, the house combines traditional craftsmanship and exceptional stones with a contemporary approach to design.`
	},

	{
		id: 17,
		name: 'K Salamoon',
		image: salamoon,
		category: ['jwl'],
		joorLink: '',
		description: `Led by Karole Salamoun, K Salamoon carries forward a family jewelry legacy dating back to 1907. Blending more than a century of savoir-faire with a contemporary and responsible approach, the house creates fine jewelry with a focus on craftsmanship, considered sourcing and enduring design.`
	},
	{
		id: 19,
		name: 'Lehona',
		image: lehona,
		category: ['jwl'],
		joorLink: '',
		description: `Made in Spain, LeHona redefines fine jewelry through its philosophy of “Jewellbeing”, celebrating individuality, self-expression and inner strength. Inspired by the spirit of the lioness, each creation is designed as a meaningful reminder to embrace authenticity, live in the present and celebrate the beauty of being true to oneself.`
	}

	// {
	// 	id: 22,
	// 	name: 'Paris Georgia',
	// 	image: paris,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded in 2015 by Paris Mitchell Temple and Georgia Cherrie, Paris Georgia is a New Zealand womenswear label known for its refined take on modern minimalism. Its collections celebrate the female form through sculpted silhouettes, subtle detailing and luxurious fabrics, balancing simplicity with a distinctly contemporary sensibility.'
	// },
	// {
	// 	id: 18,
	// 	name: 'Laquan Smith',
	// 	image: laquan,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded by Queens-born designer LaQuan Smith, the New York label has become known for its bold, confident approach to luxury womenswear. Formally launched in 2013, the brand combines sculpted silhouettes and meticulous craftsmanship with an unapologetically glamorous sensibility, with its collections headquartered and manufactured in New York City.'
	// },
	// {
	// 	id: 14,
	// 	name: 'Arrita Studio',
	// 	image: arrita,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded in 2022, Arrita Studio creates womenswear defined by thoughtful silhouettes, refined textures and understated femininity. With an emphasis on lasting quality over trends, the brand balances strength and softness through carefully sourced materials and a quiet, considered approach to contemporary dressing.'
	// },
	// {
	// 	id: 15,
	// 	name: 'Baro Lucas',
	// 	image: baro,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded by Álvaro Lucas in 2021, Baro Lucas is a Spanish fashion label based in Tordesillas, Valladolid. Rooted in tailoring and craftsmanship, the brand brings a contemporary perspective to luxury through precise construction, architectural silhouettes and an approach that finds distinction in simplicity.'
	// },
	// {
	// 	id: 1,
	// 	name: 'Menghi',
	// 	category: ['ftw/acc'],
	// 	joorLink: '',
	// 	image: menghi,
	// 	description:
	// 		'Menghi elevates plastic footwear into a luxury product through Made in Italy craftsmanship, innovation and over 40 years of technical expertise. Its collection explores new shapes, materials and production processes across footwear, bags and accessories, with a focus on customization and more sustainable, certified materials.'
	// },
];

export const slugify = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '') // strip accents
		.toLowerCase()
		.replace(/['’]/g, '') // l'atelier -> latelier
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');

export const brands = raw.map((b) => ({ ...b, slug: slugify(b.name) }));

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);

export const getRelatedBrands = (brand: Brand & { slug: string }, limit?: number) => {
	const related = brands.filter(
		(b) => b.id !== brand.id && b.category.some((c) => brand.category.includes(c))
	);
	return limit ? related.slice(0, limit) : related;
};

export default brands;

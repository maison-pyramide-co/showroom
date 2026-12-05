// import arrita from '$lib/assets/images/brands/arrita.jpg';
import baro from '$lib/assets/images/brands/baro.jpg';
import burc from '$lib/assets/images/brands/burc.jpg';
import celia from '$lib/assets/images/brands/celia.jpg';
// import desa from "$lib/assets/images/brands/desa.jpg";
import eera from '$lib/assets/images/brands/eera.jpg';
import esber from '$lib/assets/images/brands/esber.png';
import ilio from '$lib/assets/images/brands/ilio.jpg';
// import laquan from '$lib/assets/images/brands/laquan.jpg';
import lehona from '$lib/assets/images/brands/lehona.jpg';
import levuma from '$lib/assets/images/brands/levuma.jpg';
import mantu from '$lib/assets/images/brands/mantu.jpg';
// import menghi from '$lib/assets/images/brands/menghi.jpg';
import morphine from '$lib/assets/images/brands/morphine.jpg';
import nawbar from '$lib/assets/images/brands/nawbar.jpg';
import okhtein from '$lib/assets/images/brands/okhtein.jpg';
import paris from '$lib/assets/images/brands/paris.jpg';
import pedro from '$lib/assets/images/brands/pedro.jpg';
import roksanda from '$lib/assets/images/brands/roksanda.jpg';
// import rosantica from '$lib/assets/images/brands/rosantica.jpg';
import salamoon from '$lib/assets/images/brands/salamoon.jpg';
import sev from '$lib/assets/images/brands/sev.jpg';
import vivetta from '$lib/assets/images/brands/vivetta.jpg';
import yasmin from '$lib/assets/images/brands/yasmin.jpg';

export type Brand = {
	id: number;
	name: string;
	category: string[];
	joorLink?: string;
	description: string;
	image: any;
};

const raw: Brand[] = [
	// {
	// 	id: 1,
	// 	name: 'Menghi',
	// 	category: ['ftw/acc'],
	// 	joorLink: '',
	// 	image: menghi,
	// 	description:
	// 		'Menghi elevates plastic footwear into a luxury product through Made in Italy craftsmanship, innovation and over 40 years of technical expertise. Its collection explores new shapes, materials and production processes across footwear, bags and accessories, with a focus on customization and more sustainable, certified materials.'
	// },

	{
		id: 2,
		name: 'Morphine',
		category: ['rtw'],
		joorLink: '',
		image: morphine,
		description:
			'MORPHINE.ONLINE is a genderfluid, ageless and seasonless collective built around sustainability, fashion, craft and individualism. Through curated vintage and upcycled deadstock, the platform gives existing designs and materials a renewed life through limited, one-of-a-kind pieces.'
	},
	{
		id: 3,
		name: 'Christopher Esber',
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/christopheresber',
		image: esber,
		description:
			'Christopher Esber has built a global reputation for contemporary tailoring with a sophisticated approach, in the mixing of traditional techniques and mastering a restrained method for cut-out-clad silhouettes. The collections radiate confidence and strength reflecting an unwavering quality and innovation in cut and developed textiles; with a luxurious yet easy to wear approach.'
	},
	{
		id: 4,
		name: 'Celia B',
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/celiab',
		image: celia,
		description:
			'Celia B is an ode to freedom, a celebration of the joy of life in all its forms. We design fun, statement and timeless pieces with a passion for textiles, a slight obsession over quality and a sensibility for craftsmanship.'
	},
	{
		id: 5,
		name: 'Pedro Garcia',
		category: ['ftw/acc'],
		image: pedro,
		joorLink: '',
		description:
			'Pedro Garcia is a Spanish footwear brand rooted in a family shoemaking tradition dating back to 1925. Handcrafted in Elda, Spain, the brand combines artisanal expertise, refined materials and contemporary design to create timeless shoes and accessories with a distinctly modern Mediterranean spirit.'
	},
	{
		id: 6,
		name: "L'Atelier Nawbar",
		image: nawbar,
		category: ['jwl'],
		joorLink: 'https://www.jooraccess.com/lateliernawbar',
		description:
			'Stemming from a long-standing family of jewelers, L’Atelier Nawbar offers outstanding fine jewelry, as well as an engaging experience with traditional craftsmanship. Three generations of Nawbar jewelers preceded them, beginning with their great-great-grandfather, who founded the first family store in Beirut’s gold souk in 1881. Sisters Tania and Dima are the fourth generation of Nawbar jewelers, and have introduced a contemporary edge to their age-old family tradition.'
	},
	{
		id: 7,
		name: 'EÉRA',
		image: eera,
		category: ['jwl'],
		description:
			'Founded in Milan by Chiara Capitani and Romy Blanga, EÉRA redefines fine jewellery through bold, architectural designs inspired by industrial forms. Combining traditional Italian craftsmanship with a contemporary fashion sensibility, the house creates modern heirlooms in precious metals and natural stones, blending refined luxury with an unconventional, playful spirit.'
	},
	{
		id: 8,
		name: 'SEV',
		image: sev,
		category: ['rtw'],
		joorLink: 'https://www.jooraccess.com/sophieetvoila',
		description:
			'Sophie et Voilà, a Basque brand, has made its mark in the wedding dress market over the past decade. The brand offers timeless designs characterised by a mix of tradition and innovation.'
	},
	{
		id: 9,
		name: 'Roksanda',
		image: roksanda,
		category: ['rtw'],
		joorLink: '',
		description:
			'ROKSANDA is a luxury womenswear brand known for its woman-centred approach to dressing and unmistakable visual language. Defined by bold colour, sculptural silhouettes, modern cuts and refined detailing, the brand creates sophisticated pieces that feel both empowering and instantly recognisable.'
	},
	{
		id: 10,
		name: 'Mantu',
		image: mantu,
		category: ['rtw'],
		joorLink: '',
		description:
			'Mantù is an Italian womenswear label named after Mantova, founded in 2008 under the fashion expertise of the Castor company. Built on meticulous Made in Italy craftsmanship, the brand delivers refined wardrobe pieces that combine clean design with an effortless, modern attitude.'
	},
	{
		id: 11,
		name: 'Vivetta',
		image: vivetta,
		category: ['rtw'],
		joorLink: '',
		description:
			'Vivetta is an Italian Made in Italy brand where craftsmanship, visual culture and surrealist imagination come together. With nostalgic references, playful femininity and unexpected details such as embroidered hands and faces, the brand creates whimsical pieces with a distinctive sense of personality.'
	},
	{
		id: 12,
		name: 'Ilio Smeraldo',
		image: ilio,
		category: ['ftw/acc'],
		joorLink: '',
		description:
			'Made in Tuscany, Ilio Smeraldo reimagines the traditional Venetian furlana through a playful, contemporary lens. Combining Italian artisanal craftsmanship with unexpected colours, textures and distinctive details, the brand creates eclectic footwear that celebrates individuality, self-expression and effortless style, bringing a fresh perspective to Italian shoemaking heritage.'
	},
	// {
	// 	id: 14,
	// 	name: 'Arrita Studio',
	// 	image: arrita,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded in 2022, Arrita Studio creates womenswear defined by thoughtful silhouettes, refined textures and understated femininity. With an emphasis on lasting quality over trends, the brand balances strength and softness through carefully sourced materials and a quiet, considered approach to contemporary dressing.'
	// },
	{
		id: 15,
		name: 'Baro Lucas',
		image: baro,
		category: ['rtw'],
		joorLink: '',
		description:
			'Founded by Álvaro Lucas in 2021, Baro Lucas is a Spanish fashion label based in Tordesillas, Valladolid. Rooted in tailoring and craftsmanship, the brand brings a contemporary perspective to luxury through precise construction, architectural silhouettes and an approach that finds distinction in simplicity.'
	},
	{
		id: 16,
		name: 'Burc Akyol',
		image: burc,
		category: ['rtw'],
		joorLink: '',
		description:
			'Launched in Paris in 2019, Burc Akyol explores the tension between sensuality and austerity through a distinctly genderless approach to fashion. Developed in the designer’s Paris studio, its collections combine artisanal craftsmanship, refined materials and influences drawn from Akyol’s personal experiences and Ottoman heritage.'
	},
	{
		id: 17,
		name: 'K Salamoon',
		image: salamoon,
		category: ['jwl'],
		joorLink: '',
		description:
			'Led by Karole Salamoun, K Salamoon carries forward a family jewelry legacy dating back to 1907. Blending more than a century of savoir-faire with a contemporary and responsible approach, the house creates fine jewelry with a focus on craftsmanship, considered sourcing and enduring design.'
	},
	// {
	// 	id: 18,
	// 	name: 'Laquan Smith',
	// 	image: laquan,
	// 	category: ['rtw'],
	// 	joorLink: '',
	// 	description:
	// 		'Founded by Queens-born designer LaQuan Smith, the New York label has become known for its bold, confident approach to luxury womenswear. Formally launched in 2013, the brand combines sculpted silhouettes and meticulous craftsmanship with an unapologetically glamorous sensibility, with its collections headquartered and manufactured in New York City.'
	// },
	{
		id: 19,
		name: 'Lehona',
		image: lehona,
		category: ['jwl'],
		joorLink: '',
		description:
			'Made in Spain, LeHona redefines fine jewellery through its philosophy of “Jewellbeing”, celebrating individuality, self-expression and inner strength. Inspired by the spirit of the lioness, each creation is designed as a meaningful reminder to embrace authenticity, live in the present and celebrate the beauty of being true to oneself.'
	},
	{
		id: 20,
		name: 'Levuma',
		image: levuma,
		category: ['jwl'],
		joorLink: '',
		description:
			'Rooted in a diamond heritage that began with the Khalil family in the 1930s, LEVUMA is an Antwerp-based high jewelry maison shaped by generations of expertise. The house combines traditional craftsmanship and exceptional stones with a contemporary approach to design, creating pieces defined by precision, artistry and enduring quality.'
	},
	{
		id: 21,
		name: 'Okhtein',
		image: okhtein,
		category: ['jwl'],
		joorLink: '',
		description:
			'Founded by Egyptian sisters Aya and Mounaz Abdelraouf, OKHTEIN is a Cairo-rooted luxury house that brings together heritage, storytelling and craftsmanship. Drawing from art, history and cultural memory, the brand transforms Middle Eastern references into sculptural, handcrafted pieces through a refined contemporary lens.'
	},
	{
		id: 22,
		name: 'Paris Georgia',
		image: paris,
		category: ['rtw'],
		joorLink: '',
		description:
			'Founded in 2015 by Paris Mitchell Temple and Georgia Cherrie, Paris Georgia is a New Zealand womenswear label known for its refined take on modern minimalism. Its collections celebrate the female form through sculpted silhouettes, subtle detailing and luxurious fabrics, balancing simplicity with a distinctly contemporary sensibility.'
	},

	{
		id: 24,
		name: 'Yasmin Mansour',
		image: yasmin,
		category: ['rtw'],
		joorLink: '',
		description:
			'Rooted in Qatar, Yasmin Mansour is a prêt-à-couture house exploring a more purposeful approach to luxury fashion. Reimagined in 2020 around the creative potential of discarded materials, the brand combines high-end design with a focus on transformation, responsible creation and pushing the possibilities of sustainable fashion.'
	}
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

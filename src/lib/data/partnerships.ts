import p1 from '$lib/assets/images/partnerships/p1.webp';
import p2 from '$lib/assets/images/partnerships/p2.webp';
import p3 from '$lib/assets/images/partnerships/p3.webp';
import p4 from '$lib/assets/images/partnerships/p4.webp';
import p5 from '$lib/assets/images/partnerships/p5.webp';

const partnerships = [
	{
		id: 1,
		name: 'SAUDI 100 BRANDS',
		description:
			'Across multiple seasons of Saudi 100 Brands, the Saudi Fashion Commission’s flagship brand development programme, we have guided Saudi designers through strategy, mentorship, wholesale development and international market access, creating the exposure and capabilities needed to grow locally and globally.',
		client: 'SAUdi FASHION COMMISSION',
		country: 'SAUDI ARABIA',
		services: [
			'Programming & Mentorship',
			'Brand Strategy & Development',
			'Wholesale Development & Market Expansion',
			'International showcases & market activations',
			'Global industry engagement & access'
		],
		image: p1,
		width: 420
	},
	{
		id: 2,
		name: 'MADRID FASHION WEEK',
		description:
			'Our partnership with Mercedes-Benz Fashion Week Madrid connects Spanish designers with buyers, editors and industry leaders across the Middle East, Europe and the UK. Through the MP Showroom Prize, selected designers gain Paris market access and strategic guidance on commercial potential, creative identity and responsible design.',
		client: 'IFEMA MADRID',
		services: [
			'Buyer Relations',
			'Guest List Management',
			'Brand Strategy & Development',
			'Showroom Representation & Sales',
			'Jury, selection & awards programme support'
		],
		country: 'SPAIN',
		image: p2,
		width: 400
	},
	{
		id: 3,
		name: 'RIYADH FASHION WEEK',
		description:
			'For Riyadh Fashion Week 2024, we led showroom operations, sales and guest management across the six-day programme, connecting Saudi designers with international buyers, media and cultural talent.',
		client: 'SAUDI FASHION COMMISSION',
		services: [
			'Buyer Relations',
			'Guest List Management',
			'Showroom Operations',
			'Showroom Representation & Sales'
		],
		country: 'SAUDI ARABIA',
		image: p3,
		width: 540
	},
	{
		id: 5,
		name: 'THE JEWELRY EDIT',
		description:
			'Every year, in partnership with Couture Las Vegas, we bring The MP Showroom Jewelry Edit to the show: a curated multi-brand space presenting exciting emerging jewelry brands from around the world to the show’s international buyers.',
		client: 'THE COUTURE SHOW',
		country: 'LAS VEGAS',
		services: [
			'Brand Curation',
			'Showroom Operation',
			'Seasonal market programming',
			'Buyer relations & order management',
			'International showcases & market activations'
		],
		image: p5
	},
	{
		id: 4,
		name: 'FASHION TRUST ARABIA PRIZE',
		description:
			'For four consecutive years, we have been Fashion Trust Arabia’s official showroom and prize partner, giving winning designers showroom representation during Paris Fashion Week and commercial advisory.',
		client: 'FASHION TRUST ARABIA',
		services: [
			'Brand Strategy & Development',
			'Showroom Representation & Sales',
			'Wholesale Development & Market Expansion'
		],
		country: 'QATAR',
		image: p4,
		width: 540
	}
];

export default partnerships;

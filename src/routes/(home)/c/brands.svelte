<script lang="ts">
	import { brands } from '$lib/data/brands'; // whatever you export from that file
	import { onMount, tick } from 'svelte';
	import { gsap } from 'gsap/dist/gsap';

	const images = brands.map((b) => b.image).filter(Boolean) as string[];

	const SLOTS = 4;
	const INTERVAL = 3000; // time between cycles (ms)
	const STAGGER = 0.4; // delay between each slot (s)
	const DURATION = 0.9; // each slot's transition (s)

	let current = $state(images.slice(0, SLOTS));
	let incomingEls: HTMLImageElement[] = [];
	let slotEls: HTMLDivElement[] = [];

	let next = SLOTS;
	let busy = false;

	const preload = (src: string) =>
		new Promise<void>((resolve) => {
			const i = new Image();
			i.onload = i.onerror = () => resolve();
			i.src = src;
		});

	const swap = async () => {
		if (busy) return;
		busy = true;

		const batch = Array.from({ length: SLOTS }, (_, k) => images[(next + k) % images.length]);
		next = (next + SLOTS) % images.length;

		await Promise.all(batch.map(preload));

		const tl = gsap.timeline({ onComplete: () => (busy = false) });

		batch.forEach((src, i) => {
			const nxt = incomingEls[i];
			const cur = slotEls[i].querySelector<HTMLImageElement>('.cur')!;
			const at = i * STAGGER;

			tl.call(() => (nxt.src = src), [], at);

			// new image wipes in from the bottom, settling from a slight zoom
			tl.fromTo(
				nxt,
				{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.25 },
				{
					clipPath: 'inset(0% 0% 0% 0%)',
					scale: 1,
					duration: DURATION,
					ease: 'power3.inOut',
					onComplete: async () => {
						current[i] = src; // promote to the current layer
						await tick();
						gsap.set(nxt, { clipPath: 'inset(100% 0% 0% 0%)' }); // reset the overlay
						gsap.set(cur, { yPercent: 0 });
					}
				},
				at
			);

			// old image drifts up slightly for a parallax feel
			tl.to(cur, { yPercent: -12, duration: DURATION, ease: 'power3.inOut' }, at);
		});
	};

	onMount(() => {
		gsap.set(incomingEls, { clipPath: 'inset(100% 0% 0% 0%)' });
		const id = setInterval(swap, INTERVAL);
		return () => {
			clearInterval(id);
			gsap.killTweensOf([...incomingEls]);
		};
	});

	/*
	const images = brands.map((b) => b.image).filter(Boolean);

	const SLOTS = 4;
	let shown = $state(images.slice(0, SLOTS));
	let imgEls: HTMLImageElement[] = [];

	let next = SLOTS; // index of the next image to bring in

	const preload = (src: string) =>
		new Promise<void>((resolve) => {
			const i = new Image();
			i.onload = i.onerror = () => resolve();
			i.src = src;
		});

	const swap = async () => {
		// pick the next 4 images, wrapping around the array
		const batch = Array.from({ length: SLOTS }, (_, k) => images[(next + k) % images.length]);
		next = (next + SLOTS) % images.length;

		await Promise.all(batch.map(preload)); // no flash while they load

		shown = batch; // all 4 change in the same frame
	};

	onMount(() => {
		const id = setInterval(swap, 2000);
		return () => clearInterval(id);
	});
	*/
</script>

<section id="s-brands">
	<div class="t">
		{#each current as src, i}
			<div class="slot" bind:this={slotEls[i]}>
				<img class="cur" {src} alt="" />
				<img class="nxt" bind:this={incomingEls[i]} alt="" />
			</div>
		{/each}
		<!-- {#each shown as src, i}
			<img bind:this={imgEls[i]} {src} alt="" />
		{/each} -->
	</div>
	<div class="b">
		<h2 class="d-o">BRANDS</h2>
		<a href="/brands">DISCOVER OUR BRANDS</a>
	</div>
</section>

<style>
	section {
		padding: 160rem 90rem;
		@media (width < 770px) {
			padding: 80rem var(--p-i) 80rem;
		}
	}
	.t {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		@media (width < 770px) {
			grid-template-columns: 1fr 1fr;
		}
	}
	.b {
		margin-top: 24rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		@media (width < 770px) {
			margin-top: 32rem;
			justify-content: center;
		}
	}
	h2 {
		font-size: 30rem;
		font-weight: 450;
		@media (width < 770px) {
			font-size: 25rem;
			text-align: center;
		}
	}
	a {
		font-size: 14rem;
		padding: 4rem 24rem;
		background-color: black;
		color: white;
		/* border-radius: 99rem; */
	}
	.slot {
		position: relative;
		overflow: hidden;
		aspect-ratio: 3 / 4; /* adjust to taste */
	}

	.slot img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.nxt {
		will-change: clip-path, transform;
	}
</style>

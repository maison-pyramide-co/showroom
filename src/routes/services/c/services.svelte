<script lang="ts">
	import services from '$lib/data/services';
	import Service from './service.svelte';
	import banI from '$lib/assets/images/services/ban2.png';
</script>

<section id="s-services">
	<Service service={services[0]} id="1" />
	<figure>
		<img src={banI} alt="Services" />
		<figcaption>
			PARTNERING WITH INSTITUTIONS TO DEVELOP TALENT, BUILD PLATFORMS AND SHAPE FASHION MARKETS
		</figcaption>
	</figure>
	<Service service={services[1]} id="2" />
</section>

<style>
	section {
		/* padding-top: 120rem; */
		/* padding-top: 24rem; */
		@media (width < 770px) {
			/* padding-top: 48rem; */
		}
	}
	figure {
		height: 100dvh;
		/* margin-block: 140rem; */
		position: relative;
		object-position: top;
		@media (width < 770px) {
			/* margin-block: 56rem; */
		}
	}
	figcaption {
		position: absolute;
		left: 80rem;
		bottom: 80rem;
		color: white;
		font-size: 58rem;
		line-height: 80%;
		max-width: 1050rem;
		@media (width < 770px) {
			font-size: 20rem;
			line-height: 90%;
			left: 16rem;
			bottom: 24rem;
		}
	}
</style>

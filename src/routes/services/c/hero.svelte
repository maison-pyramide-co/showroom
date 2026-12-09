<script lang="ts">
	import LogoW from '$lib/assets/icons/logo-w.svelte';
	import banI from '$lib/assets/images/services/ban.png';
	import banMI from '$lib/assets/images/services/ban-m.png';
</script>

<section id="s-hero">
	<picture>
		<source srcset={banI} media="(min-width: 770px)" />
		<img src={banMI} width="auto" height="auto" alt="logo" />
	</picture>

	<a href="/" class="logo">
		<LogoW />
	</a>
	<div class="txt2 m-o">
		HELPING BRANDS ENTER NEW MARKETS, BUILD DISTRIBUTION AND GROW WHOLESALE SUSTAINABLY
	</div>
	<div class="txt2 d-o">
		HELPING BRANDS ENTER NEW<br />
		MARKETS, BUILD DISTRIBUTION AND<br />
		GROW WHOLESALE SUSTAINABLY
	</div>
</section>

<style>
	section {
		min-height: 100vh;
		min-height: 100dvh;
		padding-inline: var(--p-i);
		padding-bottom: 32rem;
		display: flex;
		flex-direction: column;
		color: white;
		position: relative;
		@media (width < 770px) {
			height: 800rem;
			min-height: unset;
			padding-bottom: 48rem;
		}
	}
	picture {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}
	.logo {
		padding-top: 72rem;
	}

	.txt2 {
		/* margin-top: 128rem; */
		position: absolute;
		bottom: 80rem;
		font-size: 56rem;
		line-height: 85%;
		/* margin-left: auto; */
		line-height: 85%;
		@media (width < 770px) {
			font-size: 20rem;
			line-height: 1;
			margin-top: 180rem;
			padding-right: 20rem;
		}
	}
</style>

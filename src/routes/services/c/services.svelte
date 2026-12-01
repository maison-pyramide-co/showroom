<script lang="ts">
	import services from '$lib/data/services';
	// import Service from './service.svelte';
	// let activeService = $state(null);

	// const toggleActiveService = (i: any) => {
	// 	activeService = activeService === i ? null : i;
	// };
</script>

<section id="s-services">
	<h2 data-ga="tr">SERVICES</h2>
	<ul>
		{#each services as service, i}
			<li class="service">
				<div>
					<h3>{service.name}</h3>
					<p>{service.description}</p>
					<ul>
						{#each service.services as srv}
							<li>{srv}</li>
						{/each}
					</ul>
				</div>
				<figure>
					<img src={service.image} alt="" />
				</figure>

				<!-- <Service {service} open={activeService == i} toggle={() => toggleActiveService(i)} /> -->
			</li>
		{/each}
	</ul>
</section>

<style>
	section {
		padding-top: 64rem;
		@media (width < 770px) {
			padding-top: 48rem;
		}
	}
	h2 {
		font-size: 20rem;
		font-weight: 500;
		text-align: center;
	}
	section > ul {
		margin-top: 96rem;
		/* max-width: 1050rem; */
		/* margin-inline: auto; */
		padding-inline: 60rem;
		@media (width < 770px) {
			margin-top: 40rem;
			padding-inline: var(--p-i);
		}
	}
	section > ul > li {
		display: flex;
		justify-content: space-between;
		&:not(:first-child) {
			margin-top: 40rem;
		}
	}
	.service > div {
		max-width: 750rem;
	}
	.service h3 {
		font-size: 30rem;
		line-height: 1;
		font-weight: 600;
		text-transform: uppercase;
	}
	.service p {
		margin-top: 24rem;
		font-size: 20rem;
		line-height: 120%;
	}
	.service ul {
		margin-top: 40rem;
		margin-left: 24rem;
	}
	.service figure {
		flex-shrink: 0;
		width: 510rem;
		aspect-ratio: 4/3;
		overflow: hidden;
	}
</style>

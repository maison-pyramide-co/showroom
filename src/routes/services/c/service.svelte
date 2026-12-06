<script lang="ts">
	const { service } = $props();
</script>

<div class="srvc">
	<div class="t">
		<h2>{service.name}</h2>
		<p>{service.description}</p>
	</div>
	<figure>
		<img src={service.image} alt={service.name} />
	</figure>

	<p class="services">
		{#each service.services as srvc, i}
			<span class="m-o">//</span>
			<span class="service">{srvc}</span> <br />
			<!-- {#if i < service.services.length - 1}<span class="sep"> // </span>{/if} -->
		{/each}
	</p>
</div>

<style>
	.srvc {
		padding-inline: 80rem;
		@media (width < 770px) {
			padding-inline: var(--p-i);
		}
	}
	.t {
		display: flex;
		gap: 50rem;
		@media (width < 770px) {
			flex-direction: column;
			gap: 24rem;
		}
	}
	h2 {
		flex-shrink: 0;
		width: 450rem;
		text-transform: uppercase;
		font-size: 40rem;
		line-height: 1;
		@media (width < 770px) {
			width: unset;
			font-size: 24rem;
		}
	}
	.t p {
		font-size: 20rem;
		line-height: 1.2;
		@media (width < 770px) {
			font-size: 16rem;
		}
	}
	figure {
		margin-block: 56rem;
		margin-inline: auto;
		width: 500rem;
		aspect-ratio: 4/3;
		@media (width < 770px) {
			width: unset;
			margin-block: 40rem;
		}
	}

	.services {
		max-width: 758px;
		margin-inline: auto;
		text-align: center;
		font-size: 20rem;
		line-height: 1.2;
		text-wrap: balance; /* optional: evens out line lengths */
		@media (width < 770px) {
			font-size: 16rem;
			text-align: left;
			line-height: 1.4;
		}
	}

	.sep {
		margin-right: 4rem;
		white-space: pre-wrap; /* keeps the spaces around // */
	}
</style>

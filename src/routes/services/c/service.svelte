<script lang="ts">
	const { service, id } = $props();
</script>

<div class="srvc">
	<div class="indx">0{id}</div>
	<div class="t">
		<h2>{service.name}</h2>
		<p>{service.description}</p>
	</div>
	<figure>
		<img src={service.image} alt={service.name} />
	</figure>

	<p class="services d-o">
		{#each service.services as srvc, i}
			<span class="service">{srvc}</span>
			{#if i < service.services.length - 1}<span class="sep"> // </span>{/if}
		{/each}
	</p>
	<ul class="m-o">
		{#each service.services as srvc, i}
			<li class="service">0{i + 1}// {srvc}</li>
		{/each}
	</ul>
</div>

<style>
	.srvc {
		padding-inline: 80rem;
		@media (width < 770px) {
			padding-inline: var(--p-i);
		}
	}
	.srvc .indx {
		text-align: center;
		font-size: 18rem;
		font-weight: 600;
		margin-bottom: 16rem;
		@media (width < 770px) {
			font-size: 14rem;
			text-align: left;
		}
	}
	.t {
		display: flex;
		flex-direction: column;
		gap: 40rem;
		align-items: center;
		justify-content: center;
		@media (width < 770px) {
			gap: 24rem;
		}
	}
	h2 {
		flex-shrink: 0;
		text-transform: uppercase;
		font-size: 40rem;
		line-height: 1;
		font-weight: 600;
		@media (width < 770px) {
			width: unset;
			font-size: 24rem;
		}
	}
	.t p {
		max-width: 970rem;
		font-size: 20rem;
		line-height: 1.2;
		text-align: center;
		@media (width < 770px) {
			font-size: 16rem;
			text-align: left;
		}
	}
	figure {
		margin-block: 40rem;
		margin-inline: auto;
		width: 500rem;
		aspect-ratio: 4/3;
		@media (width < 770px) {
			width: unset;
		}
	}

	.services {
		max-width: 900rem;
		margin-inline: auto;
		text-align: center;
		font-size: 18rem;
		line-height: 1.2;
		text-wrap: balance; /* optional: evens out line lengths */
		@media (width < 770px) {
			font-size: 16rem;
			text-align: left;
			line-height: 1.4;
		}
	}
	ul {
		display: flex;
		flex-direction: column;
		gap: 8rem;
	}
	ul li {
		font-size: 16rem;
		@media (width < 770px) {
			font-size: 14rem;
			text-transform: capitalize;
		}
	}

	.sep {
		margin-right: 4rem;
		white-space: pre-wrap; /* keeps the spaces around // */
	}
</style>

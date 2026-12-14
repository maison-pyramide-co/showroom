<script lang="ts">
	const { service, id } = $props();
</script>

<div class="srvc">
	<h2>{service.name}</h2>
	<p>{service.description}</p>

	<div class="b">
		<figure>
			<img src={service.image} alt={service.name} />
		</figure>

		<ul>
			{#each service.services as srvc, i}
				<li class="service">
					<span>
						0{i + 1}
					</span>
					{srvc}
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.srvc {
		padding-inline: 60rem 48rem;
		@media (width < 770px) {
			padding-inline: var(--p-i);
		}
	}

	h2 {
		flex-shrink: 0;
		text-transform: uppercase;
		font-size: 40rem;
		line-height: 1;
		font-weight: 600;
		@media (width < 770px) {
			font-size: 24rem;
		}
	}

	p {
		margin-top: 24rem;
		font-size: 20rem;
		line-height: 1.2;
		@media (width < 770px) {
			font-size: 16rem;
		}
	}

	.b {
		margin-top: 48rem;
		display: flex;
		align-items: flex-end;
		gap: 60rem;
		@media (width < 770px) {
			flex-direction: column;
			align-items: unset;
			gap: 40rem;
		}
	}

	figure {
		width: 700rem;
		aspect-ratio: 5/3;
		@media (width < 770px) {
			width: unset;
		}
	}

	ul {
		display: flex;
		flex-direction: column;
		gap: 8rem;
	}
	li {
		font-size: 20rem;
		line-height: 1.2;
		text-transform: capitalize;
		display: flex;
		gap: 8rem;
		@media (width < 770px) {
			font-size: 14rem;
		}
	}
	li span {
		display: block;
		width: 26rem;
		font-weight: 600;
	}
</style>

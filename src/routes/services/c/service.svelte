<script lang="ts">
	import Accordion from './accordion.svelte';
	const { service, id } = $props();
</script>

<div class="srvc">
	<figure>
		<img src={service.image} alt={service.name} />
	</figure>

	<div class="b">
		<h2>{service.name}</h2>
		<div>
			<p>{service.description}</p>
			<Accordion>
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
			</Accordion>
		</div>
	</div>
</div>

<style>
	.srvc {
		padding-inline: 20rem;
		@media (width < 770px) {
			padding-inline: var(--p-i);
		}
	}
	.srvc:last-child {
		margin-top: 60rem;
	}
	h2 {
		max-width: 650rem;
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
		font-size: 20rem;
		line-height: 1.2;
		@media (width < 770px) {
			font-size: 16rem;
		}
	}
	.b {
		margin-top: 24rem;
		display: flex;
		align-items: flex-start;
		gap: 24rem;
		@media (width < 770px) {
			flex-direction: column;
			align-items: unset;
			gap: 40rem;
		}
	}
	figure {
		width: 650rem;
		aspect-ratio: 5/5.5;
		@media (width < 770px) {
			width: unset;
		}
	}
	ul {
		padding-left: 48rem;
		display: flex;
		flex-direction: column;
		gap: 8rem;
		@media (width < 770px) {
			padding-left: unset;
		}
	}
	li {
		font-size: 16rem;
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
